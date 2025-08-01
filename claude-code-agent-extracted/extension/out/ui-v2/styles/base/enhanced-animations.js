"use strict";
/**
 * Enhanced Animations - 增强版动画系统
 * 牛马制作 - 在原有动画基础上增强微交互效果，保持所有现有功能
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.enhancedAnimationStyles = void 0;

exports.enhancedAnimationStyles = `
/* ===================================
 * Enhanced Animations - 牛马美化版
 * 只增强不简化，保持所有原有功能
 * =================================== */

/* 🌊 增强版动画变量 */
:root {
  /* 保持原有动画变量 */
  --transition-fast: 0.15s;
  --transition-normal: 0.25s;
  --transition-slow: 0.4s;
  
  /* 新增：增强版动画曲线 */
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --ease-elastic: cubic-bezier(0.175, 0.885, 0.32, 1.275);
  --ease-back: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-anticipate: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  
  /* 增强版持续时间 */
  --duration-micro: 0.1s;
  --duration-short: 0.2s;
  --duration-medium: 0.3s;
  --duration-long: 0.5s;
  --duration-extra: 0.8s;
}

/* 🚀 页面进入动画 - 保持原有页面加载功能 */
.app-container {
  animation: pageEnter 0.8s var(--ease-smooth) forwards;
}

@keyframes pageEnter {
  0% {
    opacity: 0;
    transform: translateY(20px) scale(0.98);
    filter: blur(4px);
  }
  50% {
    opacity: 0.7;
    transform: translateY(10px) scale(0.99);
    filter: blur(2px);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
}

/* 🎨 头部动画增强 - 保持原有头部功能 */
.header {
  animation: headerSlideIn 0.6s var(--ease-back) forwards;
}

@keyframes headerSlideIn {
  0% {
    opacity: 0;
    transform: translateY(-50px);
    backdrop-filter: blur(0);
  }
  60% {
    opacity: 0.8;
    transform: translateY(5px);
    backdrop-filter: blur(15px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
    backdrop-filter: blur(20px);
  }
}

/* 🌈 消息动画增强 - 保持原有消息功能 */
.message {
  animation: messageAppear 0.5s var(--ease-anticipate) forwards;
  opacity: 0;
  transform: translateX(-20px) scale(0.95);
}

.message.user {
  animation: messageAppearRight 0.5s var(--ease-anticipate) forwards;
  transform: translateX(20px) scale(0.95);
}

@keyframes messageAppear {
  0% {
    opacity: 0;
    transform: translateX(-30px) scale(0.9) rotateY(-10deg);
    filter: blur(2px);
  }
  70% {
    opacity: 0.8;
    transform: translateX(5px) scale(1.02) rotateY(2deg);
    filter: blur(1px);
  }
  100% {
    opacity: 1;
    transform: translateX(0) scale(1) rotateY(0deg);
    filter: blur(0);
  }
}

@keyframes messageAppearRight {
  0% {
    opacity: 0;
    transform: translateX(30px) scale(0.9) rotateY(10deg);
    filter: blur(2px);
  }
  70% {
    opacity: 0.8;
    transform: translateX(-5px) scale(1.02) rotateY(-2deg);
    filter: blur(1px);
  }
  100% {
    opacity: 1;
    transform: translateX(0) scale(1) rotateY(0deg);
    filter: blur(0);
  }
}

/* 🔮 按钮微交互增强 - 保持原有按钮功能 */
.btn {
  /* 保持原有属性 */
  transition: all var(--duration-medium) var(--ease-smooth);
  transform-origin: center;
}

.btn:hover:not(:disabled) {
  /* 保持原有hover效果，增加动画 */
  animation: buttonHover 0.3s var(--ease-elastic) forwards;
}

.btn:active:not(:disabled) {
  animation: buttonPress 0.1s var(--ease-smooth) forwards;
}

@keyframes buttonHover {
  0% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-4px) scale(1.05);
  }
  100% {
    transform: translateY(-2px) scale(1.02);
  }
}

@keyframes buttonPress {
  0% {
    transform: translateY(-2px) scale(1.02);
  }
  100% {
    transform: translateY(0) scale(1);
  }
}

/* Primary按钮特殊动画 */
.btn.primary {
  position: relative;
  overflow: hidden;
}

.btn.primary:hover:not(:disabled) {
  animation: primaryButtonSparkle 2s var(--ease-smooth) infinite;
}

