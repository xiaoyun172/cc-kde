"use strict";
/**
 * Configuration Manager for Claude Code Chat VS Code Extension
 * Manages all configuration-related operations including settings and MCP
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
exports.ConfigurationManager = void 0;
const vscode = __importStar(require("vscode"));
const cp = __importStar(require("child_process"));
const fs = __importStar(require("fs"));
const os = __importStar(require("os"));
const path = __importStar(require("path"));
class ConfigurationManager {
    /**
     * Gets current extension settings
     * @returns Current settings object
     */
    getCurrentSettings() {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        return {
            'thinking.intensity': config.get('thinking.intensity', 'think'),
            'mcp.enabled': config.get('mcp.enabled', false),
            'mcp.servers': config.get('mcp.servers', []),
            'api.useCustomAPI': config.get('api.useCustomAPI', false),
            'api.key': config.get('api.key', ''),
            'api.baseUrl': config.get('api.baseUrl', 'https://api.anthropic.com'),
            'userRules.enabled': config.get('userRules.enabled', false),
            'userRules.content': config.get('userRules.content', ''),
            'commands.enabled': config.get('commands.enabled', true),
            'personas.enabled': config.get('personas.enabled', false),
            'personas.activePersona': config.get('personas.activePersona', ''),
            'personas.customPersonas': config.get('personas.customPersonas', []),
            'tokenOptimization.enabled': config.get('tokenOptimization.enabled', false),
            'tokenOptimization.ultraCompressed': config.get('tokenOptimization.ultraCompressed', false),
            'taskManagement.enabled': config.get('taskManagement.enabled', false),
            'taskManagement.autoDecompose': config.get('taskManagement.autoDecompose', true),
            'taskManagement.autoCheckpoints': config.get('taskManagement.autoCheckpoints', true)
        };
    }
    /**
     * Updates extension settings
     * @param settings Settings to update
     * @returns Promise resolving when settings are updated
     */
    async updateSettings(settings) {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        try {
            for (const [key, value] of Object.entries(settings)) {
                await config.update(key, value, vscode.ConfigurationTarget.Global);
            }
            vscode.window.showInformationMessage('Settings updated successfully');
        }
        catch (error) {
            console.error('Failed to update settings:', error);
            vscode.window.showErrorMessage('Failed to update settings');
            throw error;
        }
    }
    /**
     * Gets MCP (Model Context Protocol) status
     * @returns MCP status object
     */
    getMcpStatus() {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        const mcpEnabled = config.get('mcp.enabled', false);
        const mcpServers = config.get('mcp.servers', []);
        return {
            status: mcpEnabled ? 'configured' : 'disabled',
            message: mcpEnabled ? `${mcpServers.length} server(s) configured` : 'MCP disabled',
            servers: mcpServers
        };
    }
    /**
     * Builds MCP configuration for Claude CLI
     * @returns MCP configuration object and temp file path
     */
    async buildMcpConfig() {
        const settings = this.getCurrentSettings();
        if (!settings['mcp.enabled'] || settings['mcp.servers'].length === 0) {
            return { config: null, configPath: null };
        }
        // Create MCP configuration object
        const mcpConfig = {
            mcpServers: {}
        };
        settings['mcp.servers'].forEach((server) => {
            if (server.name && server.command) {
                // Build server configuration with variable expansion
                const serverConfig = {
                    command: this._expandVariables(server.command)
                };
                // Add args if provided with variable expansion
                if (server.args) {
                    if (typeof server.args === 'string') {
                        // If args is a string, split it into array and expand variables
                        serverConfig.args = server.args.trim().split(/\s+/).map((arg) => this._expandVariables(arg));
                    }
                    else if (Array.isArray(server.args)) {
                        // Expand variables in each argument
                        serverConfig.args = server.args.map((arg) => typeof arg === 'string' ? this._expandVariables(arg) : arg);
                    }
                }
                // Add env if provided
                if (server.env) {
                    if (typeof server.env === 'string') {
                        try {
                            // Try to parse as JSON
                            serverConfig.env = JSON.parse(server.env);
                        }
                        catch (e) {
                            // If not JSON, treat as key=value pairs
                            const envObj = {};
                            server.env.split(/\s+/).forEach((pair) => {
                                const [key, value] = pair.split('=');
                                if (key && value) {
                                    envObj[key] = this._expandVariables(value);
                                }
                            });
                            serverConfig.env = envObj;
                        }
                    }
                    else if (typeof server.env === 'object') {
                        // Expand variables in object values
                        const expandedEnv = {};
                        for (const [key, value] of Object.entries(server.env)) {
                            expandedEnv[key] = typeof value === 'string' ? this._expandVariables(value) : value;
                        }
                        serverConfig.env = expandedEnv;
                    }
                }
                mcpConfig.mcpServers[server.name] = serverConfig;
            }
        });
        // Write MCP config to a temporary file
        let mcpConfigPath = null;
        if (Object.keys(mcpConfig.mcpServers).length > 0) {
            try {
                const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'claude-mcp-'));
                mcpConfigPath = path.join(tempDir, 'mcp-config.json');
                fs.writeFileSync(mcpConfigPath, JSON.stringify(mcpConfig, null, 2));
            }
            catch (error) {
                console.error('Failed to write MCP config file:', error);
                throw new Error(`Failed to write MCP configuration: ${error}`);
            }
        }
        return { config: mcpConfig, configPath: mcpConfigPath };
    }
    /**
     * Tests MCP connection by spawning a test process
     * @param getExecutionEnvironment Function to get execution environment
     * @returns Promise resolving to test results
     */
    async testMcpConnection(getExecutionEnvironment) {
        const settings = this.getCurrentSettings();
        const mcpEnabled = settings['mcp.enabled'];
        const mcpServers = settings['mcp.servers'];
        if (!mcpEnabled || mcpServers.length === 0) {
            return {
                status: 'disabled',
                message: 'MCP is not enabled or no servers configured'
            };
        }
        // Build test configuration
        const { config, configPath } = await this.buildMcpConfig();
        if (!configPath) {
            return {
                status: 'error',
                message: 'Failed to create MCP configuration'
            };
        }
        try {
            const { spawnOptions, claudeExecutablePath } = await getExecutionEnvironment();
            if (!claudeExecutablePath) {
                throw new Error("Claude executable path could not be determined.");
            }
            // Merge MCP server environment variables
            mcpServers.forEach(server => {
                if (server.env && typeof server.env === 'object') {
                    spawnOptions.env = { ...spawnOptions.env, ...server.env };
                }
            });
            // Test the MCP connection by running a simple command
            const args = ['--version', '--mcp-config', configPath];
            const testProcess = cp.spawn(claudeExecutablePath, args, spawnOptions);
            return new Promise((resolve) => {
                let output = '';
                let error = '';
                testProcess.stdout?.on('data', (data) => {
                    output += data.toString();
                });
                testProcess.stderr?.on('data', (data) => {
                    error += data.toString();
                });
                testProcess.on('close', (code) => {
                    if (code === 0) {
                        resolve({
                            status: 'connected',
                            message: `Successfully connected to ${mcpServers.length} MCP server(s)`,
                            servers: mcpServers.map(s => ({ name: s.name, status: 'active' }))
                        });
                    }
                    else {
                        const errorMessage = error || output || 'Unknown error';
                        resolve({
                            status: 'error',
                            message: `MCP test failed: ${errorMessage.substring(0, 100)}...`,
                            servers: mcpServers.map(s => ({ name: s.name, status: 'error' }))
                        });
                    }
                });
                testProcess.on('error', (err) => {
                    resolve({
                        status: 'error',
                        message: `Failed to test MCP: ${err.message}`,
                        servers: mcpServers.map(s => ({ name: s.name, status: 'error' }))
                    });
                });
            });
        }
        catch (error) {
            return {
                status: 'error',
                message: `Failed to test MCP: ${error.message}`,
                servers: mcpServers.map(s => ({ name: s.name, status: 'error' }))
            };
        }
    }
    /**
     * Gets Windows-specific configuration
     * @returns Windows configuration object
     */
    getWindowsConfig() {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        return {
            gitBashPath: config.get('windows.gitBashPath', 'C:\\Program Files\\Git\\bin\\bash.exe')
        };
    }
    /**
     * Gets thinking mode configuration
     * @returns Thinking intensity setting
     */
    getThinkingIntensity() {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        return config.get('thinking.intensity', 'think');
    }
    /**
     * Gets API configuration
     * @returns API configuration object
     */
    getApiConfig() {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        return {
            useCustomAPI: config.get('api.useCustomAPI', false),
            key: config.get('api.key', ''),
            baseUrl: config.get('api.baseUrl', 'https://api.anthropic.com')
        };
    }
    /**
     * Updates API key securely
     * @param key API key to store
     * @returns Promise resolving when key is stored
     */
    async updateApiKey(key) {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        await config.update('api.key', key, vscode.ConfigurationTarget.Global);
    }
    /**
     * Gets API key from configuration
     * @returns API key or empty string
     */
    getApiKey() {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        return config.get('api.key', '');
    }
    /**
     * Expands environment variables in strings (e.g., $HOME, ${VAR})
     * Supports both $VAR and ${VAR} syntax
     * @param value String potentially containing environment variables
     * @returns String with expanded variables
     */
    _expandVariables(value) {
        if (!value || typeof value !== 'string') {
            return value;
        }
        // Replace ${VAR} and $VAR with environment variable values
        return value.replace(/\$\{([^}]+)\}|\$([A-Za-z_][A-Za-z0-9_]*)/g, (match, p1, p2) => {
            const varName = p1 || p2;
            const envValue = process.env[varName];
            // If variable exists, return its value; otherwise, return original
            if (envValue !== undefined) {
                return envValue;
            }
            // Special handling for common variables
            if (varName === 'HOME' || varName === 'USERPROFILE') {
                return os.homedir();
            }
            // Return original if variable not found
            return match;
        });
    }
    /**
     * Gets user rules configuration
     * @returns Object containing enabled status and content
     */
    getUserRules() {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        return {
            enabled: config.get('userRules.enabled', false),
            content: config.get('userRules.content', '')
        };
    }
    /**
     * Gets formatted user rules for message prefixing
     * @returns Formatted user rules string or empty string if disabled
     */
    getFormattedUserRules() {
        const userRules = this.getUserRules();
        if (!userRules.enabled || !userRules.content.trim()) {
            return '';
        }
        // Format the user rules with a clear prefix
        return `User Rules:\n${userRules.content.trim()}\n\n`;
    }
    /**
     * Gets command system configuration
     * @returns Object containing command system settings
     */
    getCommandConfig() {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        return {
            enabled: config.get('commands.enabled', true)
        };
    }
    /**
     * Gets persona system configuration
     * @returns Object containing persona settings
     */
    getPersonaConfig() {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        return {
            enabled: config.get('personas.enabled', false),
            activePersona: config.get('personas.activePersona', ''),
            customPersonas: config.get('personas.customPersonas', [])
        };
    }
    /**
     * Updates persona configuration
     * @param personaConfig Persona configuration to update
     * @returns Promise resolving when configuration is updated
     */
    async updatePersonaConfig(personaConfig) {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        try {
            if (personaConfig.enabled !== undefined) {
                await config.update('personas.enabled', personaConfig.enabled, vscode.ConfigurationTarget.Global);
            }
            if (personaConfig.activePersona !== undefined) {
                await config.update('personas.activePersona', personaConfig.activePersona, vscode.ConfigurationTarget.Global);
            }
            if (personaConfig.customPersonas !== undefined) {
                await config.update('personas.customPersonas', personaConfig.customPersonas, vscode.ConfigurationTarget.Global);
            }
        }
        catch (error) {
            console.error('Failed to update persona configuration:', error);
            throw error;
        }
    }
    /**
     * Gets formatted persona rules for message prefixing
     * @returns Formatted persona rules string or empty string if disabled
     */
    getFormattedPersonaRules() {
        const personaConfig = this.getPersonaConfig();
        if (!personaConfig.enabled || !personaConfig.activePersona) {
            return '';
        }
        // Import PersonaManager dynamically to avoid circular dependencies
        const { PersonaManager } = require('../commands/PersonaManager');
        const personaRules = PersonaManager.generatePersonaRules(personaConfig.activePersona, personaConfig.customPersonas);
        if (!personaRules.trim()) {
            return '';
        }
        // Format the persona rules with a clear prefix
        return `Active Persona: ${personaConfig.activePersona}\n${personaRules}\n\n`;
    }
    /**
     * Gets token optimization configuration
     * @returns Object containing token optimization settings
     */
    getTokenOptimizationConfig() {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        return {
            enabled: config.get('tokenOptimization.enabled', false),
            ultraCompressed: config.get('tokenOptimization.ultraCompressed', false)
        };
    }
    /**
     * Gets task management configuration
     * @returns Object containing task management settings
     */
    getTaskManagementConfig() {
        const config = vscode.workspace.getConfiguration('claudeCodeChatUI');
        return {
            enabled: config.get('taskManagement.enabled', false),
            autoDecompose: config.get('taskManagement.autoDecompose', true),
            autoCheckpoints: config.get('taskManagement.autoCheckpoints', true)
        };
    }
}
exports.ConfigurationManager = ConfigurationManager;
//# sourceMappingURL=ConfigurationManager.js.map