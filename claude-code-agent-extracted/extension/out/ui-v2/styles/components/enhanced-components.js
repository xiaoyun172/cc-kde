"use strict";
/**
 * Enhanced Components - 增强版组件样式
 * 牛马制作 - 在原有组件基础上增强视觉效果，保持所有现有功能
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.enhancedComponentStyles = void 0;

exports.enhancedComponentStyles = `
/* ===================================
 * Enhanced Components - 牛马美化版
 * 只增强不简化，保持所有原有功能
 * =================================== */

/* 🔮 增强版按钮组件 - 保持原有功能 */
.btn {
  /* 保持原有基础属性 */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-lg);
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  line-height: 1;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  white-space: nowrap;
  user-select: none;
  text-decoration: none;
  
  /* 增强视觉效果 */
  background: linear-gradient(135deg, var(--vscode-button-background) 0%, rgba(0, 153, 204, 0.1) 100%);
  border: 1px solid rgba(0, 153, 204, 0.3);
  color: var(--vscode-button-foreground);
  box-shadow: 
    0 2px 4px rgba(0, 153, 204, 0.1),
    0 1px 2px rgba(0, 0, 0, 0.05);
  transition: all 0.3s var(--animation-smooth);
  backdrop-filter: blur(10px);
}

.btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(0, 153, 204, 0.1) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: -1;
}

.btn:hover:not(:disabled) {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 
    0 8px 25px rgba(0, 153, 204, 0.2),
    0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: rgba(0, 153, 204, 0.5);
}

.btn:hover:not(:disabled)::before {
  opacity: 1;
}

.btn:active:not(:disabled) {
  transform: translateY(-1px) scale(1.01);
  box-shadow: 
    0 4px 15px rgba(0, 153, 204, 0.15),
    0 2px 8px rgba(0, 0, 0, 0.08);
}

/* Primary按钮增强 */
.btn.primary {
  background: var(--enhanced-gradient-primary, linear-gradient(135deg, #00D4FF 0%, #0099CC 50%, #6366F1 100%));
  border: none;
  color: white;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  box-shadow: 
    0 4px 15px rgba(0, 153, 204, 0.3),
    0 2px 8px rgba(0, 0, 0, 0.1);
}

.btn.primary::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  transition: left 0.5s ease;
}

.btn.primary:hover:not(:disabled)::after {
  left: 100%;
}

.btn.primary:hover:not(:disabled) {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 
    0 12px 35px rgba(0, 153, 204, 0.4),
    0 6px 20px rgba(0, 0, 0, 0.15),
    var(--neon-glow-primary, 0 0 20px rgba(0, 212, 255, 0.4));
  animation: primaryButtonGlow 2s ease-in-out infinite;
}

@keyframes primaryButtonGlow {
  0%, 100% { 
    box-shadow: 
      0 12px 35px rgba(0, 153, 204, 0.4),
      0 6px 20px rgba(0, 0, 0, 0.15),
      0 0 20px rgba(0, 212, 255, 0.4); 
  }
  50% { 
    box-shadow: 
      0 12px 35px rgba(0, 153, 204, 0.6),
      0 6px 20px rgba(0, 0, 0, 0.15),
      0 0 30px rgba(0, 212, 255, 0.6); 
  }
}

/* 🎨 增强版输入组件 - 保持原有功能 */
.input-field,
input[type="text"],
input[type="email"],
input[type="password"],
textarea,
select {
  /* 保持原有功能属性 */
  width: 100%;
  padding: var(--space-md);
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-family: inherit;
  line-height: 1.5;
  
  /* 增强视觉效果 */
  background: 
    linear-gradient(135deg, var(--vscode-input-background) 0%, rgba(0, 153, 204, 0.02) 100%);
  border: 2px solid rgba(0, 153, 204, 0.2);
  color: var(--vscode-input-foreground);
  box-shadow: 
    inset 0 2px 4px rgba(0, 0, 0, 0.05),
    0 1px 3px rgba(0, 153, 204, 0.1);
  backdrop-filter: blur(10px);
  transition: all 0.3s var(--animation-smooth);
  position: relative;
}

.input-field:focus,
input:focus,
textarea:focus,
select:focus {
  outline: none;
  border-color: rgba(0, 212, 255, 0.6);
  background: 
    linear-gradient(135deg, var(--vscode-input-background) 0%, rgba(0, 212, 255, 0.05) 100%);
  box-shadow: 
    inset 0 2px 4px rgba(0, 0, 0, 0.05),
    0 0 0 4px rgba(0, 212, 255, 0.15),
    0 4px 15px rgba(0, 153, 204, 0.2),
    var(--neon-glow-primary, 0 0 20px rgba(0, 212, 255, 0.3));
  transform: scale(1.02);
}

.input-field::placeholder,
input::placeholder,
textarea::placeholder {
  color: var(--vscode-input-placeholderForeground);
  opacity: 0.7;
  transition: opacity 0.3s ease;
}

.input-field:focus::placeholder,
input:focus::placeholder,
textarea:focus::placeholder {
  opacity: 0.5;
}

/* 🌈 增强版消息组件 - 保持原有功能 */
.message {
  /* 保持原有布局和功能 */
  margin: var(--space-md) 0;
  padding: var(--space-lg);
  border-radius: var(--radius-lg);
  position: relative;
  
  /* 增强视觉效果 */
  background: var(--glass-bg-primary, rgba(255, 255, 255, 0.05));
  backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.1));
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.12),
    0 4px 16px rgba(0, 0, 0, 0.08);
  transition: all 0.3s var(--animation-smooth);
  overflow: hidden;
}

