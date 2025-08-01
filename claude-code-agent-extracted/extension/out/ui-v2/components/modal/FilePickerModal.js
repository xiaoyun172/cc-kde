"use strict";
/**
 * FilePickerModal Component
 * A modal dialog for browsing and selecting files from the workspace.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilePickerModal = void 0;
const Modal_1 = require("./Modal");
const Icon_1 = require("../base/Icon");
class FilePickerModal extends Modal_1.Modal {
    constructor(props) {
        super({
            ...props,
            title: 'Select a File',
            size: 'large',
            footer: `
        <div class="modal-footer-buttons">
          <button class="btn btn-secondary" onclick="this.closest('.modal').dispatchEvent(new Event('close'))">Cancel</button>
          <button class="btn btn-primary" id="file-select-btn" disabled onclick="this.dispatchEvent(new Event('select-file'))">Select</button>
        </div>
      `
        });
        this.state = this.getInitialState();
    }
    getInitialState() {
        return {
            ...super.getInitialState(),
            currentPath: this.props.initialPath || '.',
            files: [],
            isLoading: true,
            error: null,
            selectedFile: null,
        };
    }
    onMount() {
        super.onMount();
        this.fetchDirectoryListing();
        this.setupFilePickerEventListeners();
    }
    setupFilePickerEventListeners() {
        if (!this.element)
            return;
        this.element.addEventListener('click', (e) => {
            const target = e.target;
            const fileItem = target.closest('[data-path]');
            if (fileItem) {
                this.handleItemClick(fileItem.dataset.path, fileItem.dataset.type);
            }
        });
    }
    async fetchDirectoryListing() {
        this.setState({ isLoading: true, error: null });
        try {
            // @ts-ignore - vscode is available in the webview context
            const vscode = window.vscode || { postMessage: () => Promise.resolve([]) };
            const files = await vscode.postMessage({
                command: 'listDirectory',
                path: this.state.currentPath,
            });
            this.setState({
                files: files.sort((a, b) => {
                    if (a.type === b.type)
                        return a.name.localeCompare(b.name);
                    return a.type === 'directory' ? -1 : 1;
                }),
                isLoading: false,
            });
        }
        catch (err) {
            this.setState({
                error: `Failed to load directory: ${err.message}`,
                isLoading: false,
            });
        }
    }
    handleItemClick(path, type) {
        if (type === 'directory') {
            this.setState({ currentPath: path });
            this.fetchDirectoryListing();
        }
        else {
            this.setState({ selectedFile: path });
            // Update footer buttons
            const selectBtn = this.element?.querySelector('#file-select-btn');
            if (selectBtn) {
                selectBtn.disabled = false;
            }
        }
    }
    handleGoUp() {
        const parts = this.state.currentPath.split('/').filter(p => p);
        parts.pop();
        const parentPath = parts.length > 0 ? parts.join('/') : '.';
        this.setState({ currentPath: parentPath });
        this.fetchDirectoryListing();
    }
    handleSelectFile() {
        if (this.state.selectedFile && this.props.onFileSelect) {
            this.props.onFileSelect(this.state.selectedFile);
        }
    }
    renderContent() {
        const { isLoading, error, files, currentPath, selectedFile } = this.state;
        if (isLoading) {
            return `<div class="loading-spinner">Loading files...</div>`;
        }
        if (error) {
            return `<div class="error-message">${this.escapeHtml(error)}</div>`;
        }
        const fileItems = files.map(file => {
            const isSelected = selectedFile === `${currentPath}/${file.name}`;
            return `
        <li
          class="file-item ${isSelected ? 'selected' : ''}"
          data-path="${currentPath}/${file.name}"
          data-type="${file.type}"
          tabindex="0"
        >
          ${new Icon_1.Icon({ name: file.type === 'directory' ? 'folder' : 'file' }).render()}
          <span class="file-name">${this.escapeHtml(file.name)}</span>
        </li>
      `;
        }).join('');
        return `
      <div class="file-picker">
        <div class="file-picker-header">
          <button class="icon-button" id="go-up-btn" title="Go up a directory">
            ${new Icon_1.Icon({ name: 'arrow-up' }).render()}
          </button>
          <span class="current-path">${this.escapeHtml(currentPath)}</span>
        </div>
        <ul class="file-list">
          ${fileItems}
        </ul>
      </div>
    `;
    }
    render() {
        // Override the base modal render to inject our content
        this.props.content = this.renderContent();
        return super.render();
    }
}
exports.FilePickerModal = FilePickerModal;
//# sourceMappingURL=FilePickerModal.js.map