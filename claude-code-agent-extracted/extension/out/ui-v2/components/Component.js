"use strict";
/**
 * Base Component Class
 * Abstract base class for all UI components
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Component = void 0;
class Component {
    props;
    state;
    element = null;
    children = [];
    parent = null;
    mounted = false;
    // Static counter for unique IDs
    static idCounter = 0;
    componentId;
    constructor(props) {
        this.props = { ...this.getDefaultProps(), ...props };
        this.state = this.getInitialState();
        this.componentId = `component-${Component.idCounter++}`;
        // Handle children if provided
        if (props.children) {
            if (Array.isArray(props.children)) {
                this.children = props.children;
                // Set parent reference
                this.children.forEach(child => {
                    child.parent = this;
                });
            }
        }
    }
    /**
     * Get default props for the component
     */
    getDefaultProps() {
        return {};
    }
    /**
     * Get initial state for the component
     */
    getInitialState() {
        return {};
    }
    /**
     * Called after the component is mounted to the DOM
     */
    onMount() {
        // Override in subclasses
    }
    /**
     * Called before the component is unmounted from the DOM
     */
    onUnmount() {
        // Override in subclasses
    }
    /**
     * Mount the component to a container element
     */
    mount(container) {
        const containerEl = typeof container === 'string'
            ? document.getElementById(container)
            : container;
        if (!containerEl) {
            throw new Error(`Container element not found: ${container}`);
        }
        // Render and insert HTML
        containerEl.innerHTML = this.render();
        // Store reference to root element
        this.element = containerEl.firstElementChild;
        // Mount children
        this.mountChildren();
        // Call lifecycle method
        this.mounted = true;
        this.onMount();
    }
    /**
     * Mount child components
     */
    mountChildren() {
        this.children.forEach((child, index) => {
            const childContainer = this.element?.querySelector(`[data-component-slot="${index}"]`);
            if (childContainer) {
                child.mount(childContainer);
            }
        });
    }
    /**
     * Unmount the component
     */
    unmount() {
        if (!this.mounted)
            return;
        // Call lifecycle method
        this.onUnmount();
        // Unmount children
        this.children.forEach(child => child.unmount());
        // Remove from DOM
        if (this.element) {
            this.element.remove();
            this.element = null;
        }
        this.mounted = false;
    }
    /**
     * Update component state
     */
    setState(newState) {
        const prevState = { ...this.state };
        this.state = { ...this.state, ...newState };
        if (this.mounted) {
            this.onStateChange(prevState, this.state);
            this.update();
        }
    }
    /**
     * Called when state changes
     */
    onStateChange(prevState, newState) {
        // Override in subclasses
    }
    /**
     * Update component props
     */
    setProps(newProps) {
        const prevProps = { ...this.props };
        this.props = { ...this.props, ...newProps };
        if (this.mounted) {
            this.onPropsChange(prevProps, this.props);
            this.update();
        }
    }
    /**
     * Called when props change
     */
    onPropsChange(prevProps, newProps) {
        // Override in subclasses
    }
    /**
     * Update the component's DOM
     */
    update() {
        if (!this.element || !this.mounted)
            return;
        const parent = this.element.parentElement;
        if (!parent)
            return;
        // Re-render
        const newHtml = this.render();
        const temp = document.createElement('div');
        temp.innerHTML = newHtml;
        const newElement = temp.firstElementChild;
        // Replace in DOM
        parent.replaceChild(newElement, this.element);
        this.element = newElement;
        // Re-mount children
        this.mountChildren();
    }
    /**
     * Find a child component by ID
     */
    findChild(id) {
        for (const child of this.children) {
            if (child.props.id === id) {
                return child;
            }
            const found = child.findChild(id);
            if (found)
                return found;
        }
        return null;
    }
    /**
     * Add event listener helper
     */
    addEventListener(selector, event, handler) {
        if (!this.element)
            return;
        const elements = this.element.querySelectorAll(selector);
        elements.forEach(el => {
            el.addEventListener(event, handler);
        });
    }
    /**
     * Remove event listener helper
     */
    removeEventListener(selector, event, handler) {
        if (!this.element)
            return;
        const elements = this.element.querySelectorAll(selector);
        elements.forEach(el => {
            el.removeEventListener(event, handler);
        });
    }
    /**
     * Emit a custom event
     */
    emit(eventName, detail) {
        if (!this.element)
            return;
        const event = new CustomEvent(eventName, {
            detail,
            bubbles: true,
            composed: true
        });
        this.element.dispatchEvent(event);
    }
    /**
     * Helper to escape HTML
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    /**
     * Helper to generate unique IDs
     */
    generateId(prefix = 'el') {
        return `${prefix}-${this.componentId}-${Math.random().toString(36).substr(2, 9)}`;
    }
    /**
     * Render children to HTML
     */
    renderChildren() {
        if (typeof this.props.children === 'string') {
            return this.props.children;
        }
        return this.children
            .map((child, index) => `<div data-component-slot="${index}">${child.render()}</div>`)
            .join('');
    }
    /**
     * Get class names string
     */
    getClassNames(...classes) {
        return classes.filter(Boolean).join(' ');
    }
    /**
     * Get the VS Code API
     */
    get vscode() {
        // @ts-ignore
        return window.vscode || {
            postMessage: (msg) => console.log('VS Code API:', msg),
            getState: () => ({}),
            setState: (state) => console.log('Set state:', state)
        };
    }
}
exports.Component = Component;
//# sourceMappingURL=Component.js.map