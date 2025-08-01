"use strict";
/**
 * Input Component
 * Reusable input component with various types
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Textarea = exports.Input = void 0;
const Component_1 = require("../Component");
class Input extends Component_1.Component {
    getDefaultProps() {
        return {
            type: 'text',
            value: '',
            disabled: false,
            readonly: false,
            required: false,
            size: 'medium',
            error: false,
            success: false
        };
    }
    getInitialState() {
        return {
            value: this.props.value || '',
            focused: false
        };
    }
    onMount() {
        const input = this.element?.querySelector('input');
        if (input) {
            input.addEventListener('input', this.handleInput.bind(this));
            input.addEventListener('focus', this.handleFocus.bind(this));
            input.addEventListener('blur', this.handleBlur.bind(this));
            input.addEventListener('keydown', this.handleKeyDown.bind(this));
        }
    }
    onUnmount() {
        const input = this.element?.querySelector('input');
        if (input) {
            input.removeEventListener('input', this.handleInput.bind(this));
            input.removeEventListener('focus', this.handleFocus.bind(this));
            input.removeEventListener('blur', this.handleBlur.bind(this));
            input.removeEventListener('keydown', this.handleKeyDown.bind(this));
        }
    }
    handleInput(event) {
        const target = event.target;
        const value = target.value;
        this.setState({ value });
        if (this.props.onChange) {
            this.props.onChange(value);
        }
    }
    handleFocus() {
        this.setState({ focused: true });
        if (this.props.onFocus) {
            this.props.onFocus();
        }
    }
    handleBlur() {
        this.setState({ focused: false });
        if (this.props.onBlur) {
            this.props.onBlur();
        }
    }
    handleKeyDown(event) {
        if (this.props.onKeyDown) {
            this.props.onKeyDown(event);
        }
        if (event.key === 'Enter' && this.props.onEnter) {
            event.preventDefault();
            this.props.onEnter();
        }
    }
    render() {
        const { type, placeholder, disabled, readonly, required, name, autocomplete, maxLength, minLength, pattern, size, error, success, className, id } = this.props;
        const { value, focused } = this.state;
        const classes = this.getClassNames('input', 'input-field', size && `input-${size}`, error && 'input-error', success && 'input-success', focused && 'focused', disabled && 'disabled', className);
        return `
      <input
        ${id ? `id="${id}"` : ''}
        type="${type}"
        class="${classes}"
        value="${this.escapeHtml(value)}"
        ${placeholder ? `placeholder="${this.escapeHtml(placeholder)}"` : ''}
        ${disabled ? 'disabled' : ''}
        ${readonly ? 'readonly' : ''}
        ${required ? 'required' : ''}
        ${name ? `name="${name}"` : ''}
        ${autocomplete ? `autocomplete="${autocomplete}"` : ''}
        ${maxLength ? `maxlength="${maxLength}"` : ''}
        ${minLength ? `minlength="${minLength}"` : ''}
        ${pattern ? `pattern="${pattern}"` : ''}
      />
    `;
    }
}
exports.Input = Input;
class Textarea extends Component_1.Component {
    getDefaultProps() {
        return {
            value: '',
            disabled: false,
            readonly: false,
            required: false,
            size: 'medium',
            rows: 4,
            resize: 'vertical',
            autoResize: false,
            error: false,
            success: false
        };
    }
    getInitialState() {
        return {
            value: this.props.value || '',
            focused: false
        };
    }
    onMount() {
        const textarea = this.element?.querySelector('textarea');
        if (textarea) {
            textarea.addEventListener('input', this.handleInput.bind(this));
            textarea.addEventListener('focus', this.handleFocus.bind(this));
            textarea.addEventListener('blur', this.handleBlur.bind(this));
            textarea.addEventListener('keydown', this.handleKeyDown.bind(this));
            if (this.props.autoResize) {
                this.adjustHeight();
            }
        }
    }
    handleInput(event) {
        const target = event.target;
        const value = target.value;
        this.setState({ value });
        if (this.props.onChange) {
            this.props.onChange(value);
        }
        if (this.props.autoResize) {
            this.adjustHeight();
        }
    }
    adjustHeight() {
        const textarea = this.element?.querySelector('textarea');
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
        }
    }
    handleFocus() {
        this.setState({ focused: true });
        if (this.props.onFocus) {
            this.props.onFocus();
        }
    }
    handleBlur() {
        this.setState({ focused: false });
        if (this.props.onBlur) {
            this.props.onBlur();
        }
    }
    handleKeyDown(event) {
        if (this.props.onKeyDown) {
            this.props.onKeyDown(event);
        }
        if (event.key === 'Enter' && !event.shiftKey && this.props.onEnter) {
            event.preventDefault();
            this.props.onEnter();
        }
    }
    render() {
        const { placeholder, disabled, readonly, required, name, maxLength, minLength, rows, cols, resize, autoResize, size, error, success, className, id } = this.props;
        const { value, focused } = this.state;
        const classes = this.getClassNames('input', 'textarea', size && `input-${size}`, error && 'input-error', success && 'input-success', focused && 'focused', disabled && 'disabled', autoResize && 'textarea-auto', className);
        const style = resize !== 'vertical' ? `resize: ${resize};` : '';
        return `
      <textarea
        ${id ? `id="${id}"` : ''}
        class="${classes}"
        ${placeholder ? `placeholder="${this.escapeHtml(placeholder)}"` : ''}
        ${disabled ? 'disabled' : ''}
        ${readonly ? 'readonly' : ''}
        ${required ? 'required' : ''}
        ${name ? `name="${name}"` : ''}
        ${maxLength ? `maxlength="${maxLength}"` : ''}
        ${minLength ? `minlength="${minLength}"` : ''}
        ${rows ? `rows="${rows}"` : ''}
        ${cols ? `cols="${cols}"` : ''}
        ${style ? `style="${style}"` : ''}
      >${this.escapeHtml(value)}</textarea>
    `;
    }
}
exports.Textarea = Textarea;
//# sourceMappingURL=Input.js.map