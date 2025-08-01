"use strict";
/**
 * UI V2 Styles - Main Entry Point
 * This module combines all style modules into a single CSS string
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.themeStyles = exports.animationStyles = exports.diffStyles = exports.statsStyles = exports.filePickerStyles = exports.toolStyles = exports.inputStyles = exports.modalStyles = exports.messageStyles = exports.buttonStyles = exports.typographyStyles = exports.layoutStyles = exports.baseStyles = void 0;
exports.getCombinedStyles = getCombinedStyles;
exports.getMinifiedStyles = getMinifiedStyles;
const index_1 = require("./base/index");
Object.defineProperty(exports, "baseStyles", { enumerable: true, get: function () { return index_1.baseStyles; } });
const layout_1 = require("./base/layout");
Object.defineProperty(exports, "layoutStyles", { enumerable: true, get: function () { return layout_1.layoutStyles; } });
const typography_1 = require("./base/typography");
Object.defineProperty(exports, "typographyStyles", { enumerable: true, get: function () { return typography_1.typographyStyles; } });
const buttons_1 = require("./components/buttons");
Object.defineProperty(exports, "buttonStyles", { enumerable: true, get: function () { return buttons_1.buttonStyles; } });
const messages_1 = require("./components/messages");
Object.defineProperty(exports, "messageStyles", { enumerable: true, get: function () { return messages_1.messageStyles; } });
const modals_1 = require("./components/modals");
Object.defineProperty(exports, "modalStyles", { enumerable: true, get: function () { return modals_1.modalStyles; } });
const inputs_1 = require("./components/inputs");
Object.defineProperty(exports, "inputStyles", { enumerable: true, get: function () { return inputs_1.inputStyles; } });
const tools_1 = require("./features/tools");
Object.defineProperty(exports, "toolStyles", { enumerable: true, get: function () { return tools_1.toolStyles; } });
const file_picker_1 = require("./features/file-picker");
Object.defineProperty(exports, "filePickerStyles", { enumerable: true, get: function () { return file_picker_1.filePickerStyles; } });
const statistics_1 = require("./features/statistics");
Object.defineProperty(exports, "statsStyles", { enumerable: true, get: function () { return statistics_1.statsStyles; } });
const diff_viewer_1 = require("./features/diff-viewer");
Object.defineProperty(exports, "diffStyles", { enumerable: true, get: function () { return diff_viewer_1.diffStyles; } });
const animations_1 = require("./base/animations");
Object.defineProperty(exports, "animationStyles", { enumerable: true, get: function () { return animations_1.animationStyles; } });
const index_2 = require("./themes/index");
Object.defineProperty(exports, "themeStyles", { enumerable: true, get: function () { return index_2.themeStyles; } });
/**
 * Combine all styles in the correct order
 * Order matters: base -> layout -> components -> features -> animations -> themes
 */
function getCombinedStyles() {
    return `
    /* Base Styles */
    ${index_1.baseStyles}
    ${typography_1.typographyStyles}
    ${layout_1.layoutStyles}
    
    /* Component Styles */
    ${buttons_1.buttonStyles}
    ${inputs_1.inputStyles}
    ${messages_1.messageStyles}
    ${modals_1.modalStyles}
    
    /* Feature Styles */
    ${tools_1.toolStyles}
    ${file_picker_1.filePickerStyles}
    ${statistics_1.statsStyles}
    ${diff_viewer_1.diffStyles}
    
    /* Animations & Transitions */
    ${animations_1.animationStyles}
    
    /* Theme Overrides */
    ${index_2.themeStyles}
  `;
}
/**
 * Get minified styles for production
 */
function getMinifiedStyles() {
    // Simple minification - remove comments and extra whitespace
    return getCombinedStyles()
        .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
        .replace(/\s+/g, ' ') // Collapse whitespace
        .replace(/\s*([{}:;,])\s*/g, '$1') // Remove spaces around CSS syntax
        .trim();
}
//# sourceMappingURL=index.js.map