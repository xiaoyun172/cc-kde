"use strict";
/**
 * Enhanced Theme System - 终极美化版本
 * 牛马制作 - 在原有主题基础上增强视觉效果，保持所有现有功能
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.enhancedThemeStyles = void 0;

exports.enhancedThemeStyles = `
/* ===================================
 * Claude Code Agent No.1 - 终极美化主题
 * 牛马制作 - 只增强不简化
 * =================================== */

/* 🌈 增强版品牌色彩系统 */
:root {
  /* 保持原有品牌色彩不变 */
  --claude-agent-primary: #0099CC;
  --claude-agent-primary-light: #00D4FF;
  --claude-agent-primary-dark: #0066AA;
  --claude-agent-accent: #FFD700;
  --claude-agent-accent-light: #FFF700;
  --claude-agent-accent-dark: #FFA500;

  /* 🚀 新增：现代渐变系统 */
  --enhanced-gradient-primary: linear-gradient(135deg, 
    #00D4FF 0%, 
    #0099CC 25%, 
    #6366F1 50%, 
    #8B5CF6 75%, 
    #A855F7 100%
  );
  
  --enhanced-gradient-secondary: linear-gradient(135deg,
    #FFD700 0%,
    #FFA500 25%,
    #FF6B6B 50%,
    #4ECDC4 75%,
    #45B7D1 100%
  );

  --enhanced-gradient-accent: linear-gradient(45deg,
    #FF6B7A 0%,
    #C678DD 25%,
    #9B59B6 50%,
    #3498DB 75%,
    #1ABC9C 100%
  );

  /* 🌟 霓虹发光效果 */
  --neon-glow-primary: 0 0 20px rgba(0, 212, 255, 0.4),
                       0 0 40px rgba(0, 212, 255, 0.2),
                       0 0 60px rgba(0, 212, 255, 0.1);
                       
  --neon-glow-accent: 0 0 20px rgba(255, 215, 0, 0.4),
                      0 0 40px rgba(255, 215, 0, 0.2),
                      0 0 60px rgba(255, 215, 0, 0.1);

  /* 🔮 玻璃拟态增强 */
  --glass-bg-primary: rgba(255, 255, 255, 0.05);
  --glass-bg-secondary: rgba(255, 255, 255, 0.03);
  --glass-border: rgba(255, 255, 255, 0.1);
  --glass-blur: blur(20px);
  --glass-blur-strong: blur(40px);

  /* 🎨 动态阴影系统 */
  --shadow-elevated: 0 8px 32px rgba(0, 0, 0, 0.12),
                     0 4px 16px rgba(0, 0, 0, 0.08),
                     0 2px 8px rgba(0, 0, 0, 0.04);
                     
  --shadow-floating: 0 12px 48px rgba(0, 0, 0, 0.15),
                     0 6px 24px rgba(0, 0, 0, 0.1),
                     0 3px 12px rgba(0, 0, 0, 0.05);

  /* 🌊 动画变量 */
  --animation-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  --animation-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --animation-elastic: cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

/* 🚀 增强版应用容器 - 保持原有功能，增加视觉效果 */
.app-container {
  /* 保持原有属性 */
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
  position: relative;
  
  /* 增强背景效果 */
  background: 
    linear-gradient(135deg, var(--vscode-editor-background) 0%, rgba(0, 153, 204, 0.03) 100%),
    var(--enhanced-gradient-primary);
  background-blend-mode: overlay;
}

/* 🌌 增强版背景装饰 - 叠加在原有基础上 */
.app-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background:
    radial-gradient(circle at 20% 20%, rgba(0, 212, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(255, 215, 0, 0.08) 0%, transparent 50%),
    radial-gradient(circle at 50% 10%, rgba(139, 92, 246, 0.06) 0%, transparent 60%),
    radial-gradient(circle at 10% 80%, rgba(34, 197, 94, 0.04) 0%, transparent 50%);
  animation: backgroundFloat 20s ease-in-out infinite;
  pointer-events: none;
  z-index: 0;
}

@keyframes backgroundFloat {
  0%, 100% { transform: translateY(0) scale(1); opacity: 1; }
  25% { transform: translateY(-10px) scale(1.02); opacity: 0.9; }
  50% { transform: translateY(-20px) scale(1.05); opacity: 0.8; }
  75% { transform: translateY(-10px) scale(1.02); opacity: 0.9; }
}

/* 确保原有内容层级正确 */
.app-container > * {
  position: relative;
  z-index: 1;
}

/* 🎨 增强版头部区域 - 保持原有功能 */
.header {
  /* 保持原有布局属性 */
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md) var(--space-lg);
  flex-shrink: 0;
  min-height: 52px;
  z-index: var(--z-sticky);
  
  /* 增强视觉效果 */
  background: 
    linear-gradient(90deg, var(--vscode-titleBar-activeBackground) 0%, rgba(0, 153, 204, 0.05) 100%),
    var(--glass-bg-primary);
  backdrop-filter: var(--glass-blur);
  border-bottom: 2px solid var(--glass-border);
  box-shadow: var(--shadow-elevated);
  position: relative;
  overflow: hidden;
}

/* 🌊 头部动态装饰 */
.header::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: var(--enhanced-gradient-primary);
  opacity: 0.1;
  animation: headerShimmer 3s ease-in-out infinite;
  z-index: -1;
}

