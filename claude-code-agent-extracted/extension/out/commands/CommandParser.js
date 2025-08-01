"use strict";
/**
 * Professional Command Parser for Claude Code Chat UI
 * Parses SuperClaude-style commands with flags and personas
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommandParser = void 0;
class CommandParser {
    static AVAILABLE_COMMANDS = [
        // Development Commands
        {
            name: 'build',
            description: 'Universal project builder with stack templates',
            category: 'development',
            flags: ['--init', '--feature', '--tdd', '--react', '--api', '--fullstack', '--mobile', '--cli'],
            examples: [
                '/build --init --react --magic --tdd',
                '/build --feature "auth system" --tdd',
                '/build --api --openapi --seq'
            ],
            personas: ['frontend', 'backend', 'architect']
        },
        {
            name: 'dev-setup',
            description: 'Development environment configuration',
            category: 'development',
            flags: ['--install', '--ci', '--monitor', '--docker', '--testing', '--team', '--standards'],
            examples: [
                '/dev-setup --install --ci --monitor',
                '/dev-setup --team --standards --docs'
            ],
            personas: ['architect', 'mentor']
        },
        {
            name: 'test',
            description: 'Comprehensive testing framework',
            category: 'development',
            flags: ['--e2e', '--integration', '--unit', '--visual', '--mutation', '--performance', '--accessibility', '--parallel'],
            examples: [
                '/test --coverage --e2e --pup',
                '/test --mutation --strict'
            ],
            personas: ['qa', 'performance']
        },
        // Analysis Commands
        {
            name: 'review',
            description: 'AI-powered code review with evidence-based recommendations',
            category: 'analysis',
            flags: ['--files', '--commit', '--pr', '--quality', '--evidence', '--fix', '--summary'],
            examples: [
                '/review --files src/auth.ts --persona-security',
                '/review --commit HEAD --quality --evidence',
                '/review --pr 123 --all --interactive'
            ],
            personas: ['security', 'qa', 'architect']
        },
        {
            name: 'analyze',
            description: 'Multi-dimensional code and system analysis',
            category: 'analysis',
            flags: ['--code', '--architecture', '--profile', '--deps', '--surface', '--deep', '--forensic'],
            examples: [
                '/analyze --code --architecture --seq',
                '/analyze --profile --deep --persona-performance'
            ],
            personas: ['architect', 'analyzer', 'performance']
        },
        {
            name: 'troubleshoot',
            description: 'Professional debugging and issue resolution',
            category: 'analysis',
            flags: ['--investigate', '--five-whys', '--prod', '--perf', '--fix', '--hotfix', '--rollback'],
            examples: [
                '/troubleshoot --prod --five-whys --seq',
                '/troubleshoot --perf --fix --pup'
            ],
            personas: ['analyzer', 'performance', 'backend']
        },
        {
            name: 'improve',
            description: 'Enhancement and optimization with measurable outcomes',
            category: 'analysis',
            flags: ['--quality', '--performance', '--accessibility', '--iterate', '--threshold', '--refactor', '--modernize'],
            examples: [
                '/improve --quality --iterate --threshold 95%',
                '/improve --performance --cache --pup'
            ],
            personas: ['refactorer', 'performance', 'qa']
        },
        {
            name: 'explain',
            description: 'Technical documentation and explanations',
            category: 'analysis',
            flags: ['--depth', '--visual', '--examples', '--api', '--architecture', '--tutorial', '--reference'],
            examples: [
                '/explain --depth expert --visual --seq',
                '/explain --api --examples --c7'
            ],
            personas: ['mentor', 'architect']
        },
        // Operations Commands
        {
            name: 'deploy',
            description: 'Application deployment with rollback capabilities',
            category: 'operations',
            flags: ['--env', '--canary', '--blue-green', '--rolling', '--checkpoint', '--rollback', '--monitor'],
            examples: [
                '/deploy --env prod --canary --monitor',
                '/deploy --rollback --env prod'
            ],
            personas: ['backend', 'analyzer']
        },
        {
            name: 'scan',
            description: 'Security and validation auditing',
            category: 'operations',
            flags: ['--owasp', '--secrets', '--compliance', '--quality', '--automated'],
            examples: [
                '/scan --security --owasp --deps',
                '/scan --compliance --gdpr --strict'
            ],
            personas: ['security', 'qa']
        },
        // Design Commands
        {
            name: 'design',
            description: 'System architecture and design',
            category: 'design',
            flags: ['--api', '--ddd', '--microservices', '--event-driven', '--openapi', '--graphql', '--bounded-context'],
            examples: [
                '/design --api --ddd --openapi --seq',
                '/design --microservices --event-driven'
            ],
            personas: ['architect', 'backend']
        },
        // Additional Operations Commands
        {
            name: 'migrate',
            description: 'Database and code migration with backup and rollback',
            category: 'operations',
            flags: ['--database', '--code', '--backup', '--rollback', '--validate', '--dry-run', '--force'],
            examples: [
                '/migrate --database --backup --validate',
                '/migrate --code --from v1 --to v2 --dry-run'
            ],
            personas: ['backend', 'analyzer']
        },
        {
            name: 'cleanup',
            description: 'Project maintenance and technical debt reduction',
            category: 'operations',
            flags: ['--dead-code', '--deps', '--build', '--cache', '--logs', '--temp', '--optimize'],
            examples: [
                '/cleanup --dead-code --deps --optimize',
                '/cleanup --build --cache --temp'
            ],
            personas: ['refactorer', 'performance']
        },
        {
            name: 'git',
            description: 'Git workflow management and automation',
            category: 'operations',
            flags: ['--checkpoint', '--merge', '--rebase', '--hooks', '--pre-commit', '--flow', '--release'],
            examples: [
                '/git --checkpoint --pre-commit',
                '/git --flow --release --validate'
            ],
            personas: ['analyzer', 'qa']
        },
        {
            name: 'estimate',
            description: 'Project estimation with risk analysis',
            category: 'operations',
            flags: ['--detailed', '--agile', '--waterfall', '--risk', '--worst-case', '--best-case', '--team-size'],
            examples: [
                '/estimate --detailed --risk --worst-case',
                '/estimate --agile --team-size 5'
            ],
            personas: ['architect', 'analyzer']
        },
        // Workflow Commands
        {
            name: 'spawn',
            description: 'Create specialized agents for parallel task execution',
            category: 'workflow',
            flags: ['--agent', '--parallel', '--collaborate', '--sync', '--merge', '--delegate'],
            examples: [
                '/spawn --agent frontend --agent backend --parallel',
                '/spawn --delegate "API design" --collaborate'
            ],
            personas: ['architect', 'mentor']
        },
        {
            name: 'document',
            description: 'Comprehensive documentation generation',
            category: 'workflow',
            flags: ['--api', '--user', '--technical', '--tutorial', '--reference', '--multilang', '--interactive'],
            examples: [
                '/document --api --reference --interactive',
                '/document --user --tutorial --multilang'
            ],
            personas: ['mentor', 'architect']
        },
        {
            name: 'load',
            description: 'Deep project context analysis and pattern recognition',
            category: 'workflow',
            flags: ['--deep', '--patterns', '--dependencies', '--architecture', '--history', '--team'],
            examples: [
                '/load --deep --patterns --architecture',
                '/load --dependencies --history --team'
            ],
            personas: ['architect', 'analyzer']
        },
        {
            name: 'task',
            description: 'Advanced task management and workflow orchestration',
            category: 'workflow',
            flags: ['--create', '--status', '--resume', '--update', '--complete', '--checkpoint', '--collaborate'],
            examples: [
                '/task --create "OAuth implementation" --checkpoint',
                '/task --status task-123 --update "API conflict found"'
            ],
            personas: ['architect', 'mentor']
        },
        // Advanced Workflow Commands
        {
            name: 'workflow',
            description: 'Workflow template management and execution',
            category: 'workflow',
            flags: ['--list', '--show', '--start', '--status', '--pause', '--resume', '--cancel'],
            examples: [
                '/workflow --list',
                '/workflow --show enterprise-architecture',
                '/workflow --start production-incident'
            ],
            personas: ['architect', 'mentor']
        },
        // Evidence and Research Commands
        {
            name: 'research',
            description: 'Evidence-driven research and decision support',
            category: 'analysis',
            flags: ['--topic', '--domain', '--evidence', '--best-practices', '--decisions'],
            examples: [
                '/research --topic "microservices" --domain architecture',
                '/research --best-practices --domain security'
            ],
            personas: ['analyzer', 'architect']
        },
        // Configuration Management Commands
        {
            name: 'config',
            description: 'Advanced configuration template management',
            category: 'workflow',
            flags: ['--template', '--resolve', '--validate', '--generate', '--include'],
            examples: [
                '/config --template enterprise-config --resolve',
                '/config --generate --project-type web-app'
            ],
            personas: ['architect', 'mentor']
        }
    ];
    static UNIVERSAL_FLAGS = {
        // Thinking Depth
        thinking: ['--think', '--think-hard', '--ultrathink'],
        // Token Optimization
        optimization: ['--uc', '--ultracompressed', '--compress', '--optimize-tokens', '--cache-context'],
        // MCP Control
        mcp: ['--c7', '--seq', '--magic', '--pup', '--all-mcp', '--no-mcp', '--no-c7', '--no-seq', '--no-magic', '--no-pup'],
        // Planning & Execution
        planning: ['--plan', '--dry-run', '--watch', '--interactive', '--force', '--checkpoint'],
        // Quality & Validation
        quality: ['--validate', '--security', '--coverage', '--strict', '--evidence'],
        // Analysis & Introspection
        analysis: ['--introspect', '--deep', '--surface', '--forensic', '--profile'],
        // Collaboration & Workflow
        workflow: ['--collaborate', '--parallel', '--sync', '--merge', '--delegate'],
        // Risk & Estimation
        risk: ['--risk', '--worst-case', '--best-case', '--threshold'],
        // Personas
        personas: [
            '--persona-architect', '--persona-frontend', '--persona-backend',
            '--persona-security', '--persona-analyzer', '--persona-qa',
            '--persona-performance', '--persona-refactorer', '--persona-mentor'
        ]
    };
    /**
     * Parse a command input string
     */
    static parse(input) {
        const trimmed = input.trim();
        // Check if it's a command (starts with /)
        if (!trimmed.startsWith('/')) {
            return null;
        }
        // Remove the leading slash and split by spaces
        const parts = trimmed.slice(1).split(/\s+/);
        const commandName = parts[0];
        const args = parts.slice(1);
        // Check if command exists
        const commandDef = this.AVAILABLE_COMMANDS.find(cmd => cmd.name === commandName);
        if (!commandDef) {
            return null;
        }
        // Parse flags and arguments
        const flags = [];
        const commandArgs = [];
        let persona;
        let thinkingLevel;
        for (const arg of args) {
            if (arg.startsWith('--')) {
                flags.push(arg);
                // Extract persona
                if (arg.startsWith('--persona-')) {
                    persona = arg.replace('--persona-', '');
                }
                // Extract thinking level
                if (arg === '--think')
                    thinkingLevel = 'think';
                else if (arg === '--think-hard')
                    thinkingLevel = 'think-hard';
                else if (arg === '--ultrathink')
                    thinkingLevel = 'ultrathink';
            }
            else {
                commandArgs.push(arg);
            }
        }
        // Categorize flags
        const mcpFlags = flags.filter(flag => this.UNIVERSAL_FLAGS.mcp.includes(flag));
        const qualityFlags = flags.filter(flag => this.UNIVERSAL_FLAGS.quality.includes(flag));
        const planningFlags = flags.filter(flag => this.UNIVERSAL_FLAGS.planning.includes(flag));
        return {
            name: commandName,
            flags,
            arguments: commandArgs,
            persona,
            thinkingLevel,
            mcpFlags,
            qualityFlags,
            planningFlags,
            originalInput: input
        };
    }
    /**
     * Get all available commands
     */
    static getAvailableCommands() {
        return this.AVAILABLE_COMMANDS;
    }
    /**
     * Get commands by category
     */
    static getCommandsByCategory(category) {
        return this.AVAILABLE_COMMANDS.filter(cmd => cmd.category === category);
    }
    /**
     * Get command definition by name
     */
    static getCommandDefinition(name) {
        return this.AVAILABLE_COMMANDS.find(cmd => cmd.name === name);
    }
    /**
     * Validate a parsed command
     */
    static validateCommand(command) {
        const errors = [];
        const commandDef = this.getCommandDefinition(command.name);
        if (!commandDef) {
            errors.push(`Unknown command: ${command.name}`);
            return { valid: false, errors };
        }
        // Validate flags
        const allValidFlags = [
            ...commandDef.flags,
            ...Object.values(this.UNIVERSAL_FLAGS).flat()
        ];
        for (const flag of command.flags) {
            if (!allValidFlags.includes(flag)) {
                errors.push(`Invalid flag for command ${command.name}: ${flag}`);
            }
        }
        // Validate persona compatibility
        if (command.persona && commandDef.personas.length > 0) {
            if (!commandDef.personas.includes(command.persona)) {
                errors.push(`Persona '${command.persona}' is not recommended for command '${command.name}'. Recommended: ${commandDef.personas.join(', ')}`);
            }
        }
        return { valid: errors.length === 0, errors };
    }
    /**
     * Get command suggestions for autocomplete
     */
    static getCommandSuggestions(input) {
        if (!input.startsWith('/')) {
            return [];
        }
        const partial = input.slice(1).toLowerCase();
        return this.AVAILABLE_COMMANDS
            .filter(cmd => cmd.name.toLowerCase().startsWith(partial))
            .map(cmd => `/${cmd.name}`)
            .slice(0, 10);
    }
    /**
     * Get flag suggestions for a command
     */
    static getFlagSuggestions(commandName, input) {
        const commandDef = this.getCommandDefinition(commandName);
        if (!commandDef) {
            return [];
        }
        const allFlags = [
            ...commandDef.flags,
            ...Object.values(this.UNIVERSAL_FLAGS).flat()
        ];
        return allFlags
            .filter(flag => flag.toLowerCase().includes(input.toLowerCase()))
            .slice(0, 10);
    }
}
exports.CommandParser = CommandParser;
//# sourceMappingURL=CommandParser.js.map