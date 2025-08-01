"use strict";
/**
 * Project Knowledge Base for Claude Code Chat UI
 * Implements intelligent context management and semantic understanding
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectKnowledgeBase = void 0;
class ProjectKnowledgeBase {
    static contexts = new Map();
    static currentContext;
    /**
     * Analyze project and build knowledge base
     */
    static async analyzeProject(projectPath, projectName) {
        const contextId = this.generateContextId();
        // Initialize basic context
        const context = {
            id: contextId,
            name: projectName,
            type: 'web-app', // Will be detected
            domain: 'general',
            technologies: [],
            architecture: {
                pattern: 'mvc',
                components: [],
                dependencies: [],
                dataFlow: [],
                integrations: []
            },
            team: {
                size: 1,
                roles: ['developer'],
                experience: 'mixed',
                practices: [],
                tools: []
            },
            codebase: {
                languages: {},
                linesOfCode: 0,
                testCoverage: 0,
                complexity: 0,
                techDebt: {
                    score: 0,
                    issues: [],
                    trends: 'stable'
                },
                patterns: []
            },
            knowledge: {
                concepts: [],
                relationships: [],
                insights: []
            },
            lastAnalyzed: new Date()
        };
        // Perform analysis (simulated - in real implementation would scan files)
        await this.detectTechnologies(context, projectPath);
        await this.analyzeArchitecture(context, projectPath);
        await this.analyzeCodebase(context, projectPath);
        await this.buildKnowledgeGraph(context);
        await this.generateInsights(context);
        this.contexts.set(contextId, context);
        this.currentContext = contextId;
        return context;
    }
    /**
     * Get current project context
     */
    static getCurrentContext() {
        return this.currentContext ? this.contexts.get(this.currentContext) : undefined;
    }
    /**
     * Search knowledge base
     */
    static searchKnowledge(query, contextId) {
        const context = contextId
            ? this.contexts.get(contextId)
            : this.getCurrentContext();
        if (!context) {
            return { concepts: [], insights: [] };
        }
        const queryLower = query.toLowerCase();
        const concepts = context.knowledge.concepts.filter(c => c.name.toLowerCase().includes(queryLower) ||
            c.description.toLowerCase().includes(queryLower)).sort((a, b) => b.importance - a.importance);
        const insights = context.knowledge.insights.filter(i => i.title.toLowerCase().includes(queryLower) ||
            i.description.toLowerCase().includes(queryLower)).sort((a, b) => b.confidence - a.confidence);
        return { concepts, insights };
    }
    /**
     * Get contextual recommendations
     */
    static getContextualRecommendations(commandName, flags = []) {
        const context = this.getCurrentContext();
        if (!context) {
            return [];
        }
        const recommendations = [];
        // Technology-specific recommendations
        const hasFrontend = context.technologies.some(t => t.category === 'frontend');
        const hasBackend = context.technologies.some(t => t.category === 'backend');
        const hasDatabase = context.technologies.some(t => t.category === 'database');
        if (commandName === 'review') {
            if (hasFrontend) {
                recommendations.push('Consider adding --accessibility flag for frontend code review');
            }
            if (hasDatabase) {
                recommendations.push('Add --security flag to check for SQL injection vulnerabilities');
            }
            if (context.codebase.testCoverage < 80) {
                recommendations.push('Focus on test coverage - current coverage is low');
            }
        }
        if (commandName === 'build') {
            if (context.type === 'web-app') {
                recommendations.push('Use --react or --vue flag based on your frontend framework');
            }
            if (context.team.size > 5) {
                recommendations.push('Consider --tdd flag for better collaboration in large teams');
            }
        }
        if (commandName === 'scan') {
            if (context.domain === 'finance' || context.domain === 'healthcare') {
                recommendations.push('Use --compliance flag for regulated industries');
            }
            if (context.codebase.techDebt.score > 70) {
                recommendations.push('High tech debt detected - consider comprehensive security scan');
            }
        }
        // Architecture-specific recommendations
        if (context.architecture.pattern === 'microservices') {
            recommendations.push('Consider service-specific analysis with --service flag');
        }
        return recommendations;
    }
    /**
     * Generate project summary
     */
    static generateProjectSummary(contextId) {
        const context = contextId
            ? this.contexts.get(contextId)
            : this.getCurrentContext();
        if (!context) {
            return 'No project context available';
        }
        const primaryTech = context.technologies
            .filter(t => t.usage === 'primary')
            .map(t => t.name)
            .join(', ');
        const highImpactInsights = context.knowledge.insights
            .filter(i => i.impact === 'high')
            .length;
        return `
PROJECT CONTEXT SUMMARY

Project: ${context.name}
Type: ${context.type.toUpperCase()}
Domain: ${context.domain}
Architecture: ${context.architecture.pattern.toUpperCase()}

TECHNOLOGY STACK:
Primary: ${primaryTech}
Languages: ${Object.keys(context.codebase.languages).join(', ')}

CODEBASE METRICS:
Lines of Code: ${context.codebase.linesOfCode.toLocaleString()}
Test Coverage: ${context.codebase.testCoverage}%
Complexity Score: ${context.codebase.complexity}/10
Tech Debt Score: ${context.codebase.techDebt.score}/100

TEAM CONTEXT:
Size: ${context.team.size} members
Experience: ${context.team.experience.toUpperCase()}
Practices: ${context.team.practices.join(', ')}

KNOWLEDGE INSIGHTS:
Total Concepts: ${context.knowledge.concepts.length}
High-Impact Insights: ${highImpactInsights}
Architecture Components: ${context.architecture.components.length}

RECOMMENDATIONS:
${context.knowledge.insights
            .filter(i => i.actionable && i.impact !== 'low')
            .slice(0, 3)
            .map(i => `• ${i.title}`)
            .join('\n')}

Last Analyzed: ${context.lastAnalyzed.toLocaleString()}
        `.trim();
    }
    /**
     * Detect technologies in project
     */
    static async detectTechnologies(context, projectPath) {
        // Simulated technology detection
        context.technologies = [
            { name: 'React', category: 'frontend', version: '18.0', usage: 'primary', confidence: 95 },
            { name: 'TypeScript', category: 'frontend', version: '4.8', usage: 'primary', confidence: 90 },
            { name: 'Node.js', category: 'backend', version: '18.0', usage: 'primary', confidence: 85 },
            { name: 'Express', category: 'backend', version: '4.18', usage: 'primary', confidence: 80 },
            { name: 'PostgreSQL', category: 'database', version: '14.0', usage: 'primary', confidence: 75 }
        ];
        // Detect project type based on technologies
        const hasFrontend = context.technologies.some(t => t.category === 'frontend');
        const hasBackend = context.technologies.some(t => t.category === 'backend');
        if (hasFrontend && hasBackend) {
            context.type = 'web-app';
        }
        else if (hasBackend) {
            context.type = 'api';
        }
    }
    /**
     * Analyze project architecture
     */
    static async analyzeArchitecture(context, projectPath) {
        // Simulated architecture analysis
        context.architecture.components = [
            {
                name: 'Frontend App',
                type: 'module',
                responsibilities: ['User Interface', 'State Management', 'Routing'],
                interfaces: ['REST API', 'WebSocket'],
                location: '/src/frontend'
            },
            {
                name: 'API Server',
                type: 'service',
                responsibilities: ['Business Logic', 'Data Validation', 'Authentication'],
                interfaces: ['HTTP REST', 'Database'],
                location: '/src/backend'
            },
            {
                name: 'Database',
                type: 'database',
                responsibilities: ['Data Persistence', 'Data Integrity'],
                interfaces: ['SQL'],
                location: 'postgresql://localhost'
            }
        ];
        context.architecture.dependencies = [
            { from: 'Frontend App', to: 'API Server', type: 'api-call', strength: 'strong' },
            { from: 'API Server', to: 'Database', type: 'database', strength: 'strong' }
        ];
    }
    /**
     * Analyze codebase metrics
     */
    static async analyzeCodebase(context, projectPath) {
        // Simulated codebase analysis
        context.codebase = {
            languages: { 'TypeScript': 70, 'JavaScript': 20, 'CSS': 8, 'HTML': 2 },
            linesOfCode: 15000,
            testCoverage: 75,
            complexity: 6.2,
            techDebt: {
                score: 35,
                issues: [
                    {
                        type: 'code-smell',
                        severity: 'medium',
                        location: '/src/utils/helpers.ts',
                        description: 'Large function with multiple responsibilities',
                        effort: 4
                    }
                ],
                trends: 'improving'
            },
            patterns: [
                {
                    name: 'Observer Pattern',
                    type: 'design-pattern',
                    occurrences: 5,
                    locations: ['/src/store', '/src/events'],
                    quality: 'good'
                }
            ]
        };
    }
    /**
     * Build knowledge graph
     */
    static async buildKnowledgeGraph(context) {
        // Simulated knowledge graph building
        context.knowledge.concepts = [
            {
                id: 'auth-system',
                name: 'Authentication System',
                type: 'feature',
                description: 'User authentication and authorization',
                importance: 90,
                references: ['/src/auth', '/docs/auth.md']
            },
            {
                id: 'api-layer',
                name: 'API Layer',
                type: 'component',
                description: 'RESTful API endpoints and middleware',
                importance: 85,
                references: ['/src/api', '/src/middleware']
            }
        ];
        context.knowledge.relationships = [
            {
                from: 'auth-system',
                to: 'api-layer',
                type: 'uses',
                strength: 80
            }
        ];
    }
    /**
     * Generate insights
     */
    static async generateInsights(context) {
        context.knowledge.insights = [
            {
                id: 'test-coverage-low',
                type: 'risk',
                title: 'Test Coverage Below Recommended Threshold',
                description: 'Current test coverage is 75%, below the recommended 80% for production applications',
                evidence: ['Test coverage report', 'Industry best practices'],
                confidence: 85,
                impact: 'medium',
                actionable: true,
                recommendations: [
                    'Add unit tests for utility functions',
                    'Implement integration tests for API endpoints',
                    'Set up automated coverage reporting'
                ]
            }
        ];
    }
    /**
     * Generate unique context ID
     */
    static generateContextId() {
        return `context-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
}
exports.ProjectKnowledgeBase = ProjectKnowledgeBase;
//# sourceMappingURL=ProjectKnowledgeBase.js.map