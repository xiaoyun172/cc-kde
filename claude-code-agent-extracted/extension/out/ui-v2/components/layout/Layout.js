"use strict";
/**
 * Layout Component
 * Main application layout structure
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.SplitLayout = exports.Layout = void 0;
const Component_1 = require("../Component");
class Layout extends Component_1.Component {
    getDefaultProps() {
        return {
            sidebarPosition: 'left',
            sidebarWidth: '300px',
            showSidebar: false
        };
    }
    onMount() {
        // Mount child components
        this.mountSection('header');
        this.mountSection('sidebar');
        this.mountSection('content');
        this.mountSection('footer');
    }
    mountSection(section) {
        const component = this.props[section];
        if (component && typeof component !== 'string') {
            const container = this.element?.querySelector(`[data-layout-${section}]`);
            if (container) {
                component.mount(container);
            }
        }
    }
    render() {
        const { header, sidebar, content, footer, sidebarPosition, sidebarWidth, showSidebar, className, id } = this.props;
        const classes = this.getClassNames('app-layout', showSidebar && 'has-sidebar', sidebarPosition && `sidebar-${sidebarPosition}`, className);
        const sidebarStyle = showSidebar ? `width: ${sidebarWidth};` : '';
        return `
      <div ${id ? `id="${id}"` : ''} class="${classes}">
        ${header ? `
          <div class="layout-header" data-layout-header>
            ${typeof header === 'string' ? header : ''}
          </div>
        ` : ''}
        
        <div class="layout-body">
          ${showSidebar && sidebar ? `
            <aside class="layout-sidebar" style="${sidebarStyle}" data-layout-sidebar>
              ${typeof sidebar === 'string' ? sidebar : ''}
            </aside>
          ` : ''}
          
          <main class="layout-content" data-layout-content>
            ${typeof content === 'string' ? content : ''}
          </main>
        </div>
        
        ${footer ? `
          <div class="layout-footer" data-layout-footer>
            ${typeof footer === 'string' ? footer : ''}
          </div>
        ` : ''}
      </div>
    `;
    }
}
exports.Layout = Layout;
class SplitLayout extends Component_1.Component {
    getDefaultProps() {
        return {
            panels: [],
            orientation: 'horizontal',
            resizable: true
        };
    }
    onMount() {
        // Mount panel components
        this.props.panels.forEach((panel, index) => {
            if (panel.content && typeof panel.content !== 'string') {
                const container = this.element?.querySelector(`[data-panel-${index}]`);
                if (container) {
                    panel.content.mount(container);
                }
            }
        });
        // Initialize resize functionality if enabled
        if (this.props.resizable) {
            this.initializeResize();
        }
    }
    initializeResize() {
        // Simple resize implementation
        const splitters = this.element?.querySelectorAll('.panel-splitter');
        splitters?.forEach((splitter, index) => {
            let isResizing = false;
            let startPos = 0;
            let startSize = 0;
            const handleMouseDown = (e) => {
                isResizing = true;
                startPos = this.props.orientation === 'horizontal' ? e.clientX : e.clientY;
                const panel = this.element?.querySelector(`[data-panel-${index}]`);
                if (panel) {
                    startSize = this.props.orientation === 'horizontal' ? panel.offsetWidth : panel.offsetHeight;
                }
                e.preventDefault();
            };
            const handleMouseMove = (e) => {
                if (!isResizing)
                    return;
                const currentPos = this.props.orientation === 'horizontal' ? e.clientX : e.clientY;
                const diff = currentPos - startPos;
                const panel = this.element?.querySelector(`[data-panel-${index}]`);
                if (panel) {
                    const newSize = startSize + diff;
                    if (this.props.orientation === 'horizontal') {
                        panel.style.width = `${newSize}px`;
                    }
                    else {
                        panel.style.height = `${newSize}px`;
                    }
                }
            };
            const handleMouseUp = () => {
                isResizing = false;
            };
            splitter.addEventListener('mousedown', handleMouseDown);
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        });
    }
    render() {
        const { panels, orientation, resizable, className, id } = this.props;
        const classes = this.getClassNames('split-layout', `split-${orientation}`, resizable && 'resizable', className);
        return `
      <div ${id ? `id="${id}"` : ''} class="${classes}">
        ${panels.map((panel, index) => {
            const style = panel.defaultSize ?
                (orientation === 'horizontal' ? `width: ${panel.defaultSize};` : `height: ${panel.defaultSize};`) :
                '';
            return `
            ${index > 0 && resizable ? '<div class="panel-splitter"></div>' : ''}
            <div class="panel" data-panel-${index} style="${style}">
              ${typeof panel.content === 'string' ? panel.content : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
    }
}
exports.SplitLayout = SplitLayout;
//# sourceMappingURL=Layout.js.map