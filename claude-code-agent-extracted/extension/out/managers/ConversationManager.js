"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConversationManager = void 0;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
class ConversationManager {
    _context;
    _conversationsPath;
    _currentConversation = [];
    _conversationStartTime;
    _conversationIndex = [];
    constructor(_context) {
        this._context = _context;
        // Load conversation index from workspace state
        this._conversationIndex = this._context.workspaceState.get('claude.conversationIndex', []);
    }
    get currentConversation() {
        return this._currentConversation;
    }
    get conversationStartTime() {
        return this._conversationStartTime;
    }
    get conversationIndex() {
        return this._conversationIndex;
    }
    clearCurrentConversation() {
        this._currentConversation = [];
        this._conversationStartTime = undefined;
    }
    addMessage(message) {
        // Initialize conversation if this is the first message
        if (this._currentConversation.length === 0) {
            this._conversationStartTime = new Date().toISOString();
        }
        this._currentConversation.push(message);
    }
    async initializeConversations() {
        try {
            const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
            if (!workspaceFolder) {
                return;
            }
            const storagePath = this._context.storageUri?.fsPath;
            if (!storagePath) {
                return;
            }
            this._conversationsPath = path.join(storagePath, 'conversations');
            // Create conversations directory if it doesn't exist
            try {
                await vscode.workspace.fs.stat(vscode.Uri.file(this._conversationsPath));
            }
            catch {
                await vscode.workspace.fs.createDirectory(vscode.Uri.file(this._conversationsPath));
                // DEBUG: console.log(`Created conversations directory at: ${this._conversationsPath}`);
            }
        }
        catch (error) {
            console.error('Failed to initialize conversations directory:', error.message);
        }
    }
    async saveCurrentConversation(currentSessionId, totalCost, totalTokensInput, totalTokensOutput) {
        if (!this._conversationsPath || this._currentConversation.length === 0) {
            return;
        }
        if (!currentSessionId) {
            return;
        }
        try {
            // Create filename from first user message and timestamp
            const firstUserMessage = this._currentConversation.find(m => m.messageType === 'userInput');
            const firstMessage = firstUserMessage ? firstUserMessage.data : 'conversation';
            const startTime = this._conversationStartTime || new Date().toISOString();
            const sessionId = currentSessionId || 'unknown';
            // Clean and truncate first message for filename
            const cleanMessage = firstMessage
                .replace(/[^a-zA-Z0-9\s]/g, '') // Remove special chars
                .replace(/\s+/g, '-') // Replace spaces with dashes
                .substring(0, 50) // Limit length
                .toLowerCase();
            const datePrefix = startTime.substring(0, 16).replace('T', '_').replace(/:/g, '-');
            const filename = `${datePrefix}_${cleanMessage}.json`;
            const conversationData = {
                sessionId: sessionId,
                startTime: this._conversationStartTime,
                endTime: new Date().toISOString(),
                messageCount: this._currentConversation.length,
                totalCost: totalCost,
                totalTokens: {
                    input: totalTokensInput,
                    output: totalTokensOutput
                },
                messages: this._currentConversation,
                filename
            };
            const filePath = path.join(this._conversationsPath, filename);
            const content = new TextEncoder().encode(JSON.stringify(conversationData, null, 2));
            await vscode.workspace.fs.writeFile(vscode.Uri.file(filePath), content);
            // Update conversation index
            this.updateConversationIndex(filename, conversationData);
            // DEBUG: console.log(`Saved conversation: ${filename}`, this._conversationsPath);
        }
        catch (error) {
            console.error('Failed to save conversation:', error.message);
        }
    }
    updateConversationIndex(filename, conversationData) {
        // Extract first and last user messages
        const userMessages = conversationData.messages.filter((m) => m.messageType === 'userInput');
        const firstUserMessage = userMessages.length > 0 ? userMessages[0].data : 'No user message';
        const lastUserMessage = userMessages.length > 0 ? userMessages[userMessages.length - 1].data : firstUserMessage;
        // Create or update index entry
        const indexEntry = {
            filename: filename,
            sessionId: conversationData.sessionId,
            startTime: conversationData.startTime || '',
            endTime: conversationData.endTime,
            messageCount: conversationData.messageCount,
            totalCost: conversationData.totalCost,
            firstUserMessage: firstUserMessage.substring(0, 100), // Truncate for storage
            lastUserMessage: lastUserMessage.substring(0, 100)
        };
        // Remove any existing entry for this session (in case of updates)
        this._conversationIndex = this._conversationIndex.filter(entry => entry.filename !== conversationData.filename);
        // Add new entry at the beginning (most recent first)
        this._conversationIndex.unshift(indexEntry);
        // Keep only last 50 conversations to avoid workspace state bloat
        if (this._conversationIndex.length > 50) {
            this._conversationIndex = this._conversationIndex.slice(0, 50);
        }
        // Save to workspace state
        this._context.workspaceState.update('claude.conversationIndex', this._conversationIndex);
    }
    getLatestConversation() {
        return this._conversationIndex.length > 0 ? this._conversationIndex[0] : undefined;
    }
    async loadConversationHistory(filename) {
        // DEBUG: console.log("_loadConversationHistory");
        if (!this._conversationsPath) {
            return undefined;
        }
        try {
            const filePath = path.join(this._conversationsPath, filename);
            // DEBUG: console.log("filePath", filePath);
            let conversationData;
            try {
                const fileUri = vscode.Uri.file(filePath);
                const content = await vscode.workspace.fs.readFile(fileUri);
                conversationData = JSON.parse(new TextDecoder().decode(content));
            }
            catch {
                return undefined;
            }
            // DEBUG: console.log("conversationData", conversationData);
            // Load conversation into current state
            this._currentConversation = conversationData.messages || [];
            this._conversationStartTime = conversationData.startTime;
            return conversationData;
        }
        catch (error) {
            console.error('Failed to load conversation history:', error.message);
            return undefined;
        }
    }
}
exports.ConversationManager = ConversationManager;
//# sourceMappingURL=ConversationManager.js.map