"use strict";
/**
 * UI Loader
 * Loads the UI v2 interface
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadUIHtml = loadUIHtml;
const index_1 = __importDefault(require("./ui-v2/index"));
// Load UI (always v2 now)
async function loadUIHtml(configManager) {
    console.log('[UI Loader] Loading UI v2');
    if (typeof index_1.default !== 'string') {
        console.error('[UI Loader] UI v2 is not a string:', index_1.default);
        throw new Error(`UI v2 module did not export a string, got ${typeof index_1.default}`);
    }
    return index_1.default;
}
//# sourceMappingURL=ui-loader.js.map