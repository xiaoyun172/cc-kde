"use strict";
/**
 * Workflow Template Manager for Claude Code Chat UI
 * Implements standardized development workflows and process automation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkflowTemplateManager = void 0;
class WorkflowTemplateManager {
    static templates = new Map();
    static executions = new Map();
    /**
     * Initialize with built-in workflow templates
     */
    static initialize() {
        this.loadBuiltInTemplates();
    }
    /**
     * Load built-in workflow templates
     */
    static loadBuiltInTemplates() {
        // Enterprise Architecture Workflow
        this.registerTemplate({
            id: 'enterprise-architecture',
            name: 'Enterprise Architecture Design',
            description: 'Complete enterprise-grade system architecture workflow',
            category: 'development',
            complexity: 'enterprise',
            estimatedDuration: 480, // 8 hours
            prerequisites: ['Requirements document', 'Stakeholder approval', 'Technology constraints'],
            steps: [
                {
                    id: 'requirements-analysis',
                    name: 'Requirements Analysis',
                    command: '/analyze --requirements --deep --persona-architect --evidence',
                    description: 'Analyze functional and non-functional requirements',
                    estimatedTime: 60,
                    dependencies: [],
                    optional: false,
                    persona: 'architect',
                    flags: ['--deep', '--evidence'],
                    validation: {
                        type: 'review',
                        criteria: ['All requirements documented', 'Stakeholder sign-off', 'Constraints identified']
                    }
                },
                {
                    id: 'architecture-design',
                    name: 'System Architecture Design',
                    command: '/design --api --ddd --microservices --openapi --persona-architect --plan',
                    description: 'Design system architecture with DDD and microservices',
                    estimatedTime: 120,
                    dependencies: ['requirements-analysis'],
                    optional: false,
                    persona: 'architect',
                    flags: ['--api', '--ddd', '--microservices', '--plan'],
                    validation: {
                        type: 'review',
                        criteria: ['Architecture diagrams complete', 'API contracts defined', 'Service boundaries clear']
                    }
                },
                {
                    id: 'security-review',
                    name: 'Security Architecture Review',
                    command: '/scan --security --owasp --compliance --persona-security --strict',
                    description: 'Comprehensive security analysis and threat modeling',
                    estimatedTime: 90,
                    dependencies: ['architecture-design'],
                    optional: false,
                    persona: 'security',
                    flags: ['--security', '--owasp', '--strict'],
                    validation: {
                        type: 'review',
                        criteria: ['Threat model complete', 'Security controls defined', 'Compliance verified']
                    }
                },
                {
                    id: 'estimation',
                    name: 'Project Estimation',
                    command: '/estimate --detailed --risk --worst-case --team-size 8 --persona-analyzer',
                    description: 'Detailed project estimation with risk analysis',
                    estimatedTime: 45,
                    dependencies: ['architecture-design'],
                    optional: false,
                    persona: 'analyzer',
                    flags: ['--detailed', '--risk', '--worst-case'],
                    validation: {
                        type: 'review',
                        criteria: ['Estimates documented', 'Risks identified', 'Timeline approved']
                    }
                },
                {
                    id: 'implementation-plan',
                    name: 'Implementation Planning',
                    command: '/task --create "Implementation Plan" --persona-architect --checkpoint',
                    description: 'Create detailed implementation plan with milestones',
                    estimatedTime: 60,
                    dependencies: ['estimation', 'security-review'],
                    optional: false,
                    persona: 'architect',
                    flags: ['--checkpoint'],
                    validation: {
                        type: 'review',
                        criteria: ['Milestones defined', 'Dependencies mapped', 'Resources allocated']
                    }
                },
                {
                    id: 'documentation',
                    name: 'Architecture Documentation',
                    command: '/document --technical --api --reference --interactive --persona-mentor',
                    description: 'Generate comprehensive architecture documentation',
                    estimatedTime: 90,
                    dependencies: ['implementation-plan'],
                    optional: false,
                    persona: 'mentor',
                    flags: ['--technical', '--api', '--reference'],
                    validation: {
                        type: 'review',
                        criteria: ['Documentation complete', 'Diagrams included', 'API docs generated']
                    }
                }
            ],
            tags: ['enterprise', 'architecture', 'planning', 'documentation'],
            version: '1.0.0',
            author: 'Claude Code Chat UI',
            lastUpdated: new Date()
        });
        // Production Issue Resolution Workflow
        this.registerTemplate({
            id: 'production-incident',
            name: 'Production Incident Resolution',
            description: 'Systematic approach to production issue resolution',
            category: 'maintenance',
            complexity: 'complex',
            estimatedDuration: 180, // 3 hours
            prerequisites: ['Incident reported', 'Access to production logs', 'Team availability'],
            steps: [
                {
                    id: 'incident-triage',
                    name: 'Incident Triage',
                    command: '/troubleshoot --investigate --prod --five-whys --persona-analyzer --uc',
                    description: 'Initial investigation and impact assessment',
                    estimatedTime: 30,
                    dependencies: [],
                    optional: false,
                    persona: 'analyzer',
                    flags: ['--investigate', '--prod', '--five-whys'],
                    validation: {
                        type: 'manual',
                        criteria: ['Impact assessed', 'Severity determined', 'Initial hypothesis formed']
                    }
                },
                {
                    id: 'root-cause-analysis',
                    name: 'Root Cause Analysis',
                    command: '/analyze --forensic --deep --profile --persona-analyzer --seq',
                    description: 'Deep dive analysis to identify root cause',
                    estimatedTime: 60,
                    dependencies: ['incident-triage'],
                    optional: false,
                    persona: 'analyzer',
                    flags: ['--forensic', '--deep', '--profile'],
                    validation: {
                        type: 'review',
                        criteria: ['Root cause identified', 'Evidence collected', 'Timeline reconstructed']
                    }
                },
                {
                    id: 'hotfix-development',
                    name: 'Hotfix Development',
                    command: '/build --hotfix --validate --test --persona-backend --checkpoint',
                    description: 'Develop and test hotfix solution',
                    estimatedTime: 45,
                    dependencies: ['root-cause-analysis'],
                    optional: false,
                    persona: 'backend',
                    flags: ['--hotfix', '--validate', '--test'],
                    validation: {
                        type: 'test',
                        criteria: ['Tests pass', 'Code reviewed', 'Hotfix validated']
                    }
                },
                {
                    id: 'deployment',
                    name: 'Emergency Deployment',
                    command: '/deploy --env prod --hotfix --monitor --rollback-ready --validate',
                    description: 'Deploy hotfix with monitoring and rollback capability',
                    estimatedTime: 30,
                    dependencies: ['hotfix-development'],
                    optional: false,
                    flags: ['--hotfix', '--monitor', '--rollback-ready'],
                    validation: {
                        type: 'automatic',
                        criteria: ['Deployment successful', 'Monitoring active', 'Issue resolved'],
                        timeout: 15
                    }
                },
                {
                    id: 'post-incident-review',
                    name: 'Post-Incident Review',
                    command: '/document --incident --lessons-learned --action-items --persona-mentor',
                    description: 'Document lessons learned and improvement actions',
                    estimatedTime: 30,
                    dependencies: ['deployment'],
                    optional: false,
                    persona: 'mentor',
                    flags: ['--incident', '--lessons-learned'],
                    validation: {
                        type: 'review',
                        criteria: ['Incident documented', 'Action items created', 'Process improvements identified']
                    }
                }
            ],
            tags: ['production', 'incident', 'hotfix', 'emergency'],
            version: '1.0.0',
            author: 'Claude Code Chat UI',
            lastUpdated: new Date()
        });
        // Full-Stack Feature Development Workflow
        this.registerTemplate({
            id: 'fullstack-feature',
            name: 'Full-Stack Feature Development',
            description: 'Complete feature development from design to deployment',
            category: 'development',
            complexity: 'complex',
            estimatedDuration: 600, // 10 hours
            prerequisites: ['Feature requirements', 'Design mockups', 'API specifications'],
            steps: [
                {
                    id: 'feature-analysis',
                    name: 'Feature Analysis',
                    command: '/analyze --requirements --dependencies --persona-architect --evidence',
                    description: 'Analyze feature requirements and dependencies',
                    estimatedTime: 45,
                    dependencies: [],
                    optional: false,
                    persona: 'architect',
                    flags: ['--requirements', '--dependencies', '--evidence']
                },
                {
                    id: 'api-design',
                    name: 'API Design',
                    command: '/design --api --openapi --validation --persona-backend --plan',
                    description: 'Design RESTful API with OpenAPI specification',
                    estimatedTime: 60,
                    dependencies: ['feature-analysis'],
                    optional: false,
                    persona: 'backend',
                    flags: ['--api', '--openapi', '--validation']
                },
                {
                    id: 'frontend-design',
                    name: 'Frontend Component Design',
                    command: '/design --components --accessibility --responsive --persona-frontend --magic',
                    description: 'Design frontend components with accessibility',
                    estimatedTime: 75,
                    dependencies: ['feature-analysis'],
                    optional: false,
                    persona: 'frontend',
                    flags: ['--components', '--accessibility', '--responsive']
                },
                {
                    id: 'backend-implementation',
                    name: 'Backend Implementation',
                    command: '/build --api --tdd --validation --persona-backend --checkpoint',
                    description: 'Implement backend API with TDD approach',
                    estimatedTime: 180,
                    dependencies: ['api-design'],
                    optional: false,
                    persona: 'backend',
                    flags: ['--api', '--tdd', '--validation']
                },
                {
                    id: 'frontend-implementation',
                    name: 'Frontend Implementation',
                    command: '/build --react --components --magic --persona-frontend --checkpoint',
                    description: 'Implement frontend components with React',
                    estimatedTime: 150,
                    dependencies: ['frontend-design'],
                    optional: false,
                    persona: 'frontend',
                    flags: ['--react', '--components', '--magic']
                },
                {
                    id: 'integration-testing',
                    name: 'Integration Testing',
                    command: '/test --integration --e2e --api --persona-qa --pup',
                    description: 'Comprehensive integration and E2E testing',
                    estimatedTime: 90,
                    dependencies: ['backend-implementation', 'frontend-implementation'],
                    optional: false,
                    persona: 'qa',
                    flags: ['--integration', '--e2e', '--api']
                }
            ],
            tags: ['fullstack', 'feature', 'development', 'testing'],
            version: '1.0.0',
            author: 'Claude Code Chat UI',
            lastUpdated: new Date()
        });
    }
    /**
     * Register a new workflow template
     */
    static registerTemplate(template) {
        this.templates.set(template.id, template);
    }
    /**
     * Get all available workflow templates
     */
    static getTemplates(category) {
        const templates = Array.from(this.templates.values());
        if (category) {
            return templates.filter(t => t.category === category);
        }
        return templates;
    }
    /**
     * Get workflow template by ID
     */
    static getTemplate(id) {
        return this.templates.get(id);
    }
    /**
     * Start workflow execution
     */
    static startWorkflow(templateId, context) {
        const template = this.templates.get(templateId);
        if (!template) {
            return null;
        }
        const executionId = this.generateExecutionId();
        const execution = {
            id: executionId,
            templateId,
            status: 'created',
            currentStepId: template.steps[0]?.id,
            completedSteps: [],
            failedSteps: [],
            startTime: new Date(),
            context: context || {},
            results: []
        };
        this.executions.set(executionId, execution);
        return execution;
    }
    /**
     * Get workflow execution status
     */
    static getExecution(executionId) {
        return this.executions.get(executionId);
    }
    /**
     * Generate workflow execution summary
     */
    static generateWorkflowSummary(templateId) {
        const template = this.templates.get(templateId);
        if (!template) {
            return 'Workflow template not found';
        }
        let summary = `
WORKFLOW TEMPLATE: ${template.name}

Description: ${template.description}
Category: ${template.category.toUpperCase()}
Complexity: ${template.complexity.toUpperCase()}
Estimated Duration: ${Math.floor(template.estimatedDuration / 60)}h ${template.estimatedDuration % 60}m

PREREQUISITES:
${template.prerequisites.map(p => `• ${p}`).join('\n')}

WORKFLOW STEPS (${template.steps.length} total):
${template.steps.map((step, i) => `
${i + 1}. ${step.name} (${step.estimatedTime}min)
   Command: ${step.command}
   Persona: ${step.persona || 'default'}
   ${step.optional ? '[OPTIONAL]' : '[REQUIRED]'}
   Dependencies: ${step.dependencies.length > 0 ? step.dependencies.join(', ') : 'None'}
`).join('')}

Tags: ${template.tags.join(', ')}
Version: ${template.version}
        `.trim();
        return summary;
    }
    /**
     * Generate execution ID
     */
    static generateExecutionId() {
        return `workflow-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
}
exports.WorkflowTemplateManager = WorkflowTemplateManager;
// Initialize built-in templates
WorkflowTemplateManager.initialize();
//# sourceMappingURL=WorkflowTemplateManager.js.map