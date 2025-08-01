# 📦 Claude Code ChatUI Pro - Installation Guide

## 🎉 **VSIX Package Ready!**

您的插件已成功打包为：`claude-code-chatui-2.0.0.vsix` (763.42KB)

---

## 🚀 **安装方法**

### 方法1：VS Code 界面安装（推荐）

1. **打开 VS Code**
2. **打开扩展面板**：`Ctrl+Shift+X`
3. **点击扩展面板右上角的 "..." 菜单**
4. **选择 "Install from VSIX..."**
5. **选择文件**：`claude-code-chatui-2.0.0.vsix`
6. **点击安装**
7. **重启 VS Code**（如果提示）

### 方法2：命令行安装

```bash
# 在包含 .vsix 文件的目录中运行
code --install-extension claude-code-chatui-2.0.0.vsix

# 或者指定完整路径
code --install-extension "C:\path\to\claude-code-chatui-2.0.0.vsix"
```

### 方法3：拖拽安装

1. **打开 VS Code**
2. **直接将 `.vsix` 文件拖拽到 VS Code 窗口中**
3. **确认安装**

---

## ⚙️ **首次配置**

### 1. **打开插件**
```bash
# 按 Ctrl+Shift+P，输入：
Claude Code Chat: Open Chat
```

### 2. **启用所有新功能**
1. 点击聊天界面右上角的 **⚙️ 设置按钮**
2. 启用以下选项：
   - ✅ **Enable Professional Commands**
   - ✅ **Enable Cognitive Personas**
   - ✅ **Enable Token Optimization**
   - ✅ **Enable Task Management System**
   - ✅ **Enable UltraCompressed Mode** (可选，70%token减少)
   - ✅ **Auto-decompose Complex Tasks**
   - ✅ **Auto-create Checkpoints**

### 3. **选择默认人格**
在 "Active Persona" 下拉菜单中选择：
- **推荐新手**：`mentor` (技术导师)
- **推荐架构师**：`architect` (系统架构师)
- **推荐安全**：`security` (安全专家)

### 4. **配置 API**
如果使用自定义 API：
- 输入您的 Claude API Key
- 设置 Base URL（默认：https://api.anthropic.com）

---

## 🎯 **验证安装**

### 测试基础功能
```bash
# 在聊天界面中输入：
Hello! 请介绍一下新功能。
```

### 测试专业命令
```bash
# 查看所有命令
/help

# 测试代码审查
/review --help

# 测试任务管理
/task --help

# 测试工作流程
/workflow --list
```

### 测试人格系统
```bash
# 使用架构师人格分析代码
/analyze --code --persona-architect

# 使用安全专家审查代码
/review --files src/ --persona-security
```

### 测试Token优化
```bash
# 使用超压缩模式（70%减少）
/explain --topic "新功能介绍" --uc --persona-mentor
```

### 测试高级功能
```bash
# 分析项目上下文
/load --analyze

# 创建智能任务
/task --create "测试新功能" --persona-architect --checkpoint

# 启动企业工作流
/workflow --start enterprise-architecture
```

---

## 🔧 **故障排除**

### 问题1：插件不显示
**解决方案：**
1. 确保 VS Code 版本 ≥ 1.74.0
2. 重启 VS Code
3. 检查扩展是否启用：`Extensions` → 搜索 "Claude Code Chat"

### 问题2：命令不工作
**解决方案：**
1. 确保在设置中启用了 "Professional Commands"
2. 重新加载窗口：`Ctrl+Shift+P` → "Developer: Reload Window"
3. 检查控制台错误：`Help` → "Toggle Developer Tools"

### 问题3：人格系统无效
**解决方案：**
1. 确保启用了 "Cognitive Personas"
2. 选择一个活跃人格
3. 重新加载窗口

### 问题4：Token优化不工作
**解决方案：**
1. 确保启用了 "Token Optimization"
2. 在命令中添加 `--uc` 标志
3. 检查设置中的 UltraCompressed 选项

---

## 📊 **功能验证清单**

安装完成后，请验证以下功能：

- [ ] ✅ 基础聊天功能正常
- [ ] ✅ 专业命令系统可用 (`/help` 显示22个命令)
- [ ] ✅ 人格系统工作 (可以选择和切换人格)
- [ ] ✅ Token优化启用 (`--uc` 标志有效)
- [ ] ✅ 任务管理可用 (`/task` 命令工作)
- [ ] ✅ 工作流程可用 (`/workflow --list` 显示模板)
- [ ] ✅ 项目分析可用 (`/load --analyze` 工作)
- [ ] ✅ 设置界面完整 (所有新选项可见)
- [ ] ✅ 费用统计正常 (显示token使用)
- [ ] ✅ 文件上传功能正常

---

## 🎉 **恭喜！**

如果所有验证项都通过，您现在拥有了：

### 🏆 **世界上最强大的Claude增强工具！**

- ✅ **22个专业命令** - 超越SuperClaude
- ✅ **9个认知人格** - 领域专家级思维
- ✅ **70%Token减少** - 大幅降低成本
- ✅ **企业级工作流** - 自动化最佳实践
- ✅ **智能项目理解** - 上下文感知推荐
- ✅ **证据驱动方法论** - 科学决策支持
- ✅ **完整GUI体验** - 无需命令行

### 🚀 **立即开始**

```bash
# 分析您的项目
/load --analyze

# 创建第一个智能任务
/task --create "探索新功能" --persona-mentor --checkpoint

# 尝试企业级代码审查
/review --files src/ --persona-security --evidence --uc --strict

# 启动完整工作流程
/workflow --start enterprise-architecture
```

**享受超越SuperClaude的专业级AI编程助手体验！** ✨🚀

---

## 📞 **支持**

如有问题，请：
1. 查看 [README.md](README.md) 获取详细文档
2. 查看 [CHANGELOG.md](CHANGELOG.md) 了解新功能
3. 检查 VS Code 开发者控制台的错误信息

**祝您使用愉快！** 🎯
