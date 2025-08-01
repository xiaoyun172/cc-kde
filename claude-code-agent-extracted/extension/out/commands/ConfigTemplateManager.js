"use strict";
/**
 * Configuration Template Manager for Claude Code Chat UI
 * Implements @include template system and modular configuration management
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigTemplateManager = void 0;
class ConfigTemplateManager {
    static templates = new Map();
    static resolvedConfigs = new Map();
    /**
     * Initialize with built-in configuration templates
     */
    static initialize() {
        this.loadBuiltInTemplates();
    }
    /**
     * Load built-in configuration templates
     */
    static loadBuiltInTemplates() {
        // Universal Constants Template
        this.registerTemplate({
            id: 'universal-constants',
            name: 'Universal Constants',
            description: 'Core constants and flags used across all commands',
            category: 'universal',
            version: '1.0.0',
            content: {
                flags: {
                    thinking: ['--think', '--think-hard', '--ultrathink'],
                    optimization: ['--uc', '--ultracompressed', '--compress'],
                    mcp: ['--c7', '--seq', '--magic', '--pup', '--all-mcp'],
                    quality: ['--validate', '--security', '--coverage', '--strict'],
                    planning: ['--plan', '--dry-run', '--interactive', '--checkpoint']
                },
                personas: [
                    'architect', 'security', 'frontend', 'backend',
                    'performance', 'qa', 'analyzer', 'refactorer', 'mentor'
                ],
                priorities: ['low', 'medium', 'high', 'critical'],
                complexities: ['simple', 'moderate', 'complex', 'epic']
            },
            dependencies: [],
            variables: [],
            lastUpdated: new Date(),
            author: 'Claude Code Chat UI'
        });
        // Command Defaults Template
        this.registerTemplate({
            id: 'command-defaults',
            name: 'Command Default Settings',
            description: 'Default settings and behaviors for all commands',
            category: 'command',
            version: '1.0.0',
            content: {
                defaultFlags: {
                    review: ['--quality', '--evidence'],
                    analyze: ['--deep'],
                    build: ['--validate'],
                    troubleshoot: ['--five-whys'],
                    design: ['--plan'],
                    scan: ['--security'],
                    deploy: ['--validate', '--monitor'],
                    task: ['--checkpoint']
                },
                defaultPersonas: {
                    review: 'qa',
                    analyze: 'analyzer',
                    build: 'architect',
                    troubleshoot: 'analyzer',
                    design: 'architect',
                    scan: 'security',
                    deploy: 'backend',
                    task: 'architect'
                },
                timeouts: {
                    review: 300, // 5 minutes
                    analyze: 600, // 10 minutes
                    build: 1800, // 30 minutes
                    troubleshoot: 900, // 15 minutes
                    design: 1200, // 20 minutes
                    scan: 600, // 10 minutes
                    deploy: 1800, // 30 minutes
                    task: 0 // no timeout
                }
            },
            dependencies: ['universal-constants'],
            variables: [
                {
                    name: 'defaultTimeout',
                    type: 'number',
                    description: 'Default timeout in seconds for commands',
                    defaultValue: 600,
                    required: false
                }
            ],
            lastUpdated: new Date(),
            author: 'Claude Code Chat UI'
        });
        // Project Type Templates
        this.registerTemplate({
            id: 'project-web-app',
            name: 'Web Application Project',
            description: 'Configuration for web application projects',
            category: 'project',
            version: '1.0.0',
            content: {
                recommendedCommands: [
                    'review --security --accessibility',
                    'build --react --tdd',
                    'test --e2e --accessibility',
                    'scan --owasp --performance',
                    'deploy --canary --monitor'
                ],
                requiredPersonas: ['frontend', 'backend', 'security'],
                workflows: ['fullstack-feature', 'security-audit'],
                qualityGates: {
                    codeReview: true,
                    securityScan: true,
                    performanceTest: true,
                    accessibilityTest: true
                },
                tools: {
                    frontend: ['react', 'typescript', 'webpack'],
                    backend: ['node', 'express', 'database'],
                    testing: ['jest', 'cypress', 'lighthouse'],
                    deployment: ['docker', 'kubernetes', 'ci-cd']
                }
            },
            dependencies: ['universal-constants', 'command-defaults'],
            variables: [
                {
                    name: 'frontendFramework',
                    type: 'string',
                    description: 'Frontend framework (react, vue, angular)',
                    defaultValue: 'react',
                    required: true,
                    validation: '^(react|vue|angular)$'
                },
                {
                    name: 'backendFramework',
                    type: 'string',
                    description: 'Backend framework (express, fastify, nest)',
                    defaultValue: 'express',
                    required: true
                }
            ],
            lastUpdated: new Date(),
            author: 'Claude Code Chat UI'
        });
        // Enterprise Configuration Template
        this.registerTemplate({
            id: 'enterprise-config',
            name: 'Enterprise Configuration',
            description: 'Configuration for enterprise-grade projects',
            category: 'project',
            version: '1.0.0',
            content: {
                mandatoryFlags: ['--validate', '--security', '--evidence', '--strict'],
                requiredWorkflows: ['enterprise-architecture', 'security-audit', 'compliance-check'],
                approvalRequired: true,
                documentationRequired: true,
                complianceStandards: ['SOC2', 'GDPR', 'HIPAA'],
                qualityThresholds: {
                    codeCoverage: 90,
                    securityScore: 95,
                    performanceScore: 90,
                    accessibilityScore: 95
                },
                reviewRequirements: {
                    codeReview: 2, // minimum reviewers
                    architectureReview: true,
                    securityReview: true,
                    performanceReview: true
                }
            },
            dependencies: ['universal-constants', 'command-defaults'],
            variables: [
                {
                    name: 'complianceLevel',
                    type: 'string',
                    description: 'Required compliance level (basic, standard, strict)',
                    defaultValue: 'standard',
                    required: true
                },
                {
                    name: 'teamSize',
                    type: 'number',
                    description: 'Team size for review requirements',
                    defaultValue: 8,
                    required: true
                }
            ],
            lastUpdated: new Date(),
            author: 'Claude Code Chat UI'
        });
    }
    /**
     * Register a new configuration template
     */
    static registerTemplate(template) {
        this.templates.set(template.id, template);
    }
    /**
     * Resolve configuration with @include processing
     */
    static resolveConfig(templateId, context = {}, variables = {}) {
        const template = this.templates.get(templateId);
        if (!template) {
            return null;
        }
        const resolvedId = `${templateId}-${Date.now()}`;
        const includedTemplates = [templateId];
        let resolvedContent = JSON.parse(JSON.stringify(template.content));
        // Resolve dependencies (@include functionality)
        for (const depId of template.dependencies) {
            const depTemplate = this.templates.get(depId);
            if (depTemplate) {
                includedTemplates.push(depId);
                resolvedContent = this.mergeConfigs(resolvedContent, depTemplate.content);
            }
        }
        // Apply variable substitution
        resolvedContent = this.substituteVariables(resolvedContent, template.variables, variables);
        // Apply context-specific customizations
        resolvedContent = this.applyContextCustomizations(resolvedContent, context);
        const resolved = {
            id: resolvedId,
            content: resolvedContent,
            resolvedAt: new Date(),
            context,
            includedTemplates
        };
        this.resolvedConfigs.set(resolvedId, resolved);
        return resolved;
    }
    /**
     * Get configuration template by ID
     */
    static getTemplate(id) {
        return this.templates.get(id);
    }
    /**
     * Get all templates by category
     */
    static getTemplatesByCategory(category) {
        return Array.from(this.templates.values())
            .filter(t => t.category === category);
    }
    /**
     * Generate configuration for command
     */
    static generateCommandConfig(commandName, context = {}) {
        // Start with universal constants
        let config = this.resolveConfig('universal-constants', context);
        if (!config) {
            return {};
        }
        // Add command defaults
        const commandDefaults = this.resolveConfig('command-defaults', context);
        if (commandDefaults) {
            config.content = this.mergeConfigs(config.content, commandDefaults.content);
        }
        // Add project-specific configuration
        if (context.projectType) {
            const projectConfig = this.resolveConfig(`project-${context.projectType}`, context);
            if (projectConfig) {
                config.content = this.mergeConfigs(config.content, projectConfig.content);
            }
        }
        // Add enterprise configuration if applicable
        if (context.complexity === 'enterprise') {
            const enterpriseConfig = this.resolveConfig('enterprise-config', context);
            if (enterpriseConfig) {
                config.content = this.mergeConfigs(config.content, enterpriseConfig.content);
            }
        }
        return config.content;
    }
    /**
     * Merge two configuration objects
     */
    static mergeConfigs(base, override) {
        const result = JSON.parse(JSON.stringify(base));
        for (const key in override) {
            if (override.hasOwnProperty(key)) {
                if (typeof override[key] === 'object' && !Array.isArray(override[key])) {
                    result[key] = this.mergeConfigs(result[key] || {}, override[key]);
                }
                else if (Array.isArray(override[key])) {
                    result[key] = [...(result[key] || []), ...override[key]];
                }
                else {
                    result[key] = override[key];
                }
            }
        }
        return result;
    }
    /**
     * Substitute variables in configuration
     */
    static substituteVariables(content, variables, values) {
        let contentStr = JSON.stringify(content);
        for (const variable of variables) {
            const value = values[variable.name] !== undefined
                ? values[variable.name]
                : variable.defaultValue;
            const placeholder = `{{${variable.name}}}`;
            contentStr = contentStr.replace(new RegExp(placeholder, 'g'), value);
        }
        return JSON.parse(contentStr);
    }
    /**
     * Apply context-specific customizations
     */
    static applyContextCustomizations(content, context) {
        const customized = JSON.parse(JSON.stringify(content));
        // Team size adjustments
        if (context.teamSize && context.teamSize > 10) {
            // Large team - add more review requirements
            if (customized.reviewRequirements) {
                customized.reviewRequirements.codeReview = Math.max(customized.reviewRequirements.codeReview || 1, Math.ceil(context.teamSize / 5));
            }
        }
        // Complexity adjustments
        if (context.complexity === 'enterprise') {
            // Enterprise complexity - stricter requirements
            if (customized.qualityThresholds) {
                Object.keys(customized.qualityThresholds).forEach(key => {
                    customized.qualityThresholds[key] = Math.max(customized.qualityThresholds[key], 90);
                });
            }
        }
        // Domain-specific adjustments
        if (context.domain === 'healthcare' || context.domain === 'finance') {
            // High-security domains
            if (customized.mandatoryFlags) {
                customized.mandatoryFlags.push('--security', '--compliance', '--audit');
            }
        }
        return customized;
    }
    /**
     * Validate configuration template
     */
    static validateTemplate(template) {
        const errors = [];
        // Check required fields
        if (!template.id || !template.name || !template.content) {
            errors.push('Template must have id, name, and content');
        }
        // Check dependencies exist
        for (const depId of template.dependencies) {
            if (!this.templates.has(depId)) {
                errors.push(`Dependency template '${depId}' not found`);
            }
        }
        // Check for circular dependencies
        if (this.hasCircularDependency(template.id, template.dependencies)) {
            errors.push('Circular dependency detected');
        }
        return { valid: errors.length === 0, errors };
    }
    /**
     * Check for circular dependencies
     */
    static hasCircularDependency(templateId, dependencies, visited = new Set()) {
        if (visited.has(templateId)) {
            return true;
        }
        visited.add(templateId);
        for (const depId of dependencies) {
            const depTemplate = this.templates.get(depId);
            if (depTemplate && this.hasCircularDependency(depId, depTemplate.dependencies, visited)) {
                return true;
            }
        }
        visited.delete(templateId);
        return false;
    }
}
exports.ConfigTemplateManager = ConfigTemplateManager;
// Initialize built-in templates
ConfigTemplateManager.initialize();
//# sourceMappingURL=ConfigTemplateManager.js.map