"use strict";
/**
 * File Operations Manager for Claude Code Chat VS Code Extension
 * Handles file selection, workspace browsing, and clipboard operations
 */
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
exports.FileOperationsManager = void 0;
const vscode = __importStar(require("vscode"));
class FileOperationsManager {
    /**
     * Gets workspace files with optional search filtering
     * @param searchTerm Optional search term to filter files
     * @returns Promise resolving to array of file information
     */
    async getWorkspaceFiles(searchTerm) {
        try {
            // Always get all files and filter on the backend for better search results
            const files = await vscode.workspace.findFiles('**/*', '{**/node_modules/**,**/.git/**,**/dist/**,**/build/**,**/.next/**,**/.nuxt/**,**/target/**,**/bin/**,**/obj/**}', 500 // Reasonable limit for filtering
            );
            let fileList = files.map(file => {
                const relativePath = vscode.workspace.asRelativePath(file);
                return {
                    name: file.path.split('/').pop() || '',
                    path: relativePath,
                    fsPath: file.fsPath
                };
            });
            // Filter results based on search term
            if (searchTerm && searchTerm.trim()) {
                const term = searchTerm.toLowerCase();
                fileList = fileList.filter(file => {
                    const fileName = file.name.toLowerCase();
                    const filePath = file.path.toLowerCase();
                    // Check if term matches filename or any part of the path
                    return fileName.includes(term) ||
                        filePath.includes(term) ||
                        filePath.split('/').some(segment => segment.includes(term));
                });
            }
            // Sort and limit results
            fileList = fileList
                .sort((a, b) => a.name.localeCompare(b.name))
                .slice(0, 50);
            return fileList;
        }
        catch (error) {
            console.error('Error getting workspace files:', error);
            return [];
        }
    }
    /**
     * Opens file picker dialog for selecting image files
     * @returns Promise resolving to array of selected file paths
     */
    async selectImageFiles() {
        try {
            // Show VS Code's native file picker for images
            const result = await vscode.window.showOpenDialog({
                canSelectFiles: true,
                canSelectFolders: false,
                canSelectMany: true,
                title: 'Select image files',
                filters: {
                    'Images': ['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp', 'bmp']
                }
            });
            if (result && result.length > 0) {
                return result.map(uri => uri.fsPath);
            }
            return [];
        }
        catch (error) {
            console.error('Error selecting image files:', error);
            return [];
        }
    }
    /**
     * Opens a file in the VS Code editor
     * @param filePath Path to the file to open
     */
    async openFileInEditor(filePath) {
        try {
            const uri = vscode.Uri.file(filePath);
            const document = await vscode.workspace.openTextDocument(uri);
            await vscode.window.showTextDocument(document, vscode.ViewColumn.One);
        }
        catch (error) {
            vscode.window.showErrorMessage(`Failed to open file: ${filePath}`);
            console.error('Error opening file:', error);
        }
    }
    /**
     * Reads text from the system clipboard
     * @returns Promise resolving to clipboard text content
     */
    async getClipboardText() {
        try {
            const text = await vscode.env.clipboard.readText();
            return text;
        }
        catch (error) {
            console.error('Failed to read clipboard:', error);
            return '';
        }
    }
}
exports.FileOperationsManager = FileOperationsManager;
//# sourceMappingURL=FileOperationsManager.js.map