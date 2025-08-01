# User Rules 功能演示说明

## 如何测试新功能

### 1. 编译和运行扩展

```bash
# 安装依赖（如果还没有安装）
npm install

# 编译TypeScript代码
npm run compile

# 在VS Code中按F5启动调试模式
# 或者打包安装扩展
npm run package
```

### 2. 打开设置界面

1. 启动扩展后，按 `Ctrl+Shift+C` 打开Claude Code Chat
2. 点击右上角的设置按钮（⚙️图标）
3. 在设置模态框中找到"User Rules"部分

### 3. 配置User Rules

1. **启用功能**：勾选"Enable User Rules"复选框
2. **输入规则**：在文本区域中输入您的自定义规则，例如：
   ```
   - Always respond in Chinese
   - Provide detailed explanations
   - Include code examples when relevant
   - Ask for clarification if the request is unclear
   ```
3. **保存设置**：设置会自动保存

### 4. 测试功能

1. 关闭设置模态框
2. 在聊天输入框中输入一个简单的问题，例如："How to create a function in Python?"
3. 发送消息
4. 观察Claude的回复是否遵循了您设置的规则

### 5. 验证功能工作

您应该能看到：
- Claude按照您设置的规则进行回复
- 如果设置了中文回复规则，Claude会用中文回复
- 如果设置了详细解释规则，Claude会提供更详细的说明

### 6. 测试开关功能

1. 重新打开设置
2. 取消勾选"Enable User Rules"
3. 发送相同的问题
4. 观察Claude的回复是否回到默认行为

## 功能验证要点

### ✅ 配置界面
- [ ] 设置模态框中显示"User Rules"部分
- [ ] 启用/禁用开关正常工作
- [ ] 文本区域可以输入多行规则
- [ ] 设置能够正确保存和加载

### ✅ 功能集成
- [ ] 启用时，规则会自动添加到消息前缀
- [ ] 禁用时，不会添加规则前缀
- [ ] 与Plan Mode和Thinking Mode兼容
- [ ] 不影响其他功能（MCP、API配置等）

### ✅ 消息格式
发送的消息应该包含以下格式（当启用时）：
```
User Rules:
{您设置的规则内容}

{您的实际消息}
```

## 故障排除

### 如果设置界面没有显示User Rules部分
1. 确保已经重新编译了代码：`npm run compile`
2. 重启VS Code扩展调试会话
3. 检查浏览器控制台是否有JavaScript错误

### 如果规则没有生效
1. 确保"Enable User Rules"已勾选
2. 确保规则内容不为空
3. 检查VS Code设置中是否正确保存了配置
4. 重启扩展并重新测试

### 如果编译失败
1. 确保所有依赖已安装：`npm install`
2. 检查TypeScript语法错误
3. 确保所有文件路径正确

## 配置文件位置

User Rules配置会保存在VS Code的全局设置中：
- Windows: `%APPDATA%\Code\User\settings.json`
- 配置键名：
  - `claudeCodeChatUI.userRules.enabled`
  - `claudeCodeChatUI.userRules.content`

您可以直接在VS Code设置中查看和修改这些配置。
