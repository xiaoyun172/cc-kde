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
exports.ClaudeChatViewProvider = void 0;
const vscode = __importStar(require("vscode"));
class ClaudeChatViewProvider {
    extensionUri;
    context;
    _onDidChangeTreeData = new vscode.EventEmitter();
    onDidChangeTreeData = this._onDidChangeTreeData.event;
    constructor(extensionUri, context) {
        this.extensionUri = extensionUri;
        this.context = context;
    }
    refresh() {
        this._onDidChangeTreeData.fire();
    }
    getTreeItem(element) {
        return element;
    }
    getChildren() {
        const items = [];
        // Get extension version
        const extension = vscode.extensions.getExtension('lkbaba.claude-code-chatui');
        const version = extension?.packageJSON?.version || '1.2.0';
        // Add version info item
        const versionItem = new vscode.TreeItem(`v${version}`, vscode.TreeItemCollapsibleState.None);
        versionItem.description = 'Claude Code Chat';
        versionItem.tooltip = `Claude Code Chat for Windows v${version}`;
        versionItem.contextValue = 'version';
        versionItem.iconPath = new vscode.ThemeIcon('info');
        items.push(versionItem);
        // Add "Open Claude Code Chat" item
        const openChatItem = new vscode.TreeItem('Open Chat', vscode.TreeItemCollapsibleState.None);
        openChatItem.command = {
            command: 'claude-code-chatui.openChat',
            title: 'Open Claude Code Chat'
        };
        openChatItem.iconPath = vscode.Uri.joinPath(this.extensionUri, 'icon.png');
        openChatItem.tooltip = 'Open Claude Code Chat (Ctrl+Shift+C)';
        items.push(openChatItem);
        // Add conversation history items
        const conversationIndex = this.context.workspaceState.get('claude.conversationIndex', []);
        if (conversationIndex.length > 0) {
            // Add separator
            const separatorItem = new vscode.TreeItem('Recent Conversations', vscode.TreeItemCollapsibleState.None);
            separatorItem.description = '';
            separatorItem.tooltip = 'Click on any conversation to load it';
            items.push(separatorItem);
            // Add conversation items (show only last 5 for cleaner UI)
            conversationIndex.slice(0, 20).forEach((conv, index) => {
                const item = new vscode.TreeItem(conv.firstUserMessage.substring(0, 50) + (conv.firstUserMessage.length > 50 ? '...' : ''), vscode.TreeItemCollapsibleState.None);
                item.description = new Date(conv.startTime).toLocaleDateString();
                item.tooltip = `First: ${conv.firstUserMessage}\nLast: ${conv.lastUserMessage}\nMessages: ${conv.messageCount}, Cost: $${conv.totalCost.toFixed(3)}`;
                item.command = {
                    command: 'claude-code-chatui.loadConversation',
                    title: 'Load Conversation',
                    arguments: [conv.filename]
                };
                item.iconPath = new vscode.ThemeIcon('comment-discussion');
                items.push(item);
            });
        }
        return items;
    }
}
exports.ClaudeChatViewProvider = ClaudeChatViewProvider;
//# sourceMappingURL=ClaudeChatViewProvider.js.map