@keyframes primaryButtonSparkle {
  0%, 100% {
    box-shadow: 
      0 4px 15px rgba(0, 153, 204, 0.3),
      0 0 20px rgba(0, 212, 255, 0.4);
  }
  25% {
    box-shadow: 
      0 6px 20px rgba(0, 153, 204, 0.4),
      0 0 30px rgba(0, 212, 255, 0.6),
      0 0 40px rgba(139, 92, 246, 0.3);
  }
  50% {
    box-shadow: 
      0 8px 25px rgba(0, 153, 204, 0.5),
      0 0 35px rgba(0, 212, 255, 0.7),
      0 0 50px rgba(139, 92, 246, 0.4);
  }
  75% {
    box-shadow: 
      0 6px 20px rgba(0, 153, 204, 0.4),
      0 0 30px rgba(0, 212, 255, 0.6),
      0 0 40px rgba(255, 215, 0, 0.3);
  }
}

/* 🎯 输入框动画增强 - 保持原有输入功能 */
.input-field,
input[type="text"],
input[type="email"],
input[type="password"],
textarea,
select {
  transition: all var(--duration-medium) var(--ease-smooth);
  position: relative;
}

.input-field:focus,
input:focus,
textarea:focus,
select:focus {
  animation: inputFocus 0.4s var(--ease-elastic) forwards;
}

@keyframes inputFocus {
  0% {
    transform: scale(1);
    box-shadow: 
      inset 0 2px 4px rgba(0, 0, 0, 0.05),
      0 1px 3px rgba(0, 153, 204, 0.1);
  }
  50% {
    transform: scale(1.03);
    box-shadow: 
      inset 0 2px 4px rgba(0, 0, 0, 0.05),
      0 0 0 4px rgba(0, 212, 255, 0.2),
      0 8px 25px rgba(0, 153, 204, 0.3);
  }
  100% {
    transform: scale(1.02);
    box-shadow: 
      inset 0 2px 4px rgba(0, 0, 0, 0.05),
      0 0 0 4px rgba(0, 212, 255, 0.15),
      0 4px 15px rgba(0, 153, 204, 0.2),
      var(--neon-glow-primary, 0 0 20px rgba(0, 212, 255, 0.3));
  }
}

/* 输入框打字指示器 */
.input-field.typing::after,
input.typing::after,
textarea.typing::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  height: 2px;
  background: var(--enhanced-gradient-primary, linear-gradient(90deg, #00D4FF, #0099CC, #6366F1));
  animation: typingIndicator 1.5s ease-in-out infinite;
}

@keyframes typingIndicator {
  0% { width: 0%; opacity: 0; }
  50% { width: 100%; opacity: 1; }
  100% { width: 100%; opacity: 0; }
}

/* 🎪 模态框动画增强 - 保持原有模态框功能 */
.modal {
  animation: modalEnter 0.4s var(--ease-back) forwards;
}

.modal.closing {
  animation: modalExit 0.3s var(--ease-smooth) forwards;
}

@keyframes modalEnter {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.7) rotateX(-10deg);
    filter: blur(4px);
  }
  60% {
    opacity: 0.9;
    transform: translate(-50%, -50%) scale(1.05) rotateX(2deg);
    filter: blur(1px);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1) rotateX(0deg);
    filter: blur(0);
  }
}

@keyframes modalExit {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1) rotateX(0deg);
    filter: blur(0);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.8) rotateX(-10deg);
    filter: blur(2px);
  }
}

.modal-overlay {
  animation: overlayEnter 0.3s ease forwards;
}

.modal-overlay.closing {
  animation: overlayExit 0.3s ease forwards;
}

@keyframes overlayEnter {
  0% { opacity: 0; backdrop-filter: blur(0); }
  100% { opacity: 1; backdrop-filter: blur(4px); }
}

@keyframes overlayExit {
  0% { opacity: 1; backdrop-filter: blur(4px); }
  100% { opacity: 0; backdrop-filter: blur(0); }
}

/* 🌟 状态指示器动画增强 - 保持原有状态功能 */
.tool-status-indicator {
  transition: all var(--duration-medium) var(--ease-smooth);
}

.tool-status.running .tool-status-indicator {
  animation: statusPulse 1.5s var(--ease-smooth) infinite,
             statusRotate 3s linear infinite;
}

@keyframes statusPulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
    filter: brightness(1);
  }
  50% {
    transform: scale(1.4);
    opacity: 0.7;
    filter: brightness(1.3);
  }
}

@keyframes statusRotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.tool-status.success .tool-status-indicator {
  animation: statusSuccess 0.6s var(--ease-bounce) forwards;
}

