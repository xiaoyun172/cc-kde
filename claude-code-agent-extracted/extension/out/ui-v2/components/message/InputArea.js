"use strict";
/**
 * InputArea Component
 * The area at the bottom of the chat view for user input.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.InputArea = void 0;
const Component_1 = require("../Component");
const Input_1 = require("../base/Input");
const Button_1 = require("../base/Button");
class InputArea extends Component_1.Component {
    inputComponent = null;
    sendButton = null;
    getInitialState() {
        return {
            inputValue: '',
        };
    }
    onMount() {
        this.inputComponent = new Input_1.Textarea({
            placeholder: 'Type a message...',
            value: this.state.inputValue,
            onChange: (value) => this.setState({ inputValue: value }),
            onKeyDown: (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.handleSend();
                }
            }
        });
        this.sendButton = new Button_1.Button({
            label: 'Send',
            icon: 'send',
            onClick: () => this.handleSend(),
            disabled: this.props.isProcessing || this.state.inputValue.trim() === '',
        });
        const inputContainer = this.element?.querySelector('.input-container');
        const buttonContainer = this.element?.querySelector('.button-container');
        if (inputContainer)
            this.inputComponent.mount(inputContainer);
        if (buttonContainer)
            this.sendButton.mount(buttonContainer);
    }
    onStateChange(prevState, newState) {
        if (prevState.inputValue !== newState.inputValue) {
            this.sendButton?.setProps({ disabled: this.props.isProcessing || newState.inputValue.trim() === '' });
        }
    }
    onPropsChange(prevProps, newProps) {
        if (prevProps.isProcessing !== newProps.isProcessing) {
            this.inputComponent?.setProps({ disabled: newProps.isProcessing });
            this.sendButton?.setProps({ disabled: newProps.isProcessing || this.state.inputValue.trim() === '' });
        }
    }
    handleSend() {
        if (this.props.isProcessing || this.state.inputValue.trim() === '')
            return;
        this.props.onSendMessage(this.state.inputValue);
        this.setState({ inputValue: '' });
        this.inputComponent?.setProps({ value: '' });
    }
    render() {
        return `
      <div class="input-area">
        <div class="input-container"></div>
        <div class="button-container"></div>
      </div>
    `;
    }
}
exports.InputArea = InputArea;
//# sourceMappingURL=InputArea.js.map