.message::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--enhanced-gradient-primary, linear-gradient(90deg, #00D4FF, #0099CC, #6366F1));
  opacity: 0.6;
}

.message:hover {
  transform: translateY(-2px);
  box-shadow: 
    0 12px 48px rgba(0, 0, 0, 0.15),
    0 6px 24px rgba(0, 0, 0, 0.1),
    0 2px 8px rgba(0, 153, 204, 0.1);
}

/* Assistant消息增强 */
.message.assistant,
.message.claude {
  background: 
    linear-gradient(135deg, 
      var(--glass-bg-primary, rgba(255, 255, 255, 0.05)) 0%, 
      rgba(0, 153, 204, 0.03) 100%);
  border-left: 4px solid var(--claude-agent-primary, #0099CC);
}

.message.assistant::before,
.message.claude::before {
  background: var(--enhanced-gradient-primary, linear-gradient(90deg, #00D4FF, #0099CC, #6366F1));
}

/* User消息增强 */
.message.user {
  background: 
    linear-gradient(135deg, 
      var(--glass-bg-primary, rgba(255, 255, 255, 0.05)) 0%, 
      rgba(0, 212, 255, 0.02) 100%);
  border-right: 4px solid var(--claude-agent-primary-light, #00D4FF);
  margin-left: auto;
  margin-right: 0;
  max-width: 85%;
}

.message.user::before {
  background: linear-gradient(90deg, #00D4FF, #45B7D1);
}

/* Error消息增强 */
.message.error {
  background: 
    linear-gradient(135deg, 
      var(--glass-bg-primary, rgba(255, 255, 255, 0.05)) 0%, 
      rgba(239, 68, 68, 0.03) 100%);
  border-left: 4px solid #EF4444;
}

.message.error::before {
  background: linear-gradient(90deg, #EF4444, #DC2626);
}

/* 🎪 增强版模态框组件 - 保持原有功能 */
.modal {
  /* 保持原有功能属性 */
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: var(--z-modal, 1000);
  max-width: 90vw;
  max-height: 90vh;
  overflow: auto;
  
  /* 增强视觉效果 */
  background: var(--glass-bg-primary, rgba(255, 255, 255, 0.05));
  backdrop-filter: blur(40px);
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.1));
  border-radius: 20px;
  box-shadow: 
    0 25px 80px rgba(0, 0, 0, 0.25),
    0 12px 40px rgba(0, 0, 0, 0.15),
    0 6px 20px rgba(0, 153, 204, 0.1);
  animation: modalAppear 0.3s var(--animation-bounce, cubic-bezier(0.68, -0.55, 0.265, 1.55));
}

.modal::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--enhanced-gradient-accent, linear-gradient(45deg, #FF6B7A, #C678DD, #9B59B6, #3498DB, #1ABC9C));
  border-radius: 20px 20px 0 0;
}

@keyframes modalAppear {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.8);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
  z-index: var(--z-modal-overlay, 999);
  animation: overlayFadeIn 0.3s ease;
}

@keyframes overlayFadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

/* 🌟 增强版状态指示器 - 保持原有功能 */
.tool-status-indicator {
  /* 保持原有功能 */
  width: 8px;
  height: 8px;
  border-radius: 50%;
  
  /* 增强视觉效果 */
  position: relative;
  transition: all 0.3s ease;
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.2);
}

.tool-status.running .tool-status-indicator {
  background: var(--enhanced-gradient-primary, linear-gradient(45deg, #00D4FF, #0099CC));
  animation: statusRunning 1.5s ease-in-out infinite;
  box-shadow: 
    0 0 0 2px rgba(255, 255, 255, 0.2),
    var(--neon-glow-primary, 0 0 15px rgba(0, 212, 255, 0.4));
}

@keyframes statusRunning {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.3);
    opacity: 0.7;
  }
}

.tool-status.success .tool-status-indicator {
  background: linear-gradient(45deg, #22C55E, #16A34A);
  box-shadow: 
    0 0 0 2px rgba(255, 255, 255, 0.2),
    0 0 15px rgba(34, 197, 94, 0.4);
}

.tool-status.error .tool-status-indicator {
  background: linear-gradient(45deg, #EF4444, #DC2626);
  box-shadow: 
    0 0 0 2px rgba(255, 255, 255, 0.2),
    0 0 15px rgba(239, 68, 68, 0.4);
}

/* 🎯 增强版加载动画 - 保持原有功能 */
.loading-spinner {
  /* 保持原有功能 */
  width: 20px;
  height: 20px;
  border-radius: 50%;
  
  /* 增强视觉效果 */
  background: conic-gradient(
    from 0deg,
    transparent 0deg,
    var(--claude-agent-primary, #0099CC) 90deg,
    var(--claude-agent-primary-light, #00D4FF) 180deg,
    var(--claude-agent-accent, #FFD700) 270deg,
    transparent 360deg
  );
  animation: spinnerRotate 1s linear infinite;
  position: relative;
}

.loading-spinner::before {
  content: '';
  position: absolute;
  inset: 2px;
  background: var(--vscode-editor-background);
  border-radius: 50%;
}

@keyframes spinnerRotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 📱 响应式增强 - 保持原有功能 */
@media (max-width: 768px) {
  .btn {
    padding: var(--space-sm) var(--space-md);
    font-size: var(--font-size-sm);
  }
  
  .message {
    margin: var(--space-sm) 0;
    padding: var(--space-md);
    border-radius: var(--radius-md);
  }
  
  .modal {
    border-radius: 16px;
    max-width: 95vw;
    max-height: 95vh;
  }
}

/* ♿ 无障碍增强 - 保持原有accessibility支持 */
@media (prefers-reduced-motion: reduce) {
  .btn,
  .input-field,
  .message,
  .modal,
  .tool-status-indicator,
  .loading-spinner {
    animation: none;
    transition: none;
  }
  
  .btn:hover:not(:disabled),
  .message:hover {
    transform: none;
  }
}

/* 🌙 高对比度适配 - 保持原有主题支持 */
.vscode-high-contrast .btn {
  border: 2px solid var(--vscode-contrastBorder);
  background: var(--vscode-button-background);
  backdrop-filter: none;
}

.vscode-high-contrast .input-field,
.vscode-high-contrast input,
.vscode-high-contrast textarea,
.vscode-high-contrast select {
  border: 2px solid var(--vscode-contrastBorder);
  background: var(--vscode-input-background);
  backdrop-filter: none;
}

.vscode-high-contrast .message {
  border: 2px solid var(--vscode-contrastBorder);
  background: var(--vscode-editor-background);
  backdrop-filter: none;
}

.vscode-high-contrast .modal {
  border: 3px solid var(--vscode-contrastBorder);
  background: var(--vscode-editor-background);
  backdrop-filter: none;
}
`;

//# sourceMappingURL=enhanced-components.js.map