@keyframes statusSuccess {
  0% {
    transform: scale(1);
    opacity: 0.5;
  }
  50% {
    transform: scale(1.6);
    opacity: 1;
  }
  100% {
    transform: scale(1.2);
    opacity: 1;
  }
}

.tool-status.error .tool-status-indicator {
  animation: statusError 0.5s var(--ease-elastic) forwards;
}

@keyframes statusError {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-3px); }
  75% { transform: translateX(3px); }
}

/* 🎨 加载动画增强 - 保持原有加载功能 */
.loading-spinner {
  animation: spinnerEnhanced 1.2s linear infinite,
             spinnerPulse 2s var(--ease-smooth) infinite;
}

@keyframes spinnerEnhanced {
  0% { 
    transform: rotate(0deg) scale(1); 
    filter: hue-rotate(0deg);
  }
  25% { 
    transform: rotate(90deg) scale(1.1); 
    filter: hue-rotate(90deg);
  }
  50% { 
    transform: rotate(180deg) scale(1); 
    filter: hue-rotate(180deg);
  }
  75% { 
    transform: rotate(270deg) scale(1.1); 
    filter: hue-rotate(270deg);
  }
  100% { 
    transform: rotate(360deg) scale(1); 
    filter: hue-rotate(360deg);
  }
}

@keyframes spinnerPulse {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(0, 153, 204, 0.7);
  }
  50% {
    box-shadow: 0 0 0 8px rgba(0, 153, 204, 0);
  }
}

/* 🌊 滚动动画增强 - 保持原有滚动功能 */
.messages-container {
  scroll-behavior: smooth;
}

.message {
  scroll-margin-top: 20px;
}

/* 滚动到视图动画 */
.message.scroll-to {
  animation: scrollHighlight 2s var(--ease-smooth) forwards;
}

@keyframes scrollHighlight {
  0% {
    box-shadow: 
      0 8px 32px rgba(0, 0, 0, 0.12),
      0 4px 16px rgba(0, 0, 0, 0.08);
  }
  25% {
    box-shadow: 
      0 12px 48px rgba(0, 153, 204, 0.3),
      0 6px 24px rgba(0, 153, 204, 0.2),
      0 0 0 4px rgba(0, 212, 255, 0.2);
  }
  100% {
    box-shadow: 
      0 8px 32px rgba(0, 0, 0, 0.12),
      0 4px 16px rgba(0, 0, 0, 0.08);
  }
}

/* 🎯 悬停效果增强 - 保持原有交互功能 */
.btn:hover:not(:disabled),
.message:hover,
.input-field:hover,
input:hover,
textarea:hover,
select:hover {
  cursor: pointer;
}

/* 鼠标跟随效果 */
.btn:hover:not(:disabled)::after {
  content: '';
  position: absolute;
  width: 100px;
  height: 100px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  animation: mouseFollow 0.3s ease-out;
  z-index: -1;
}

@keyframes mouseFollow {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.8;
  }
  100% {
    transform: scale(1);
    opacity: 0.3;
  }
}

/* 📱 响应式动画优化 - 保持原有响应式功能 */
@media (max-width: 768px) {
  /* 减少移动设备上的动画复杂度 */
  .btn:hover:not(:disabled),
  .message:hover {
    animation-duration: 0.2s;
  }
  
  .modal {
    animation-duration: 0.3s;
  }
  
  .loading-spinner {
    animation-duration: 1s;
  }
}

/* ♿ 无障碍动画控制 - 保持原有accessibility支持 */
@media (prefers-reduced-motion: reduce) {
  /* 禁用所有装饰性动画，保持功能性过渡 */
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  
  /* 保持基本的功能反馈 */
  .btn:hover:not(:disabled) {
    transform: none;
    transition: background-color 0.1s ease;
  }
  
  .input-field:focus,
  input:focus,
  textarea:focus,
  select:focus {
    transform: none;
    transition: border-color 0.1s ease;
  }
}

/* 🎨 高性能动画优化 */
.btn,
.message,
.input-field,
input,
textarea,
select,
.modal,
.tool-status-indicator,
.loading-spinner {
  /* 启用硬件加速 */
  will-change: transform, opacity;
  transform: translateZ(0);
  backface-visibility: hidden;
}

/* 🌙 主题特定动画调整 - 保持原有主题系统 */
.vscode-high-contrast * {
  /* 高对比度模式简化动画 */
  animation-duration: 0.2s !important;
  transition-duration: 0.2s !important;
}

.vscode-light .loading-spinner {
  filter: brightness(0.8);
}

.vscode-dark .loading-spinner {
  filter: brightness(1.2);
}
`;

//# sourceMappingURL=enhanced-animations.js.map