"use strict";
/**
 * Icon Component
 * Displays icons with consistent styling
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatusIcon = exports.ToolIcon = exports.Icon = void 0;
exports.getIcon = getIcon;
const Component_1 = require("../Component");
// Icon mapping - maps icon names to Unicode or emoji
const ICON_MAP = {
    // UI Icons
    'settings': '⚙️',
    'close': '✕',
    'check': '✓',
    'plus': '+',
    'minus': '-',
    'arrow-up': '↑',
    'arrow-down': '↓',
    'arrow-left': '←',
    'arrow-right': '→',
    'chevron-up': '⌃',
    'chevron-down': '⌄',
    'chevron-left': '‹',
    'chevron-right': '›',
    'menu': '☰',
    'dots': '⋯',
    'search': '🔍',
    'filter': '⊕',
    // File Icons
    'file': '📄',
    'folder': '📁',
    'folder-open': '📂',
    'image': '🖼️',
    'code': '💻',
    'document': '📃',
    // Action Icons
    'copy': '📋',
    'paste': '📌',
    'cut': '✂️',
    'save': '💾',
    'download': '⬇',
    'upload': '⬆',
    'refresh': '🔄',
    'sync': '🔁',
    'undo': '↶',
    'redo': '↷',
    'delete': '🗑️',
    'edit': '✏️',
    // Status Icons
    'info': 'ℹ️',
    'warning': '⚠️',
    'error': '❌',
    'success': '✅',
    'question': '❓',
    'help': '❔',
    'loading': '⏳',
    // Communication Icons
    'message': '💬',
    'chat': '💭',
    'send': '📤',
    'receive': '📥',
    'mail': '✉️',
    'notification': '🔔',
    // Tool Icons
    'tool': '🔧',
    'wrench': '🔧',
    'hammer': '🔨',
    'gear': '⚙️',
    'terminal': '⌨️',
    'command': '⌘',
    // AI/Claude Icons
    'claude': '🤖',
    'ai': '🤖',
    'brain': '🧠',
    'sparkles': '✨',
    'magic': '🪄',
    // Data Icons
    'database': '🗄️',
    'chart': '📊',
    'graph': '📈',
    'analytics': '📊',
    // User Icons
    'user': '👤',
    'users': '👥',
    'profile': '👤',
    'account': '👤',
    // Time Icons
    'clock': '🕐',
    'calendar': '📅',
    'history': '🕐',
    'time': '⏰',
    // Other Icons
    'book': '📚',
    'bookmark': '🔖',
    'star': '⭐',
    'heart': '❤️',
    'flag': '🚩',
    'pin': '📍',
    'link': '🔗',
    'lock': '🔒',
    'unlock': '🔓',
    'key': '🔑',
    'shield': '🛡️',
    'bug': '🐛',
    'rocket': '🚀',
    'fire': '🔥',
    'zap': '⚡',
    'sun': '☀️',
    'moon': '🌙',
    'cloud': '☁️',
    'camera': '📷'
};
class Icon extends Component_1.Component {
    getDefaultProps() {
        return {
            size: 'medium',
            spin: false
        };
    }
    render() {
        const { name, size, color, spin, title, className, id } = this.props;
        const icon = ICON_MAP[name] || name;
        const classes = this.getClassNames('icon', size && `icon-${size}`, spin && 'icon-spin', className);
        const style = color ? `color: ${color};` : '';
        return `
      <span
        ${id ? `id="${id}"` : ''}
        class="${classes}"
        ${title ? `title="${this.escapeHtml(title)}"` : ''}
        ${style ? `style="${style}"` : ''}
        aria-hidden="true"
      >
        ${icon}
      </span>
    `;
    }
}
exports.Icon = Icon;
/**
 * Icon helper function to get icon string
 */
function getIcon(name) {
    return ICON_MAP[name] || name;
}
class ToolIcon extends Icon {
    getDefaultProps() {
        return {
            ...super.getDefaultProps(),
            size: 'small'
        };
    }
    render() {
        const { toolName, className } = this.props;
        // Map tool names to appropriate icons
        const toolIconMap = {
            'bash': 'terminal',
            'read': 'file',
            'write': 'edit',
            'edit': 'edit',
            'grep': 'search',
            'find': 'search',
            'git': 'code',
            'npm': 'package',
            'node': 'code',
            'python': 'code',
            default: 'tool'
        };
        const iconName = toolIconMap[toolName.toLowerCase()] || toolIconMap.default;
        return super.render.call({
            ...this,
            props: {
                ...this.props,
                name: iconName,
                className: this.getClassNames('tool-icon', className)
            }
        });
    }
}
exports.ToolIcon = ToolIcon;
class StatusIcon extends Icon {
    getDefaultProps() {
        return {
            ...super.getDefaultProps(),
            status: 'info'
        };
    }
    render() {
        const { status, className } = this.props;
        const statusIconMap = {
            'success': 'success',
            'error': 'error',
            'warning': 'warning',
            'info': 'info',
            'loading': 'loading'
        };
        const statusColorMap = {
            'success': 'var(--vscode-testing-iconPassed)',
            'error': 'var(--vscode-testing-iconFailed)',
            'warning': 'var(--vscode-editorWarning-foreground)',
            'info': 'var(--vscode-editorInfo-foreground)',
            'loading': 'var(--vscode-foreground)'
        };
        return super.render.call({
            ...this,
            props: {
                ...this.props,
                name: statusIconMap[status],
                color: this.props.color || statusColorMap[status],
                spin: status === 'loading' || this.props.spin,
                className: this.getClassNames('status-icon', `status-${status}`, className)
            }
        });
    }
}
exports.StatusIcon = StatusIcon;
//# sourceMappingURL=Icon.js.map