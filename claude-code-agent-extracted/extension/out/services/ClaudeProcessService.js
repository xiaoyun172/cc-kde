"use strict";
/**
 * Claude Process Service
 * Manages Claude CLI process lifecycle including spawning, monitoring, and termination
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
exports.ClaudeProcessService = void 0;
const cp = __importStar(require("child_process"));
const constants_1 = require("../utils/constants");
const mcpPrompts_1 = require("../utils/mcpPrompts");
class ClaudeProcessService {
    _windowsCompatibility;
    _configurationManager;
    _conversationManager;
    _npmPrefixResolver;
    _currentProcess;
    _npmPrefixPromise;
    constructor(_windowsCompatibility, _configurationManager, _conversationManager, _npmPrefixResolver) {
        this._windowsCompatibility = _windowsCompatibility;
        this._configurationManager = _configurationManager;
        this._conversationManager = _conversationManager;
        this._npmPrefixResolver = _npmPrefixResolver;
        this._npmPrefixPromise = this._npmPrefixResolver();
    }
    /**
     * Check if a process is currently running
     */
    isProcessRunning() {
        return this._currentProcess !== undefined;
    }
    /**
     * Get the current process
     */
    getCurrentProcess() {
        return this._currentProcess;
    }
    /**
     * Start a new Claude process
     */
    async startProcess(options, callbacks) {
        if (this._currentProcess) {
            throw new Error('A Claude process is already running');
        }
        const { execEnvironment, args } = await this._prepareProcessExecution(options);
        if (!execEnvironment.claudeExecutablePath) {
            throw new Error('Claude executable path could not be determined');
        }
        // Fix Windows path issue when using Git Bash
        const fixedCwd = this._windowsCompatibility.fixWindowsPath(options.cwd, execEnvironment.spawnOptions);
        // Set the working directory in spawn options
        execEnvironment.spawnOptions.cwd = fixedCwd;
        // Spawn the process
        console.log('[ClaudeProcessService] Spawning Claude with:', {
            executable: execEnvironment.claudeExecutablePath,
            args: args,
            cwd: fixedCwd,
            shell: execEnvironment.spawnOptions.shell,
            argsLength: args.length,
            argsDetails: args.map((arg, i) => `[${i}]: "${arg}"`)
        });
        this._currentProcess = cp.spawn(execEnvironment.claudeExecutablePath, args, { ...execEnvironment.spawnOptions, cwd: fixedCwd });
        // Send the message to stdin
        if (this._currentProcess.stdin) {
            console.log('[ClaudeProcessService] Sending message to stdin:', options.message);
            this._currentProcess.stdin.write(options.message + '\n');
            this._currentProcess.stdin.end();
        }
        // Set up event handlers
        this._setupProcessHandlers(this._currentProcess, callbacks);
    }
    /**
     * Stop the current Claude process
     */
    async stopProcess() {
        if (!this._currentProcess) {
            return;
        }
        const processToKill = this._currentProcess;
        const pid = processToKill.pid;
        // Clear the reference immediately to prevent race conditions
        this._currentProcess = undefined;
        if (pid) {
            try {
                await this._windowsCompatibility.killProcess(pid);
            }
            catch (error) {
                console.error('Error killing Claude process:', error);
                // Try to kill directly as fallback
                try {
                    processToKill.kill('SIGTERM');
                }
                catch (killError) {
                    console.error('Fallback kill failed:', killError);
                }
            }
        }
    }
    /**
     * Prepare execution environment and arguments
     */
    async _prepareProcessExecution(options) {
        // Get execution environment
        const execEnvironment = await this._windowsCompatibility.getExecutionEnvironment();
        // Build MCP configuration if enabled
        const { configPath: mcpConfigPath } = await this._configurationManager.buildMcpConfig();
        // Build command arguments
        const args = await this._buildCommandArgs(options, mcpConfigPath);
        // Merge MCP environment variables if needed
        const mcpStatus = this._configurationManager.getMcpStatus();
        if (mcpStatus.servers) {
            mcpStatus.servers.forEach((server) => {
                if (server.env && typeof server.env === 'object') {
                    execEnvironment.spawnOptions.env = {
                        ...execEnvironment.spawnOptions.env,
                        ...server.env
                    };
                }
            });
        }
        // Add API configuration to environment variables if custom API is enabled
        const apiConfig = this._configurationManager.getApiConfig();
        if (apiConfig.useCustomAPI && apiConfig.key && apiConfig.baseUrl) {
            execEnvironment.spawnOptions.env = {
                ...execEnvironment.spawnOptions.env,
                ANTHROPIC_API_KEY: apiConfig.key,
                ANTHROPIC_BASE_URL: apiConfig.baseUrl
            };
            console.log('[ClaudeProcessService] Using custom API:', {
                baseUrl: apiConfig.baseUrl,
                hasKey: !!apiConfig.key
            });
        }
        return { execEnvironment, args };
    }
    /**
     * Build command arguments for Claude CLI
     */
    async _buildCommandArgs(options, mcpConfigPath) {
        const args = [];
        // Add base arguments
        args.push('-p', '--output-format', 'stream-json', '--verbose', '--dangerously-skip-permissions');
        // Add MCP config if available
        if (mcpConfigPath) {
            args.push('--mcp-config', mcpConfigPath);
        }
        // Add session ID or resume
        if (options.resumeFrom) {
            args.push('--resume', options.resumeFrom);
        }
        else if (options.sessionId) {
            args.push('--resume', options.sessionId);
        }
        // Add model if not default
        if (options.model && options.model !== 'default' && constants_1.VALID_MODELS.includes(options.model)) {
            args.push('--model', options.model);
        }
        // Note: Plan mode and thinking mode are now handled through message prefixes,
        // not through CLI arguments. The actual prompts are added in extension.ts
        // Add custom instructions
        if (options.customInstructions) {
            args.push('--custom-instructions');
            args.push(options.customInstructions);
        }
        // Add MCP system prompts if MCP is enabled
        const mcpStatus = this._configurationManager.getMcpStatus();
        console.log('[ClaudeProcessService] MCP Status:', {
            status: mcpStatus.status,
            serverCount: mcpStatus.servers?.length || 0,
            serverNames: mcpStatus.servers?.map((s) => s.name) || []
        });
        if (mcpStatus.status === 'configured' && mcpStatus.servers && mcpStatus.servers.length > 0) {
            const mcpPrompts = (0, mcpPrompts_1.getMcpSystemPrompts)(mcpStatus.servers);
            if (mcpPrompts && mcpPrompts.trim()) {
                // On Windows, we need to properly escape the multi-line prompt
                // The prompt should be passed as a single quoted argument
                console.log('[ClaudeProcessService] MCP prompts content:', {
                    length: mcpPrompts.length,
                    hasNewlines: mcpPrompts.includes('\n'),
                    preview: mcpPrompts.substring(0, 100) + '...'
                });
                args.push('--append-system-prompt');
                args.push(mcpPrompts.trim());
            }
        }
        // Note: The message is not added to args anymore - it will be sent via stdin
        return args;
    }
    /**
     * Set up process event handlers
     */
    _setupProcessHandlers(process, callbacks) {
        let stdoutBuffer = '';
        let stderrBuffer = '';
        // Handle stdout data
        process.stdout?.on('data', (data) => {
            const chunk = data.toString();
            stdoutBuffer += chunk;
            // Process complete JSON objects from the buffer
            const lines = stdoutBuffer.split('\n');
            stdoutBuffer = lines.pop() || ''; // Keep incomplete line in buffer
            for (const line of lines) {
                if (line.trim()) {
                    try {
                        const jsonData = JSON.parse(line);
                        callbacks.onData(jsonData);
                    }
                    catch (error) {
                        // Not JSON, might be plain text output
                        callbacks.onData({ type: 'text', data: line });
                    }
                }
            }
        });
        // Handle stderr data
        process.stderr?.on('data', (data) => {
            stderrBuffer += data.toString();
            const lines = stderrBuffer.split('\n');
            stderrBuffer = lines.pop() || '';
            for (const line of lines) {
                if (line.trim()) {
                    callbacks.onError(line);
                }
            }
        });
        // Handle process close
        process.on('close', (code) => {
            // Process any remaining buffered data
            if (stdoutBuffer.trim()) {
                try {
                    const jsonData = JSON.parse(stdoutBuffer);
                    callbacks.onData(jsonData);
                }
                catch (error) {
                    callbacks.onData({ type: 'text', data: stdoutBuffer });
                }
            }
            if (stderrBuffer.trim()) {
                callbacks.onError(stderrBuffer);
            }
            // Clear process reference
            if (this._currentProcess === process) {
                this._currentProcess = undefined;
            }
            callbacks.onClose(code);
        });
        // Handle process error
        process.on('error', (error) => {
            console.error('Claude process error:', error);
            callbacks.onError(`Process error: ${error.message}`);
            // Clear process reference
            if (this._currentProcess === process) {
                this._currentProcess = undefined;
            }
        });
    }
}
exports.ClaudeProcessService = ClaudeProcessService;
//# sourceMappingURL=ClaudeProcessService.js.map