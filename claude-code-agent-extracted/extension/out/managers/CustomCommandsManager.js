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
exports.CustomCommandsManager = void 0;
const vscode = __importStar(require("vscode"));
class CustomCommandsManager {
    _customCommands = [];
    _context;
    constructor(context) {
        this._context = context;
        // Load custom commands from workspace state
        this._customCommands = this._context.workspaceState.get('claude.customCommands', []);
    }
    getCommands() {
        return this._customCommands;
    }
    async saveCommand(command) {
        try {
            // If command has an id, it's an update, otherwise it's new
            if (command.id) {
                // Update existing command
                const index = this._customCommands.findIndex(c => c.id === command.id);
                if (index >= 0) {
                    this._customCommands[index] = command;
                }
            }
            else {
                // Add new command with generated id
                command.id = `cmd-${Date.now()}`;
                this._customCommands.push(command);
            }
            // Save to workspace state
            await this._context.workspaceState.update('claude.customCommands', this._customCommands);
            vscode.window.showInformationMessage(`Custom command "${command.name}" saved successfully`);
        }
        catch (error) {
            console.error('Failed to save custom command:', error);
            vscode.window.showErrorMessage('Failed to save custom command');
            throw error;
        }
    }
    async deleteCommand(commandId) {
        try {
            // Remove command from array
            this._customCommands = this._customCommands.filter(c => c.id !== commandId);
            // Save to workspace state
            await this._context.workspaceState.update('claude.customCommands', this._customCommands);
            vscode.window.showInformationMessage('Custom command deleted successfully');
        }
        catch (error) {
            console.error('Failed to delete custom command:', error);
            vscode.window.showErrorMessage('Failed to delete custom command');
            throw error;
        }
    }
}
exports.CustomCommandsManager = CustomCommandsManager;
//# sourceMappingURL=CustomCommandsManager.js.map