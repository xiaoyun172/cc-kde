"use strict";
/**
 * Advanced Task Management System for Claude Code Chat UI
 * Implements SuperClaude-style task orchestration and workflow management
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskManager = void 0;
class TaskManager {
    static tasks = new Map();
    static currentTaskId;
    /**
     * Create a new task with intelligent decomposition
     */
    static createTask(title, description, options = {}) {
        const taskId = this.generateTaskId();
        const now = new Date();
        const task = {
            id: taskId,
            title,
            description,
            status: 'created',
            priority: options.priority || 'medium',
            complexity: options.complexity || 'moderate',
            createdAt: now,
            updatedAt: now,
            assignedPersona: options.persona,
            subtasks: [],
            dependencies: [],
            blockers: [],
            checkpoints: [],
            context: {
                relatedFiles: [],
                codeChanges: [],
                decisions: [],
                learnings: [],
                resources: []
            },
            tags: [],
            notes: []
        };
        // Auto-decompose complex tasks
        if (options.autoDecompose && (task.complexity === 'complex' || task.complexity === 'epic')) {
            task.subtasks = this.decomposeTask(task);
        }
        this.tasks.set(taskId, task);
        return task;
    }
    /**
     * Get task by ID
     */
    static getTask(taskId) {
        return this.tasks.get(taskId);
    }
    /**
     * Update task status and context
     */
    static updateTask(taskId, updates) {
        const task = this.tasks.get(taskId);
        if (!task) {
            return null;
        }
        task.updatedAt = new Date();
        if (updates.status) {
            task.status = updates.status;
            if (updates.status === 'completed') {
                task.completedAt = new Date();
            }
        }
        if (updates.notes) {
            task.notes.push(`${new Date().toISOString()}: ${updates.notes}`);
        }
        if (updates.blockers) {
            task.blockers.push(...updates.blockers);
        }
        if (updates.context) {
            task.context = { ...task.context, ...updates.context };
        }
        this.tasks.set(taskId, task);
        return task;
    }
    /**
     * Create checkpoint for task state
     */
    static createCheckpoint(taskId, name, description) {
        const task = this.tasks.get(taskId);
        if (!task) {
            return null;
        }
        const checkpoint = {
            id: this.generateCheckpointId(),
            name,
            description,
            createdAt: new Date(),
            context: JSON.parse(JSON.stringify(task.context)), // Deep copy
            filesChanged: task.context.relatedFiles,
            progress: this.calculateProgress(task)
        };
        task.checkpoints.push(checkpoint);
        this.tasks.set(taskId, task);
        return checkpoint;
    }
    /**
     * Resume task from checkpoint
     */
    static resumeFromCheckpoint(taskId, checkpointId) {
        const task = this.tasks.get(taskId);
        if (!task) {
            return null;
        }
        const checkpoint = task.checkpoints.find(cp => cp.id === checkpointId);
        if (!checkpoint) {
            return null;
        }
        // Restore context from checkpoint
        task.context = checkpoint.context;
        task.status = 'in-progress';
        task.updatedAt = new Date();
        task.notes.push(`${new Date().toISOString()}: Resumed from checkpoint: ${checkpoint.name}`);
        this.tasks.set(taskId, task);
        this.currentTaskId = taskId;
        return task;
    }
    /**
     * Get task status summary
     */
    static getTaskStatus(taskId) {
        const task = this.tasks.get(taskId);
        if (!task) {
            return 'Task not found';
        }
        const progress = this.calculateProgress(task);
        const blockers = task.blockers.filter(b => !b.resolvedAt);
        const completedSubtasks = task.subtasks.filter(st => st.status === 'completed').length;
        return `
TASK STATUS: ${task.title}
Status: ${task.status.toUpperCase()}
Progress: ${progress}%
Priority: ${task.priority.toUpperCase()}
Complexity: ${task.complexity.toUpperCase()}
Subtasks: ${completedSubtasks}/${task.subtasks.length} completed
Active Blockers: ${blockers.length}
Checkpoints: ${task.checkpoints.length}
Last Updated: ${task.updatedAt.toLocaleString()}
${task.assignedPersona ? `Assigned Persona: ${task.assignedPersona}` : ''}

${blockers.length > 0 ? `\nACTIVE BLOCKERS:\n${blockers.map(b => `- ${b.description} (${b.severity})`).join('\n')}` : ''}

${task.notes.length > 0 ? `\nRECENT NOTES:\n${task.notes.slice(-3).join('\n')}` : ''}
        `.trim();
    }
    /**
     * List all tasks with filtering
     */
    static listTasks(filter) {
        let tasks = Array.from(this.tasks.values());
        if (filter) {
            if (filter.status) {
                tasks = tasks.filter(t => t.status === filter.status);
            }
            if (filter.priority) {
                tasks = tasks.filter(t => t.priority === filter.priority);
            }
            if (filter.persona) {
                tasks = tasks.filter(t => t.assignedPersona === filter.persona);
            }
        }
        return tasks.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
    }
    /**
     * Intelligent task decomposition
     */
    static decomposeTask(task) {
        // This would use AI to decompose complex tasks
        // For now, return basic decomposition based on common patterns
        const subtasks = [];
        if (task.title.toLowerCase().includes('auth')) {
            subtasks.push({ id: this.generateSubTaskId(), title: 'Design authentication flow', status: 'pending' }, { id: this.generateSubTaskId(), title: 'Implement user registration', status: 'pending' }, { id: this.generateSubTaskId(), title: 'Implement user login', status: 'pending' }, { id: this.generateSubTaskId(), title: 'Add password reset', status: 'pending' }, { id: this.generateSubTaskId(), title: 'Write authentication tests', status: 'pending' });
        }
        else if (task.title.toLowerCase().includes('api')) {
            subtasks.push({ id: this.generateSubTaskId(), title: 'Design API schema', status: 'pending' }, { id: this.generateSubTaskId(), title: 'Implement endpoints', status: 'pending' }, { id: this.generateSubTaskId(), title: 'Add validation', status: 'pending' }, { id: this.generateSubTaskId(), title: 'Write API tests', status: 'pending' }, { id: this.generateSubTaskId(), title: 'Add documentation', status: 'pending' });
        }
        else {
            // Generic decomposition
            subtasks.push({ id: this.generateSubTaskId(), title: 'Analysis and planning', status: 'pending' }, { id: this.generateSubTaskId(), title: 'Core implementation', status: 'pending' }, { id: this.generateSubTaskId(), title: 'Testing and validation', status: 'pending' }, { id: this.generateSubTaskId(), title: 'Documentation', status: 'pending' });
        }
        return subtasks;
    }
    /**
     * Calculate task progress
     */
    static calculateProgress(task) {
        if (task.status === 'completed')
            return 100;
        if (task.status === 'created')
            return 0;
        if (task.subtasks.length === 0) {
            return task.status === 'in-progress' ? 50 : 0;
        }
        const completedSubtasks = task.subtasks.filter(st => st.status === 'completed').length;
        return Math.round((completedSubtasks / task.subtasks.length) * 100);
    }
    /**
     * Generate unique task ID
     */
    static generateTaskId() {
        return `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
    /**
     * Generate unique subtask ID
     */
    static generateSubTaskId() {
        return `subtask-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
    /**
     * Generate unique checkpoint ID
     */
    static generateCheckpointId() {
        return `checkpoint-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
    /**
     * Get current active task
     */
    static getCurrentTask() {
        return this.currentTaskId ? this.tasks.get(this.currentTaskId) : undefined;
    }
    /**
     * Set current active task
     */
    static setCurrentTask(taskId) {
        if (this.tasks.has(taskId)) {
            this.currentTaskId = taskId;
            return true;
        }
        return false;
    }
}
exports.TaskManager = TaskManager;
//# sourceMappingURL=TaskManager.js.map