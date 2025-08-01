"use strict";
/**
 * Environment Checker for Claude Code Chat VS Code Extension
 * Validates system requirements on Windows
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
exports.EnvironmentChecker = void 0;
const vscode = __importStar(require("vscode"));
const cp = __importStar(require("child_process"));
const util = __importStar(require("util"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const exec = util.promisify(cp.exec);
class EnvironmentChecker {
    static async check(context) {
        const platform = process.platform;
        if (platform !== 'win32') {
            return { success: true, message: 'Check only applicable on Windows.' };
        }
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        const wslEnabled = config.get('wsl.enabled', false);
        if (wslEnabled) {
            return { success: true, message: 'WSL enabled, skipping native Windows check.' };
        }
        // 1. Check for npm prefix
        let npmPrefix;
        try {
            const { stdout } = await exec('npm config get prefix');
            npmPrefix = stdout.trim();
            if (!npmPrefix) {
                return { success: false, message: 'Could not determine npm global path. Is Node.js/npm installed and in your PATH?' };
            }
        }
        catch (error) {
            return { success: false, message: 'Failed to find npm. Is Node.js/npm installed and in your PATH?' };
        }
        // 2. Check for claude.cmd
        const claudePath = path.join(npmPrefix, 'claude.cmd');
        if (!fs.existsSync(claudePath)) {
            return { success: false, message: `Claude CLI not found at the expected path: ${claudePath}. Please install it globally via 'npm install -g @anthropic-ai/claude-cli'.` };
        }
        // 3. Check for Git Bash
        const gitBashPath = config.get('windows.gitBashPath');
        if (!gitBashPath) {
            return { success: false, message: 'The path to Git Bash (bash.exe) is not configured. Please set "claudeCodeChatUI.windows.gitBashPath" in your settings.' };
        }
        if (!fs.existsSync(gitBashPath)) {
            return { success: false, message: `The configured Git Bash path was not found: ${gitBashPath}. Please verify the path.` };
        }
        return { success: true, message: 'Environment check successful.' };
    }
}
exports.EnvironmentChecker = EnvironmentChecker;
//# sourceMappingURL=EnvironmentChecker.js.map