"use strict";
/**
 * Professional Command Executor for Claude Code Chat UI
 * Executes SuperClaude-style commands with proper prompt engineering
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommandExecutor = void 0;
const CommandParser_1 = require("./CommandParser");
const TaskManager_1 = require("./TaskManager");
const WorkflowTemplateManager_1 = require("./WorkflowTemplateManager");
const EvidenceManager_1 = require("./EvidenceManager");
const ConfigTemplateManager_1 = require("./ConfigTemplateManager");
const ProjectKnowledgeBase_1 = require("./ProjectKnowledgeBase");
class CommandExecutor {
    /**
     * Execute a parsed command and return the enhanced prompt
     */
    static execute(command, context) {
        const commandDef = CommandParser_1.CommandParser.getCommandDefinition(command.name);
        if (!commandDef) {
            throw new Error(`Unknown command: ${command.name}`);
        }
        // Handle special commands
        if (command.name === 'task') {
            return this.handleTaskCommand(command, context);
        }
        if (command.name === 'workflow') {
            return this.handleWorkflowCommand(command, context);
        }
        if (command.name === 'load') {
            return this.handleLoadCommand(command, context);
        }
        // Build the enhanced prompt with all integrations
        let prompt = this.buildEnhancedPrompt(command, context);
        // Apply persona if specified
        if (command.persona) {
            prompt = this.applyPersona(command.persona, prompt);
        }
        // Apply thinking level
        if (command.thinkingLevel) {
            prompt = this.applyThinkingLevel(command.thinkingLevel, prompt);
        }
        // Apply MCP flags
        if (command.mcpFlags.length > 0) {
            prompt = this.applyMcpFlags(command.mcpFlags, prompt);
        }
        // Apply quality and validation flags
        if (command.qualityFlags.length > 0) {
            prompt = this.applyQualityFlags(command.qualityFlags, prompt);
        }
        // Apply planning flags
        if (command.planningFlags.length > 0) {
            prompt = this.applyPlanningFlags(command.planningFlags, prompt);
        }
        // Apply token optimization
        const optimizationFlags = command.flags.filter(flag => ['--uc', '--ultracompressed', '--compress', '--optimize-tokens'].includes(flag));
        if (optimizationFlags.length > 0) {
            prompt = this.applyTokenOptimization(optimizationFlags, prompt);
        }
        return prompt;
    }
    /**
     * Build enhanced prompt with all integrations
     */
    static buildEnhancedPrompt(command, context) {
        // Start with base prompt
        let prompt = this.buildBasePrompt(command, context);
        // Add project context if available
        const projectContext = ProjectKnowledgeBase_1.ProjectKnowledgeBase.getCurrentContext();
        if (projectContext) {
            prompt += this.addProjectContextToPrompt(command, projectContext);
        }
        // Add evidence-driven recommendations
        prompt += this.addEvidenceBasedGuidance(command);
        // Add contextual recommendations
        const recommendations = ProjectKnowledgeBase_1.ProjectKnowledgeBase.getContextualRecommendations(command.name, command.flags);
        if (recommendations.length > 0) {
            prompt += `\nCONTEXTUAL RECOMMENDATIONS:\n${recommendations.map(r => `• ${r}`).join('\n')}\n`;
        }
        // Add configuration guidance
        const configGuidance = this.getConfigurationGuidance(command, context);
        if (configGuidance) {
            prompt += `\nCONFIGURATION GUIDANCE:\n${configGuidance}\n`;
        }
        return prompt;
    }
    /**
     * Build the base prompt for a command
     */
    static buildBasePrompt(command, context) {
        const commandDef = CommandParser_1.CommandParser.getCommandDefinition(command.name);
        let prompt = `PROFESSIONAL ${command.name.toUpperCase()} COMMAND\n\n`;
        // Add command description
        prompt += `Objective: ${commandDef.description}\n\n`;
        // Add context information
        if (context) {
            prompt += `Context:\n`;
            if (context.workspacePath)
                prompt += `- Workspace: ${context.workspacePath}\n`;
            if (context.projectType)
                prompt += `- Project Type: ${context.projectType}\n`;
            if (context.gitBranch)
                prompt += `- Git Branch: ${context.gitBranch}\n`;
            prompt += `\n`;
        }
        // Add command-specific instructions
        prompt += this.getCommandInstructions(command);
        return prompt;
    }
    /**
     * Get specific instructions for each command
     */
    static getCommandInstructions(command) {
        const instructions = {
            'review': `
PROFESSIONAL CODE REVIEW PROTOCOL:

1. **Quality Analysis**:
   - Code structure and organization
   - SOLID principles adherence
   - DRY principle compliance
   - Code complexity assessment

2. **Security Review**:
   - Vulnerability scanning
   - Input validation checks
   - Authentication/authorization review
   - Data handling security

3. **Performance Analysis**:
   - Algorithm efficiency
   - Memory usage patterns
   - Database query optimization
   - Caching opportunities

4. **Evidence-Based Recommendations**:
   - Cite specific examples
   - Reference industry standards
   - Provide measurable improvements
   - Include implementation steps

Flags Applied: ${command.flags.join(', ')}
`,
            'analyze': `
COMPREHENSIVE SYSTEM ANALYSIS:

1. **Code Analysis**:
   - Architecture patterns identification
   - Dependency mapping
   - Code quality metrics
   - Technical debt assessment

2. **Performance Profiling**:
   - Bottleneck identification
   - Resource utilization analysis
   - Scalability assessment
   - Optimization opportunities

3. **Architectural Review**:
   - Design pattern usage
   - System boundaries
   - Integration points
   - Scalability considerations

4. **Dependency Analysis**:
   - Third-party library assessment
   - Version compatibility
   - Security vulnerabilities
   - Update recommendations

Flags Applied: ${command.flags.join(', ')}
`,
            'build': `
PROFESSIONAL PROJECT BUILDER:

1. **Stack Selection**:
   - Technology stack optimization
   - Framework recommendations
   - Tool chain setup
   - Development environment

2. **Architecture Design**:
   - Project structure
   - Module organization
   - Configuration management
   - Build pipeline setup

3. **Quality Foundation**:
   - Testing framework setup
   - Code quality tools
   - CI/CD pipeline
   - Documentation structure

4. **Best Practices Implementation**:
   - Coding standards
   - Security practices
   - Performance optimization
   - Maintainability patterns

Flags Applied: ${command.flags.join(', ')}
`,
            'troubleshoot': `
SYSTEMATIC DEBUGGING PROTOCOL:

1. **Problem Investigation**:
   - Symptom analysis
   - Error pattern identification
   - Environment assessment
   - Timeline reconstruction

2. **Root Cause Analysis**:
   - Five Whys methodology
   - Dependency chain analysis
   - Configuration review
   - Data flow examination

3. **Solution Development**:
   - Fix strategy formulation
   - Risk assessment
   - Testing approach
   - Rollback planning

4. **Prevention Measures**:
   - Monitoring improvements
   - Process enhancements
   - Documentation updates
   - Team knowledge sharing

Flags Applied: ${command.flags.join(', ')}
`,
            'design': `
SYSTEM ARCHITECTURE DESIGN:

1. **Requirements Analysis**:
   - Functional requirements
   - Non-functional requirements
   - Constraints identification
   - Success criteria definition

2. **Architecture Planning**:
   - System boundaries
   - Component design
   - Integration patterns
   - Data flow design

3. **Technology Selection**:
   - Framework evaluation
   - Database design
   - Infrastructure planning
   - Security architecture

4. **Documentation**:
   - Architecture diagrams
   - API specifications
   - Deployment guides
   - Operational procedures

Flags Applied: ${command.flags.join(', ')}
`,
            'scan': `
COMPREHENSIVE SECURITY SCAN:

1. **Vulnerability Assessment**:
   - OWASP Top 10 compliance
   - Dependency vulnerabilities
   - Configuration security
   - Access control review

2. **Code Security Analysis**:
   - Input validation
   - Output encoding
   - Authentication mechanisms
   - Authorization controls

3. **Infrastructure Security**:
   - Network security
   - Data encryption
   - Backup procedures
   - Incident response

4. **Compliance Check**:
   - Regulatory requirements
   - Industry standards
   - Privacy regulations
   - Audit trail

Flags Applied: ${command.flags.join(', ')}
`,
            'deploy': `
PROFESSIONAL DEPLOYMENT PROTOCOL:

1. **Pre-deployment Validation**:
   - Code quality checks
   - Security scanning
   - Performance testing
   - Configuration validation

2. **Deployment Strategy**:
   - Environment preparation
   - Rollback planning
   - Monitoring setup
   - Health checks

3. **Execution**:
   - Staged deployment
   - Real-time monitoring
   - Performance validation
   - User acceptance testing

4. **Post-deployment**:
   - System monitoring
   - Performance analysis
   - User feedback collection
   - Documentation updates

Flags Applied: ${command.flags.join(', ')}
`,
            'migrate': `
DATABASE AND CODE MIGRATION PROTOCOL:

1. **Pre-Migration Analysis**:
   - Current state assessment
   - Dependency mapping
   - Risk evaluation
   - Backup verification

2. **Migration Strategy**:
   - Step-by-step plan
   - Rollback procedures
   - Data integrity checks
   - Performance impact analysis

3. **Execution**:
   - Incremental migration
   - Real-time monitoring
   - Validation at each step
   - Error handling

4. **Post-Migration**:
   - Verification testing
   - Performance validation
   - Documentation updates
   - Team notification

Flags Applied: ${command.flags.join(', ')}
`,
            'cleanup': `
PROJECT MAINTENANCE AND CLEANUP:

1. **Dead Code Analysis**:
   - Unused function detection
   - Orphaned file identification
   - Import/export cleanup
   - Comment maintenance

2. **Dependency Management**:
   - Outdated package detection
   - Security vulnerability scan
   - License compliance check
   - Bundle size optimization

3. **Build Optimization**:
   - Cache cleanup
   - Temporary file removal
   - Log file management
   - Asset optimization

4. **Code Quality**:
   - Linting rule updates
   - Format standardization
   - Documentation cleanup
   - Test coverage improvement

Flags Applied: ${command.flags.join(', ')}
`,
            'git': `
GIT WORKFLOW MANAGEMENT:

1. **Repository Health**:
   - Branch strategy validation
   - Commit message standards
   - Merge conflict prevention
   - History cleanup

2. **Automation Setup**:
   - Pre-commit hooks
   - CI/CD integration
   - Automated testing
   - Code quality gates

3. **Release Management**:
   - Version tagging
   - Changelog generation
   - Release notes
   - Deployment coordination

4. **Team Collaboration**:
   - Branch protection rules
   - Review requirements
   - Conflict resolution
   - Knowledge sharing

Flags Applied: ${command.flags.join(', ')}
`,
            'estimate': `
PROJECT ESTIMATION FRAMEWORK:

1. **Scope Analysis**:
   - Feature breakdown
   - Complexity assessment
   - Dependency identification
   - Resource requirements

2. **Risk Assessment**:
   - Technical risks
   - Timeline risks
   - Resource risks
   - External dependencies

3. **Estimation Methods**:
   - Story point estimation
   - Time-based estimation
   - Comparative analysis
   - Expert judgment

4. **Scenario Planning**:
   - Best case scenario
   - Worst case scenario
   - Most likely scenario
   - Contingency planning

Flags Applied: ${command.flags.join(', ')}
`,
            'spawn': `
AGENT SPAWNING AND COLLABORATION:

1. **Agent Creation**:
   - Specialized role definition
   - Capability assignment
   - Context sharing
   - Communication protocols

2. **Task Distribution**:
   - Parallel task allocation
   - Dependency management
   - Progress synchronization
   - Quality coordination

3. **Collaboration Framework**:
   - Inter-agent communication
   - Conflict resolution
   - Knowledge sharing
   - Result integration

4. **Orchestration**:
   - Workflow coordination
   - Timeline management
   - Resource allocation
   - Quality assurance

Flags Applied: ${command.flags.join(', ')}
`,
            'document': `
COMPREHENSIVE DOCUMENTATION SYSTEM:

1. **Documentation Strategy**:
   - Audience identification
   - Content structure
   - Maintenance plan
   - Quality standards

2. **Content Generation**:
   - API documentation
   - User guides
   - Technical specifications
   - Tutorial creation

3. **Multi-format Output**:
   - Interactive documentation
   - PDF generation
   - Video tutorials
   - Code examples

4. **Maintenance**:
   - Version synchronization
   - Automated updates
   - Review processes
   - Feedback integration

Flags Applied: ${command.flags.join(', ')}
`,
            'load': `
DEEP PROJECT CONTEXT ANALYSIS:

1. **Codebase Analysis**:
   - Architecture patterns
   - Design principles
   - Code quality metrics
   - Technical debt assessment

2. **Pattern Recognition**:
   - Common patterns
   - Anti-patterns
   - Best practices
   - Improvement opportunities

3. **Dependency Mapping**:
   - Internal dependencies
   - External libraries
   - Service integrations
   - Data flow analysis

4. **Team Context**:
   - Development practices
   - Code standards
   - Review processes
   - Knowledge distribution

Flags Applied: ${command.flags.join(', ')}
`,
            'task': `
ADVANCED TASK MANAGEMENT:

1. **Task Creation**:
   - Requirement analysis
   - Scope definition
   - Acceptance criteria
   - Resource planning

2. **Progress Tracking**:
   - Milestone definition
   - Status monitoring
   - Blocker identification
   - Timeline adjustment

3. **Context Management**:
   - State preservation
   - Knowledge capture
   - Decision logging
   - Progress documentation

4. **Collaboration**:
   - Team coordination
   - Knowledge sharing
   - Review processes
   - Quality assurance

Flags Applied: ${command.flags.join(', ')}
`
        };
        return instructions[command.name] || `
Execute ${command.name} command with professional standards:
- Follow industry best practices
- Provide evidence-based recommendations
- Include specific implementation steps
- Consider security and performance implications

Flags Applied: ${command.flags.join(', ')}
`;
    }
    /**
     * Apply persona-specific enhancements
     */
    static applyPersona(persona, prompt) {
        const personas = {
            'architect': `
COGNITIVE PERSONA: SYSTEM ARCHITECT
- Think in terms of scalability, maintainability, and system boundaries
- Focus on design patterns, architectural principles, and long-term sustainability
- Consider integration points, data flow, and system evolution
- Emphasize documentation and knowledge transfer
`,
            'security': `
COGNITIVE PERSONA: SECURITY EXPERT
- Apply zero-trust security principles
- Focus on threat modeling and vulnerability assessment
- Consider OWASP guidelines and security best practices
- Emphasize defense in depth and security by design
`,
            'frontend': `
COGNITIVE PERSONA: FRONTEND SPECIALIST
- Prioritize user experience and accessibility
- Focus on performance, responsiveness, and modern web standards
- Consider component reusability and maintainable CSS
- Emphasize cross-browser compatibility and mobile-first design
`,
            'backend': `
COGNITIVE PERSONA: BACKEND SPECIALIST
- Focus on API design, data modeling, and system reliability
- Consider scalability, caching, and database optimization
- Emphasize error handling, logging, and monitoring
- Think about service architecture and integration patterns
`,
            'performance': `
COGNITIVE PERSONA: PERFORMANCE EXPERT
- Focus on optimization, profiling, and benchmarking
- Consider memory usage, CPU efficiency, and I/O optimization
- Emphasize caching strategies and load balancing
- Think about scalability and resource utilization
`,
            'qa': `
COGNITIVE PERSONA: QUALITY ASSURANCE SPECIALIST
- Focus on testing strategies, edge cases, and validation
- Consider test coverage, automation, and quality metrics
- Emphasize bug prevention and quality gates
- Think about user acceptance and regression testing
`,
            'analyzer': `
COGNITIVE PERSONA: SYSTEM ANALYZER
- Apply root cause analysis and evidence-based investigation
- Focus on data collection, pattern recognition, and systematic debugging
- Consider system interactions and dependency analysis
- Emphasize documentation and knowledge preservation
`,
            'refactorer': `
COGNITIVE PERSONA: CODE REFACTORING SPECIALIST
- Focus on code quality, maintainability, and technical debt reduction
- Consider design patterns, SOLID principles, and clean code practices
- Emphasize incremental improvements and risk mitigation
- Think about testing strategies and backward compatibility
`,
            'mentor': `
COGNITIVE PERSONA: TECHNICAL MENTOR
- Focus on knowledge transfer, learning, and skill development
- Consider different experience levels and learning styles
- Emphasize clear explanations, examples, and best practices
- Think about long-term growth and team development
`
        };
        const personaPrompt = personas[persona] || '';
        return personaPrompt + '\n' + prompt;
    }
    /**
     * Apply thinking level enhancements
     */
    static applyThinkingLevel(level, prompt) {
        const thinkingPrompts = {
            'think': 'THINK THROUGH THIS STEP BY STEP:\n',
            'think-hard': 'THINK HARD THROUGH THIS WITH DEEP ANALYSIS:\n',
            'ultrathink': 'ULTRATHINK - MAXIMUM DEPTH ANALYSIS WITH COMPREHENSIVE REASONING:\n'
        };
        return thinkingPrompts[level] + prompt;
    }
    /**
     * Apply MCP flag enhancements
     */
    static applyMcpFlags(mcpFlags, prompt) {
        let mcpPrompt = '\nMCP TOOLS AVAILABLE:\n';
        if (mcpFlags.includes('--c7') || mcpFlags.includes('--all-mcp')) {
            mcpPrompt += '- Context7: Use for library documentation lookup\n';
        }
        if (mcpFlags.includes('--seq') || mcpFlags.includes('--all-mcp')) {
            mcpPrompt += '- Sequential: Use for multi-step reasoning and analysis\n';
        }
        if (mcpFlags.includes('--magic') || mcpFlags.includes('--all-mcp')) {
            mcpPrompt += '- Magic: Use for AI-generated UI components\n';
        }
        if (mcpFlags.includes('--pup') || mcpFlags.includes('--all-mcp')) {
            mcpPrompt += '- Puppeteer: Use for browser automation and testing\n';
        }
        return prompt + mcpPrompt;
    }
    /**
     * Apply quality flag enhancements
     */
    static applyQualityFlags(qualityFlags, prompt) {
        let qualityPrompt = '\nQUALITY REQUIREMENTS:\n';
        if (qualityFlags.includes('--validate')) {
            qualityPrompt += '- Perform enhanced pre-execution validation\n';
        }
        if (qualityFlags.includes('--security')) {
            qualityPrompt += '- Apply security-focused analysis and validation\n';
        }
        if (qualityFlags.includes('--coverage')) {
            qualityPrompt += '- Generate comprehensive coverage analysis\n';
        }
        if (qualityFlags.includes('--strict')) {
            qualityPrompt += '- Use zero-tolerance mode with enhanced validation\n';
        }
        return prompt + qualityPrompt;
    }
    /**
     * Apply planning flag enhancements
     */
    static applyPlanningFlags(planningFlags, prompt) {
        let planningPrompt = '\nEXECUTION REQUIREMENTS:\n';
        if (planningFlags.includes('--plan')) {
            planningPrompt += '- Show detailed execution plan before implementation\n';
        }
        if (planningFlags.includes('--dry-run')) {
            planningPrompt += '- Preview changes without actual execution\n';
        }
        if (planningFlags.includes('--interactive')) {
            planningPrompt += '- Use step-by-step guided process\n';
        }
        if (planningFlags.includes('--watch')) {
            planningPrompt += '- Provide continuous monitoring with real-time feedback\n';
        }
        return prompt + planningPrompt;
    }
    /**
     * Apply token optimization enhancements
     */
    static applyTokenOptimization(optimizationFlags, prompt) {
        let optimizedPrompt = prompt;
        if (optimizationFlags.includes('--uc') || optimizationFlags.includes('--ultracompressed')) {
            // UltraCompressed mode: Aggressive token reduction
            optimizedPrompt = this.ultraCompressPrompt(prompt);
        }
        else if (optimizationFlags.includes('--compress')) {
            // Standard compression
            optimizedPrompt = this.compressPrompt(prompt);
        }
        if (optimizationFlags.includes('--optimize-tokens')) {
            optimizedPrompt += '\nTOKEN OPTIMIZATION: Use concise language, abbreviations where clear, and structured responses.\n';
        }
        if (optimizationFlags.includes('--cache-context')) {
            optimizedPrompt += '\nCONTEXT CACHING: Reuse previous context where applicable to minimize token usage.\n';
        }
        return optimizedPrompt;
    }
    /**
     * UltraCompressed mode: 70% token reduction
     */
    static ultraCompressPrompt(prompt) {
        // Aggressive compression techniques
        let compressed = prompt
            // Remove redundant words
            .replace(/\b(the|a|an|is|are|was|were|be|been|being|have|has|had|do|does|did|will|would|could|should|may|might|can|must)\b/gi, '')
            // Compress common phrases
            .replace(/\bfor example\b/gi, 'e.g.')
            .replace(/\bthat is\b/gi, 'i.e.')
            .replace(/\band so on\b/gi, 'etc.')
            .replace(/\bwith respect to\b/gi, 're:')
            .replace(/\bin order to\b/gi, 'to')
            .replace(/\bdue to the fact that\b/gi, 'because')
            // Remove excessive whitespace
            .replace(/\s+/g, ' ')
            .replace(/\n\s*\n/g, '\n')
            // Compress bullet points
            .replace(/^\s*[-•]\s*/gm, '• ')
            // Remove filler words
            .replace(/\b(very|really|quite|rather|somewhat|fairly|pretty|extremely)\s+/gi, '')
            .trim();
        return `ULTRACOMPRESSED MODE (70% token reduction):\n${compressed}\n\nRespond concisely with structured output.`;
    }
    /**
     * Standard compression: 30% token reduction
     */
    static compressPrompt(prompt) {
        let compressed = prompt
            // Basic compression
            .replace(/\bfor example\b/gi, 'e.g.')
            .replace(/\bthat is\b/gi, 'i.e.')
            .replace(/\band so on\b/gi, 'etc.')
            // Remove excessive whitespace
            .replace(/\s+/g, ' ')
            .replace(/\n\s*\n/g, '\n')
            .trim();
        return `COMPRESSED MODE (30% token reduction):\n${compressed}\n\nUse concise language in response.`;
    }
    /**
     * Handle task management commands
     */
    static handleTaskCommand(command, context) {
        const args = command.arguments;
        const flags = command.flags;
        // Parse task command type
        let taskAction = 'status'; // default action
        if (flags.includes('--create'))
            taskAction = 'create';
        else if (flags.includes('--status'))
            taskAction = 'status';
        else if (flags.includes('--resume'))
            taskAction = 'resume';
        else if (flags.includes('--update'))
            taskAction = 'update';
        else if (flags.includes('--complete'))
            taskAction = 'complete';
        switch (taskAction) {
            case 'create':
                return this.handleTaskCreate(args, flags, context);
            case 'status':
                return this.handleTaskStatus(args, flags);
            case 'resume':
                return this.handleTaskResume(args, flags);
            case 'update':
                return this.handleTaskUpdate(args, flags);
            case 'complete':
                return this.handleTaskComplete(args, flags);
            default:
                return this.handleTaskList(flags);
        }
    }
    /**
     * Handle task creation
     */
    static handleTaskCreate(args, flags, context) {
        if (args.length === 0) {
            return 'ERROR: Task creation requires a title. Usage: /task --create "Task Title" [description]';
        }
        const title = args[0];
        const description = args.slice(1).join(' ') || title;
        // Determine complexity and priority from flags or content
        let complexity = 'moderate';
        let priority = 'medium';
        if (title.toLowerCase().includes('auth') || title.toLowerCase().includes('security')) {
            complexity = 'complex';
            priority = 'high';
        }
        if (title.toLowerCase().includes('fix') || title.toLowerCase().includes('bug')) {
            priority = 'high';
        }
        const task = TaskManager_1.TaskManager.createTask(title, description, {
            complexity,
            priority,
            autoDecompose: true
        });
        TaskManager_1.TaskManager.setCurrentTask(task.id);
        if (flags.includes('--checkpoint')) {
            TaskManager_1.TaskManager.createCheckpoint(task.id, 'Initial', 'Task created and ready to start');
        }
        return `
TASK CREATED SUCCESSFULLY

Task ID: ${task.id}
Title: ${task.title}
Status: ${task.status}
Priority: ${task.priority}
Complexity: ${task.complexity}
${task.assignedPersona ? `Assigned Persona: ${task.assignedPersona}` : ''}

${task.subtasks.length > 0 ? `\nAUTO-GENERATED SUBTASKS:\n${task.subtasks.map((st, i) => `${i + 1}. ${st.title}`).join('\n')}` : ''}

NEXT STEPS:
1. Use /task --status ${task.id} to check progress
2. Use /task --update ${task.id} "progress notes" to log updates
3. Use /task --checkpoint to save progress checkpoints

Ready to begin work on: ${task.title}
        `.trim();
    }
    /**
     * Handle task status check
     */
    static handleTaskStatus(args, flags) {
        if (args.length === 0) {
            // Show current task or list all tasks
            const currentTask = TaskManager_1.TaskManager.getCurrentTask();
            if (currentTask) {
                return TaskManager_1.TaskManager.getTaskStatus(currentTask.id);
            }
            else {
                const tasks = TaskManager_1.TaskManager.listTasks();
                if (tasks.length === 0) {
                    return 'No tasks found. Create a task with: /task --create "Task Title"';
                }
                return `RECENT TASKS:\n${tasks.slice(0, 5).map(t => `- ${t.id}: ${t.title} (${t.status})`).join('\n')}`;
            }
        }
        const taskId = args[0];
        return TaskManager_1.TaskManager.getTaskStatus(taskId);
    }
    /**
     * Handle task resume
     */
    static handleTaskResume(args, flags) {
        if (args.length === 0) {
            return 'ERROR: Task resume requires a task ID. Usage: /task --resume task-id [checkpoint-id]';
        }
        const taskId = args[0];
        const checkpointId = args[1];
        if (checkpointId) {
            const task = TaskManager_1.TaskManager.resumeFromCheckpoint(taskId, checkpointId);
            if (task) {
                return `RESUMED FROM CHECKPOINT\n\n${TaskManager_1.TaskManager.getTaskStatus(taskId)}`;
            }
            else {
                return `ERROR: Could not resume from checkpoint ${checkpointId} for task ${taskId}`;
            }
        }
        else {
            const success = TaskManager_1.TaskManager.setCurrentTask(taskId);
            if (success) {
                TaskManager_1.TaskManager.updateTask(taskId, { status: 'in-progress' });
                return `TASK RESUMED\n\n${TaskManager_1.TaskManager.getTaskStatus(taskId)}`;
            }
            else {
                return `ERROR: Task ${taskId} not found`;
            }
        }
    }
    /**
     * Handle task update
     */
    static handleTaskUpdate(args, flags) {
        if (args.length < 2) {
            return 'ERROR: Task update requires task ID and notes. Usage: /task --update task-id "progress notes"';
        }
        const taskId = args[0];
        const notes = args.slice(1).join(' ');
        const task = TaskManager_1.TaskManager.updateTask(taskId, { notes });
        if (task) {
            return `TASK UPDATED\n\n${TaskManager_1.TaskManager.getTaskStatus(taskId)}`;
        }
        else {
            return `ERROR: Task ${taskId} not found`;
        }
    }
    /**
     * Handle task completion
     */
    static handleTaskComplete(args, flags) {
        if (args.length === 0) {
            return 'ERROR: Task completion requires a task ID. Usage: /task --complete task-id';
        }
        const taskId = args[0];
        const task = TaskManager_1.TaskManager.updateTask(taskId, {
            status: 'completed',
            notes: 'Task marked as completed'
        });
        if (task) {
            // Create final checkpoint
            TaskManager_1.TaskManager.createCheckpoint(taskId, 'Completion', 'Task completed successfully');
            return `
TASK COMPLETED SUCCESSFULLY! 🎉

${TaskManager_1.TaskManager.getTaskStatus(taskId)}

COMPLETION SUMMARY:
- Total time: ${task.createdAt ? Math.round((new Date().getTime() - task.createdAt.getTime()) / (1000 * 60 * 60)) : 'Unknown'} hours
- Checkpoints created: ${task.checkpoints.length}
- Subtasks completed: ${task.subtasks.filter(st => st.status === 'completed').length}/${task.subtasks.length}

Great work! 🚀
            `.trim();
        }
        else {
            return `ERROR: Task ${taskId} not found`;
        }
    }
    /**
     * Handle task list
     */
    static handleTaskList(flags) {
        const tasks = TaskManager_1.TaskManager.listTasks();
        if (tasks.length === 0) {
            return 'No tasks found. Create a task with: /task --create "Task Title"';
        }
        return `
TASK LIST (${tasks.length} total)

${tasks.map(t => `
${t.id}: ${t.title}
Status: ${t.status} | Priority: ${t.priority} | Progress: ${TaskManager_1.TaskManager['calculateProgress'](t)}%
Updated: ${t.updatedAt.toLocaleString()}
${t.assignedPersona ? `Persona: ${t.assignedPersona}` : ''}
`).join('\n')}

Use /task --status task-id for detailed information.
        `.trim();
    }
    /**
     * Handle workflow commands
     */
    static handleWorkflowCommand(command, context) {
        const args = command.arguments;
        const flags = command.flags;
        if (flags.includes('--list')) {
            const templates = WorkflowTemplateManager_1.WorkflowTemplateManager.getTemplates();
            return `
AVAILABLE WORKFLOW TEMPLATES (${templates.length} total):

${templates.map(t => `
${t.id}: ${t.name}
Category: ${t.category} | Complexity: ${t.complexity}
Duration: ${Math.floor(t.estimatedDuration / 60)}h ${t.estimatedDuration % 60}m
Steps: ${t.steps.length} | Prerequisites: ${t.prerequisites.length}
Description: ${t.description}
`).join('\n')}

Use /workflow --show template-id for detailed information.
            `.trim();
        }
        if (flags.includes('--show') && args.length > 0) {
            return WorkflowTemplateManager_1.WorkflowTemplateManager.generateWorkflowSummary(args[0]);
        }
        if (flags.includes('--start') && args.length > 0) {
            const execution = WorkflowTemplateManager_1.WorkflowTemplateManager.startWorkflow(args[0]);
            if (execution) {
                return `
WORKFLOW STARTED: ${args[0]}

Execution ID: ${execution.id}
Status: ${execution.status}
Current Step: ${execution.currentStepId}
Started: ${execution.startTime.toLocaleString()}

Use /workflow --status ${execution.id} to check progress.
                `.trim();
            }
            else {
                return `ERROR: Workflow template '${args[0]}' not found`;
            }
        }
        return `
WORKFLOW MANAGEMENT

Available commands:
• /workflow --list                    # List all workflow templates
• /workflow --show template-id        # Show workflow details
• /workflow --start template-id       # Start workflow execution
• /workflow --status execution-id     # Check execution status

Popular workflows:
• enterprise-architecture    # Complete enterprise design workflow
• production-incident       # Production issue resolution
• fullstack-feature         # Full-stack feature development
        `.trim();
    }
    /**
     * Handle load commands (project context analysis)
     */
    static handleLoadCommand(command, context) {
        const flags = command.flags;
        if (flags.includes('--summary')) {
            return ProjectKnowledgeBase_1.ProjectKnowledgeBase.generateProjectSummary();
        }
        if (flags.includes('--search') && command.arguments.length > 0) {
            const query = command.arguments.join(' ');
            const results = ProjectKnowledgeBase_1.ProjectKnowledgeBase.searchKnowledge(query);
            return `
KNOWLEDGE SEARCH RESULTS: "${query}"

CONCEPTS (${results.concepts.length} found):
${results.concepts.slice(0, 5).map(c => `
• ${c.name} (${c.type})
  ${c.description}
  Importance: ${c.importance}/100
`).join('')}

INSIGHTS (${results.insights.length} found):
${results.insights.slice(0, 3).map(i => `
• ${i.title} (${i.type})
  ${i.description}
  Impact: ${i.impact} | Confidence: ${i.confidence}%
`).join('')}
            `.trim();
        }
        // Default load behavior - analyze current project
        const projectContext = ProjectKnowledgeBase_1.ProjectKnowledgeBase.getCurrentContext();
        if (projectContext) {
            return ProjectKnowledgeBase_1.ProjectKnowledgeBase.generateProjectSummary();
        }
        else {
            return `
PROJECT CONTEXT ANALYSIS

No project context loaded. To analyze your project:

1. /load --analyze [project-path]     # Analyze project structure
2. /load --summary                    # Show current context summary
3. /load --search "query"             # Search project knowledge
4. /load --insights                   # Show actionable insights

This will enable contextual recommendations for all commands.
            `.trim();
        }
    }
    /**
     * Add project context to prompt
     */
    static addProjectContextToPrompt(command, projectContext) {
        let contextPrompt = '\nPROJECT CONTEXT:\n';
        contextPrompt += `Project Type: ${projectContext.type}\n`;
        contextPrompt += `Domain: ${projectContext.domain}\n`;
        contextPrompt += `Architecture: ${projectContext.architecture.pattern}\n`;
        const primaryTech = projectContext.technologies
            .filter((t) => t.usage === 'primary')
            .map((t) => t.name)
            .join(', ');
        if (primaryTech) {
            contextPrompt += `Primary Technologies: ${primaryTech}\n`;
        }
        if (projectContext.codebase.testCoverage < 80) {
            contextPrompt += `⚠️ Test Coverage: ${projectContext.codebase.testCoverage}% (below recommended 80%)\n`;
        }
        if (projectContext.codebase.techDebt.score > 60) {
            contextPrompt += `⚠️ Tech Debt Score: ${projectContext.codebase.techDebt.score}/100 (needs attention)\n`;
        }
        return contextPrompt + '\n';
    }
    /**
     * Add evidence-based guidance
     */
    static addEvidenceBasedGuidance(command) {
        const domain = this.getDomainFromCommand(command);
        const bestPractices = EvidenceManager_1.EvidenceManager.getBestPractices(domain);
        if (bestPractices.length === 0) {
            return '';
        }
        let guidance = '\nEVIDENCE-BASED BEST PRACTICES:\n';
        bestPractices.slice(0, 2).forEach((bp, i) => {
            guidance += `${i + 1}. ${bp.title}\n`;
            guidance += `   ${bp.description}\n`;
            guidance += `   Rationale: ${bp.rationale}\n\n`;
        });
        return guidance;
    }
    /**
     * Get configuration guidance
     */
    static getConfigurationGuidance(command, context) {
        const projectContext = ProjectKnowledgeBase_1.ProjectKnowledgeBase.getCurrentContext();
        if (!projectContext) {
            return '';
        }
        const configContext = {
            projectType: projectContext.type,
            teamSize: projectContext.team.size,
            complexity: projectContext.architecture.pattern === 'microservices' ? 'enterprise' : 'moderate',
            domain: projectContext.domain
        };
        const config = ConfigTemplateManager_1.ConfigTemplateManager.generateCommandConfig(command.name, configContext);
        if (config.mandatoryFlags) {
            return `Mandatory flags for this context: ${config.mandatoryFlags.join(' ')}`;
        }
        if (config.defaultFlags && config.defaultFlags[command.name]) {
            return `Recommended flags: ${config.defaultFlags[command.name].join(' ')}`;
        }
        return '';
    }
    /**
     * Get domain from command context
     */
    static getDomainFromCommand(command) {
        if (command.name === 'scan' || command.flags.includes('--security')) {
            return 'security';
        }
        if (command.name === 'analyze' || command.flags.includes('--performance')) {
            return 'performance';
        }
        if (command.name === 'design' || command.name === 'build') {
            return 'architecture';
        }
        return 'general';
    }
}
exports.CommandExecutor = CommandExecutor;
//# sourceMappingURL=CommandExecutor.js.map