@keyframes headerShimmer {
  0% { left: -100%; opacity: 0; }
  50% { left: 0%; opacity: 0.1; }
  100% { left: 100%; opacity: 0; }
}

/* 🔮 增强版按钮系统 - 保持原有功能 */
.btn.primary {
  /* 保持原有功能属性 */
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
  background: var(--enhanced-gradient-primary);
  border: none;
  color: white;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  box-shadow: var(--shadow-elevated);
  transition: all var(--transition-fast);
}

.btn.primary::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.3) 50%, transparent 70%);
  transform: translateX(-100%);
  transition: transform 0.6s ease;
}

.btn.primary:hover::before {
  transform: translateX(100%);
}

.btn.primary:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 
    var(--shadow-floating),
    var(--neon-glow-primary);
  animation: buttonPulse 2s ease-in-out infinite;
}

@keyframes buttonPulse {
  0%, 100% {
    box-shadow: 
      var(--shadow-floating),
      var(--neon-glow-primary);
  }
  50% {
    box-shadow: 
      var(--shadow-floating),
      0 0 30px rgba(0, 212, 255, 0.6),
      0 0 60px rgba(0, 212, 255, 0.3);
  }
}

/* 🎯 消息容器增强 - 保持原有功能 */
.messages-container {
  /* 保持原有属性 */
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  
  /* 增强视觉效果 */
  background: var(--glass-bg-secondary);
  backdrop-filter: var(--glass-blur);
  border-radius: 12px;
  margin: 8px;
  box-shadow: var(--shadow-elevated);
}

/* 🌈 消息气泡增强 - 保持原有功能 */
.message.assistant,
.message.claude {
  /* 增强视觉效果，保持原有布局 */
  background: 
    linear-gradient(135deg, var(--glass-bg-primary) 0%, var(--glass-bg-secondary) 100%);
  backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  box-shadow: var(--shadow-elevated);
  position: relative;
  overflow: hidden;
}

.message.assistant::before,
.message.claude::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--enhanced-gradient-primary);
  opacity: 0.6;
}

.message.user {
  background: 
    linear-gradient(135deg, var(--glass-bg-primary) 0%, rgba(0, 212, 255, 0.05) 100%);
  backdrop-filter: var(--glass-blur);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 16px;
  box-shadow: var(--shadow-elevated);
}

/* 🔥 输入区域增强 - 保持原有功能 */
.input-container {
  /* 保持原有布局属性 */
  position: relative;
  
  /* 增强视觉效果 */
  background: var(--glass-bg-primary);
  backdrop-filter: var(--glass-blur-strong);
  border-top: 1px solid var(--glass-border);
  box-shadow: var(--shadow-floating);
}

.input-field {
  /* 增强输入框样式，保持功能 */
  background: var(--glass-bg-secondary);
  backdrop-filter: var(--glass-blur);
  border: 2px solid var(--glass-border);
  border-radius: 12px;
  transition: all 0.3s var(--animation-smooth);
}

.input-field:focus {
  border-color: rgba(0, 212, 255, 0.5);
  box-shadow: 
    var(--shadow-elevated),
    0 0 0 4px rgba(0, 212, 255, 0.1),
    var(--neon-glow-primary);
}

/* 🎪 模态框增强 - 保持原有功能 */
.modal {
  background: var(--glass-bg-primary);
  backdrop-filter: var(--glass-blur-strong);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  box-shadow: var(--shadow-floating);
  position: relative;
  overflow: hidden;
}

.modal::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--enhanced-gradient-accent);
}

/* 🌟 状态指示器增强 - 保持原有功能 */
.tool-status.running .tool-status-indicator {
  background: var(--enhanced-gradient-primary);
  border-radius: 50%;
  box-shadow: var(--neon-glow-primary);
  animation: statusPulse 1.5s ease-in-out infinite;
}

@keyframes statusPulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.2); opacity: 0.8; }
}

/* 🎭 主题适配 - 保持原有主题系统 */
.vscode-high-contrast .btn.primary {
  background: var(--vscode-button-background);
  border: 2px solid var(--vscode-contrastBorder);
  box-shadow: none;
}

.vscode-high-contrast .message {
  border: 2px solid var(--vscode-contrastBorder);
  backdrop-filter: none;
  background: var(--vscode-editor-background);
}

.vscode-dark {
  --glass-bg-primary: rgba(255, 255, 255, 0.08);
  --glass-bg-secondary: rgba(255, 255, 255, 0.05);
  --glass-border: rgba(255, 255, 255, 0.15);
}

.vscode-light {
  --glass-bg-primary: rgba(0, 0, 0, 0.05);
  --glass-bg-secondary: rgba(0, 0, 0, 0.03);
  --glass-border: rgba(0, 0, 0, 0.1);
  
  --neon-glow-primary: 0 0 20px rgba(0, 153, 204, 0.3),
                       0 0 40px rgba(0, 153, 204, 0.15);
}

/* ♿ 无障碍优化 - 保持原有accessibility支持 */
@media (prefers-reduced-motion: reduce) {
  .app-container::before,
  .header::before,
  .btn.primary:hover {
    animation: none;
  }
  
  .btn.primary::before {
    transition: none;
  }
}

/* 🚀 响应式增强 - 保持原有responsive设计 */
@media (max-width: 768px) {
  .app-container::before {
    animation-duration: 15s;
  }
  
  .header::before {
    animation-duration: 2s;
  }
}
`;

//# sourceMappingURL=enhanced-theme.js.map