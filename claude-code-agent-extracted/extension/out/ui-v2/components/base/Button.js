"use strict";
/**
 * Button Component
 * Reusable button component with multiple variants
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ButtonGroup = exports.IconButton = exports.Button = void 0;
const Component_1 = require("../Component");
class Button extends Component_1.Component {
    getDefaultProps() {
        return {
            variant: 'primary',
            size: 'medium',
            disabled: false,
            icon: undefined,
            children: 'Button'
        };
    }
    onMount() {
        // Add click event listener
        if (this.props.onClick && !this.props.disabled) {
            this.addEventListener('button', 'click', this.handleClick.bind(this));
        }
    }
    onUnmount() {
        // Remove click event listener
        if (this.props.onClick) {
            this.removeEventListener('button', 'click', this.handleClick.bind(this));
        }
    }
    handleClick(event) {
        event.preventDefault();
        event.stopPropagation();
        if (this.props.onClick && !this.props.disabled) {
            this.props.onClick();
        }
    }
    render() {
        const { variant, size, disabled, icon, children, className, id } = this.props;
        const classes = this.getClassNames('btn', variant && `btn-${variant}`, size && `btn-${size}`, disabled && 'disabled', className);
        const iconHtml = icon ? `<span class="btn-icon">${icon}</span>` : '';
        const content = typeof children === 'string' ? children : this.renderChildren();
        return `
      <button
        ${id ? `id="${id}"` : ''}
        class="${classes}"
        ${disabled ? 'disabled' : ''}
        type="button"
      >
        ${iconHtml}
        ${content}
      </button>
    `;
    }
}
exports.Button = Button;
/**
 * Icon Button Component
 * Button that only shows an icon
 */
class IconButton extends Button {
    getDefaultProps() {
        return {
            ...super.getDefaultProps(),
            variant: 'icon',
            size: 'small',
            children: ''
        };
    }
    render() {
        const { icon, disabled, className, id, title } = this.props;
        const classes = this.getClassNames('btn', 'btn-icon', 'icon-button', disabled && 'disabled', className);
        if (!icon) {
            console.warn('IconButton requires an icon prop');
        }
        return `
      <button
        ${id ? `id="${id}"` : ''}
        class="${classes}"
        ${disabled ? 'disabled' : ''}
        ${title ? `title="${this.escapeHtml(title)}"` : ''}
        type="button"
      >
        ${icon || '?'}
      </button>
    `;
    }
}
exports.IconButton = IconButton;
class ButtonGroup extends Component_1.Component {
    getDefaultProps() {
        return {
            buttons: [],
            orientation: 'horizontal'
        };
    }
    onMount() {
        // Mount button components
        this.props.buttons.forEach((buttonProps, index) => {
            const button = new Button(buttonProps);
            this.children.push(button);
            const container = this.element?.querySelector(`[data-button-index="${index}"]`);
            if (container) {
                button.mount(container);
            }
        });
    }
    render() {
        const { buttons, orientation, className, id } = this.props;
        const classes = this.getClassNames('btn-group', orientation === 'vertical' && 'btn-group-vertical', className);
        return `
      <div ${id ? `id="${id}"` : ''} class="${classes}">
        ${buttons.map((_, index) => `<div data-button-index="${index}"></div>`).join('')}
      </div>
    `;
    }
}
exports.ButtonGroup = ButtonGroup;
//# sourceMappingURL=Button.js.map