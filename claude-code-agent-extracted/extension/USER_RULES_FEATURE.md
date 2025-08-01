# User Rules Feature for Claude Code Chat UI

## 概述

User Rules 功能允许用户定义自定义规则，这些规则将自动应用到与Claude的所有对话中。这些规则会在每次发送消息时自动添加到消息前缀中。

## 功能特点

- ✅ **自动应用**：规则会自动添加到每条发送给Claude的消息前缀
- ✅ **可配置开关**：可以随时启用或禁用User Rules功能
- ✅ **多行支持**：支持多行文本规则定义
- ✅ **实时保存**：设置会自动保存到VS Code配置中
- ✅ **全局生效**：对所有工作区和会话都生效

## 实现的文件修改

### 1. package.json
添加了两个新的配置项：
- `claudeCodeChatUI.userRules.enabled`: 布尔值，控制是否启用User Rules
- `claudeCodeChatUI.userRules.content`: 字符串，存储用户定义的规则内容

### 2. ConfigurationManager.ts
- 扩展了`Settings`接口，添加了`userRules.enabled`和`userRules.content`字段
- 更新了`getCurrentSettings()`方法来获取User Rules配置
- 添加了`getUserRules()`方法来获取User Rules配置
- 添加了`getFormattedUserRules()`方法来格式化User Rules用于消息前缀

### 3. extension.ts
- 在`_sendMessageToClaude`方法中集成了User Rules功能
- User Rules会在Windows环境信息之后、Plan Mode和Thinking Mode之前添加到消息中

### 4. UI文件修改
- **getBodyContent.ts**: 在设置模态框中添加了User Rules配置界面
- **script-loader.ts**: 添加了`toggleUserRulesOptions()`函数和相关的设置处理逻辑

## 使用方法

1. **打开设置**：点击Claude Code Chat界面右上角的设置按钮
2. **启用User Rules**：在设置中找到"User Rules"部分，勾选"Enable User Rules"
3. **编写规则**：在文本区域中输入您的自定义规则
4. **保存设置**：设置会自动保存

## 示例规则

```
- Always respond in a professional tone
- Provide code examples when explaining technical concepts
- Ask clarifying questions if the request is ambiguous
- Use bullet points for lists when possible
- Include error handling in code examples
```

## 技术实现细节

### 消息处理流程
1. 用户发送消息
2. 系统检查User Rules是否启用
3. 如果启用，获取格式化的User Rules内容
4. 将User Rules添加到消息前缀：`User Rules:\n{规则内容}\n\n`
5. 继续处理其他前缀（Plan Mode、Thinking Mode等）
6. 发送完整消息给Claude

### 配置存储
- User Rules配置存储在VS Code的全局设置中
- 使用`vscode.ConfigurationTarget.Global`确保跨工作区生效
- 配置会自动同步到VS Code的设置文件

### UI交互
- 设置界面提供了直观的开关和文本区域
- 支持实时预览和即时保存
- 包含使用提示和示例

## 安全性考虑

- User Rules内容存储在本地VS Code配置中，不会发送到外部服务器
- 规则内容会作为消息前缀发送给Claude，用户应注意不要包含敏感信息
- 可以随时禁用或修改规则内容

## 兼容性

- 与现有的Plan Mode和Thinking Mode功能完全兼容
- 不影响MCP、API配置等其他功能
- 支持所有Claude模型（Opus、Sonnet、Haiku等）

## 未来扩展可能性

- 支持多套规则模板
- 支持条件性规则应用
- 支持规则的导入/导出
- 支持项目级别的规则配置
