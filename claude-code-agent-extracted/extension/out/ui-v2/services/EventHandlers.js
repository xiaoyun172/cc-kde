"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventHandlers = void 0;
class EventHandlers {
    stateManager;
    vscode;
    constructor(stateManager, vscode) {
        this.stateManager = stateManager;
        this.vscode = vscode;
    }
    registerEventListeners() {
        window.addEventListener('message', this.handleVsCodeMessage.bind(this));
    }
    handleVsCodeMessage(event) {
        const message = event.data;
        switch (message.type) {
            case 'sessionInfo':
            case 'sessionResumed':
                this.stateManager.setState({ messages: message.messages, ...message.state });
                break;
            case 'output':
                const lastMessage = this.stateManager.getState().messages.slice(-1)[0];
                if (lastMessage && lastMessage.role === 'assistant' && lastMessage.isStreaming) {
                    lastMessage.content += message.content;
                    this.stateManager.setState({ messages: [...this.stateManager.getState().messages] });
                }
                else {
                    this.stateManager.addMessage({ role: 'assistant', content: message.content, isStreaming: true, id: `msg-${Date.now()}` });
                }
                break;
            case 'setProcessing':
                this.stateManager.setState({ processing: message.processing });
                if (!message.processing) {
                    const lastMessage = this.stateManager.getState().messages.slice(-1)[0];
                    if (lastMessage && lastMessage.isStreaming) {
                        lastMessage.isStreaming = false;
                        this.stateManager.setState({ messages: [...this.stateManager.getState().messages] });
                    }
                }
                break;
            case 'error':
                this.stateManager.addMessage({ role: 'system', content: message.message, error: true, id: `msg-${Date.now()}` });
                break;
            case 'settingsData':
                this.stateManager.setState({ settings: message.settings });
                break;
            // Add other message handlers as needed
            default:
                // console.warn('Unknown message type:', message.type);
                break;
        }
    }
    sendMessage(text) {
        const message = {
            role: 'user',
            content: text,
            id: `msg-${Date.now()}`
        };
        this.stateManager.addMessage(message);
        this.vscode.postMessage({
            type: 'sendMessage',
            text: text,
        });
        this.stateManager.setState({ processing: true });
    }
    updateSettings(settings) {
        this.stateManager.setState({ settings });
        this.vscode.postMessage({
            type: 'updateSettings',
            settings,
        });
    }
    openModal(modalType) {
        this.stateManager.setState({ currentModal: modalType });
    }
    closeModal() {
        this.stateManager.setState({ currentModal: null });
    }
    // Other public methods to be called by components
    newSession() {
        this.vscode.postMessage({ type: 'newSession' });
        this.stateManager.reset();
    }
    stopRequest() {
        this.vscode.postMessage({ type: 'stopRequest' });
        this.stateManager.setState({ processing: false });
    }
}
exports.EventHandlers = EventHandlers;
//# sourceMappingURL=EventHandlers.js.map