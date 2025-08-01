"use strict";
/**
 * SettingsModal Component
 * A modal for displaying and editing extension settings.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsModal = void 0;
const Modal_1 = require("./Modal");
class SettingsModal extends Modal_1.Modal {
    constructor(props) {
        super({
            ...props,
            title: 'Settings',
            size: 'large',
        });
        this.state = this.getInitialState();
    }
    onMount() {
        super.onMount();
        this.addEventListeners();
    }
    addEventListeners() {
        this.element?.addEventListener('change', (e) => {
            const target = e.target;
            if (target.name) {
                const value = target.type === 'checkbox' ? target.checked : target.value;
                this.handleSettingChange(target.name, value);
            }
        });
        this.element?.querySelector('#settings-save-btn')?.addEventListener('click', () => {
            this.props.onSettingsChange(this.state.currentSettings);
            this.props.onClose();
        });
    }
    getInitialState() {
        return {
            ...super.getInitialState(),
            currentSettings: { ...this.props.settings }
        };
    }
    handleSettingChange(name, value) {
        this.setState({
            currentSettings: {
                ...this.state.currentSettings,
                [name]: value
            }
        });
    }
    renderContent() {
        const { currentSettings } = this.state;
        // NOTE: This is a simplified example. In a real app, these would
        // likely be more robust components (Select, Toggle, etc.)
        return `
      <div class="settings-modal-content">
        <div class="settings-group">
          <h4 class="settings-group-title">Model</h4>
          <div class="settings-row">
            <label for="model-select">Claude Model</label>
            <select id="model-select" name="selectedModel">
              <option value="opus" ${currentSettings.selectedModel === 'opus' ? 'selected' : ''}>Opus</option>
              <option value="sonnet" ${currentSettings.selectedModel === 'sonnet' ? 'selected' : ''}>Sonnet</option>
              <option value="haiku" ${currentSettings.selectedModel === 'haiku' ? 'selected' : ''}>Haiku</option>
            </select>
          </div>
        </div>

        <div class="settings-group">
          <h4 class="settings-group-title">Features</h4>
          <div class="settings-row">
            <label for="plan-mode-toggle">Enable Plan Mode</label>
            <input type="checkbox" id="plan-mode-toggle" name="planModeEnabled" ${currentSettings.planModeEnabled ? 'checked' : ''}>
          </div>
          <div class="settings-row">
            <label for="thinking-mode-toggle">Enable Thinking Animation</label>
            <input type="checkbox" id="thinking-mode-toggle" name="thinkingModeEnabled" ${currentSettings.thinkingModeEnabled ? 'checked' : ''}>
          </div>
        </div>
        
        <div class="settings-footer">
            <button id="settings-save-btn" class="btn btn-primary">Save and Close</button>
        </div>
      </div>
    `;
    }
    render() {
        this.props.content = this.renderContent();
        return super.render();
    }
}
exports.SettingsModal = SettingsModal;
//# sourceMappingURL=SettingsModal.js.map