"use strict";
/**
 * Modal Manager Service
 * Manages modal state and lifecycle
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.createModalManager = exports.modalManager = exports.ModalManager = void 0;
class ModalManager {
    activeModals = new Map();
    modalStack = [];
    /**
     * Open a modal
     */
    open(type, modal) {
        // If modal already exists and is open, bring to front
        if (this.activeModals.has(type)) {
            const existingModal = this.activeModals.get(type);
            if (existingModal.getState().isOpen) {
                this.bringToFront(type);
                return;
            }
        }
        // Add to active modals if provided
        if (modal) {
            this.activeModals.set(type, modal);
        }
        // Add to stack if not already there
        if (!this.modalStack.includes(type)) {
            this.modalStack.push(type);
        }
        // Open the modal
        const modalInstance = this.activeModals.get(type);
        if (modalInstance) {
            modalInstance.open();
        }
    }
    /**
     * Close a modal
     */
    close(type) {
        if (!type) {
            // Close topmost modal
            const topModal = this.modalStack[this.modalStack.length - 1];
            if (topModal) {
                this.close(topModal);
            }
            return;
        }
        const modal = this.activeModals.get(type);
        if (modal) {
            modal.close();
            // Remove from stack
            this.modalStack = this.modalStack.filter(t => t !== type);
        }
    }
    /**
     * Close all modals
     */
    closeAll() {
        // Close in reverse order
        [...this.modalStack].reverse().forEach(type => {
            this.close(type);
        });
    }
    /**
     * Check if a modal is open
     */
    isOpen(type) {
        const modal = this.activeModals.get(type);
        return modal ? modal.getState().isOpen : false;
    }
    /**
     * Toggle a modal
     */
    toggle(type, modal) {
        if (this.isOpen(type)) {
            this.close(type);
        }
        else {
            this.open(type, modal);
        }
    }
    /**
     * Register a modal instance
     */
    register(type, modal) {
        this.activeModals.set(type, modal);
    }
    /**
     * Unregister a modal instance
     */
    unregister(type) {
        this.activeModals.delete(type);
        this.modalStack = this.modalStack.filter(t => t !== type);
    }
    /**
     * Get the current modal stack
     */
    getStack() {
        return [...this.modalStack];
    }
    /**
     * Get active modal of a type
     */
    getModal(type) {
        return this.activeModals.get(type);
    }
    /**
     * Bring a modal to front
     */
    bringToFront(type) {
        // Remove from current position
        this.modalStack = this.modalStack.filter(t => t !== type);
        // Add to end (top)
        this.modalStack.push(type);
        // Update z-index if needed
        const modal = this.activeModals.get(type);
        if (modal) {
            const element = modal.getElement();
            if (element) {
                // Set z-index based on position in stack
                const zIndex = 1000 + this.modalStack.indexOf(type) * 10;
                element.style.zIndex = zIndex.toString();
            }
        }
    }
    /**
     * Handle escape key for topmost modal
     */
    handleEscape() {
        if (this.modalStack.length > 0) {
            const topModal = this.modalStack[this.modalStack.length - 1];
            const modal = this.activeModals.get(topModal);
            if (modal && modal.getProps().closeOnEsc !== false) {
                this.close(topModal);
                return true;
            }
        }
        return false;
    }
}
exports.ModalManager = ModalManager;
// Create singleton instance
exports.modalManager = new ModalManager();
// Factory function
const createModalManager = () => new ModalManager();
exports.createModalManager = createModalManager;
//# sourceMappingURL=ModalManager.js.map