"use strict";
/**
 * State Management Service
 * Centralized state management for the UI, integrated with VS Code's state persistence.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.StateManager = void 0;
/**
 * StateManager - Manages application state and notifies listeners
 */
class StateManager {
    state;
    listeners = new Set();
    vscode;
    constructor(vscode, initialState) {
        this.vscode = vscode;
        const persistedState = this.vscode.getState() || {};
        // Initialize with default state, then persisted state, then initial state
        this.state = {
            // Default initial state
            isProcessRunning: false,
            currentModal: null,
            messages: [],
            // ... other defaults
            ...persistedState,
            ...initialState
        };
    }
    /**
     * Get current state
     */
    getState() {
        return { ...this.state };
    }
    /**
     * Get specific state value
     */
    getValue(key) {
        return this.state[key];
    }
    /**
     * Update state with partial updates and persist it
     */
    setState(updates) {
        const oldState = this.state;
        this.state = this.deepMerge(this.state, updates);
        if (this.hasChanged(oldState, this.state)) {
            this.vscode.setState(this.state);
            this.notifyListeners();
        }
    }
    /**
     * Subscribe to state changes
     */
    subscribe(listener) {
        this.listeners.add(listener);
        listener(this.getState()); // Immediately notify with current state
        return () => {
            this.listeners.delete(listener);
        };
    }
    /**
     * Reset state to defaults
     */
    reset(preservePreferences = true) {
        const preferences = preservePreferences ? {
            selectedModel: this.state.selectedModel,
            planModeEnabled: this.state.planModeEnabled,
            thinkingModeEnabled: this.state.thinkingModeEnabled,
        } : {};
        const newState = {
            // Reset to defaults
            ...this.getDefaultState(),
            ...preferences
        };
        this.setState(newState);
    }
    getDefaultState() {
        return {
            isProcessRunning: false,
            currentModal: null,
            messages: [],
            totalCost: 0,
            totalInputTokens: 0,
            totalOutputTokens: 0,
            requestCount: 0,
        };
    }
    /**
     * Add a message to the state
     */
    addMessage(message) {
        const newMessages = [...this.state.messages, message];
        this.setState({
            messages: newMessages
        });
    }
    /**
     * Update stats
     */
    updateStats(stats) {
        this.setState(stats);
    }
    /**
     * Toggle modal
     */
    toggleModal(modalType) {
        const newModal = this.state.currentModal === modalType ? null : modalType;
        this.setState({
            currentModal: newModal
        });
    }
    /**
     * Private: Notify all listeners
     */
    notifyListeners() {
        const currentState = this.getState();
        this.listeners.forEach(listener => {
            try {
                listener(currentState);
            }
            catch (error) {
                console.error('Error in state listener:', error);
            }
        });
    }
    /**
     * Private: Deep merge objects
     */
    deepMerge(target, source) {
        const output = { ...target };
        if (this.isObject(target) && this.isObject(source)) {
            Object.keys(source).forEach(key => {
                if (this.isObject(source[key])) {
                    if (!(key in target)) {
                        output[key] = source[key];
                    }
                    else {
                        output[key] = this.deepMerge(target[key], source[key]);
                    }
                }
                else {
                    output[key] = source[key];
                }
            });
        }
        return output;
    }
    /**
     * Private: Check if value is an object
     */
    isObject(item) {
        return item && typeof item === 'object' && !Array.isArray(item);
    }
    /**
     * Private: Check if state has changed
     */
    hasChanged(oldState, newState) {
        return JSON.stringify(oldState) !== JSON.stringify(newState);
    }
}
exports.StateManager = StateManager;
//# sourceMappingURL=StateManager.js.map