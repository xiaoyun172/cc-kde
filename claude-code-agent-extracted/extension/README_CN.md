# Claude code agent no.1

🚀 **世界第一AI编程助手 - 超越SuperClaude！**

<div align="center">
  <img src="icon.png" alt="Claude code agent no.1 图标" width="128" height="128">

  <a href="https://code.visualstudio.com/"><img src="https://img.shields.io/badge/VS%20Code-%E2%89%A51.94-blue" alt="VS Code ≥ 1.94"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/许可证-MIT-green" alt="MIT 许可证"></a>
  <a href="https://www.microsoft.com/windows"><img src="https://img.shields.io/badge/Windows-10%20%7C%2011-blue" alt="Windows 10/11"></a>
  <img src="https://img.shields.io/badge/Agent-No.1-gold" alt="Agent No.1">
  <img src="https://img.shields.io/badge/语言-中文-red" alt="中文支持">
</div>

---

## ✨ **革命性功能**

### 🎯 **专业命令系统 (22个命令)**
- **开发类**: `/build`, `/dev-setup`, `/test`
- **分析类**: `/review`, `/analyze`, `/troubleshoot`, `/improve`, `/explain`
- **运维类**: `/deploy`, `/scan`, `/migrate`, `/cleanup`, `/git`, `/estimate`
- **工作流**: `/design`, `/spawn`, `/document`, `/load`, `/task`
- **高级功能**: `/workflow`, `/research`, `/config`

### 🎭 **认知人格系统 (9个专家)**
- 🏗️ **架构师** - 系统设计和可扩展性
- 🛡️ **安全专家** - 威胁建模和OWASP合规
- 🎨 **前端专家** - UI/UX和可访问性
- ⚙️ **后端专家** - API和系统可靠性
- ⚡ **性能专家** - 优化和效率提升
- 🧪 **质量保证** - 测试和质量保证
- 🔍 **系统分析师** - 根因分析
- 🔧 **重构专家** - 代码质量改进
- 👨‍🏫 **技术导师** - 知识传递

### 💰 **Token优化**
- **超压缩模式**: 70%token减少
- **智能压缩**: 保持语义完整性
- **实时成本跟踪**: 监控使用和成本

### 🚀 **高级企业功能**
- **工作流模板**: 企业级流程自动化
- **证据驱动方法论**: 最佳实践和研究集成
- **项目知识库**: 智能上下文理解
- **任务管理**: 完整项目生命周期管理
- **配置框架**: 企业级设置管理

## 🚀 **快速开始**

### 安装
1. 下载 `.vsix` 文件
2. 打开 VS Code
3. 按 `Ctrl+Shift+P`
4. 输入 "Extensions: Install from VSIX"
5. 选择下载的文件

### 基础使用
```bash
# 打开聊天界面
Ctrl+Shift+P → "Claude Code Chat: Open Chat"

# 在设置中启用所有功能
点击 ⚙️ → 启用所有选项

# 尝试专业命令
/review --files src/ --persona-security --evidence --uc
/analyze --code --architecture --persona-architect --deep
/task --create "新功能" --persona-architect --checkpoint
```

### 企业工作流
```bash
# 启动企业架构工作流
/workflow --start enterprise-architecture

# 分析项目上下文
/load --analyze

# 证据驱动开发
/research --topic "微服务" --domain architecture
```

## 📊 **功能对比**

| 功能 | 本插件 | SuperClaude | Cursor | GitHub Copilot |
|------|--------|-------------|--------|----------------|
| 专业命令 | ✅ 22个 | ✅ 19个 | ❌ | ❌ |
| 认知人格 | ✅ 9个 | ✅ 9个 | ❌ | ❌ |
| 工作流自动化 | ✅ | ❌ | ❌ | ❌ |
| 项目知识库 | ✅ | ❌ | ⚠️ | ⚠️ |
| Token优化 | ✅ 70% | ✅ 70% | ❌ | ❌ |
| GUI界面 | ✅ | ❌ | ✅ | ✅ |
| Windows原生 | ✅ | ⚠️ | ✅ | ✅ |
| 成本跟踪 | ✅ | ❌ | ❌ | ❌ |
| 中文支持 | ✅ | ⚠️ | ✅ | ✅ |

## 🎯 **独特优势**

### vs SuperClaude
- ✅ **所有SuperClaude功能** + GUI界面
- ✅ **工作流自动化** (SuperClaude没有)
- ✅ **项目知识库** (SuperClaude没有)
- ✅ **证据驱动方法论** (SuperClaude没有)
- ✅ **Windows原生支持** (SuperClaude需要WSL)
- ✅ **完整中文支持** (SuperClaude中文支持有限)

### vs 其他工具
- 🥇 **22个专业命令** vs 基础聊天
- 🥇 **9个认知人格** vs 单一AI
- 🥇 **70%token减少** vs 无优化
- 🥇 **企业工作流** vs 个人任务
- 🥇 **完整GUI体验** vs 命令行

## 🔧 **配置**

### 基础设置
```json
{
  "claudeCodeChatUI.commands.enabled": true,
  "claudeCodeChatUI.personas.enabled": true,
  "claudeCodeChatUI.personas.activePersona": "architect",
  "claudeCodeChatUI.tokenOptimization.enabled": true,
  "claudeCodeChatUI.taskManagement.enabled": true
}
```

## 📝 **使用示例**

### 证据驱动的代码审查
```bash
/review --files src/auth.ts --persona-security --evidence --strict --uc
```

### 企业架构设计
```bash
/workflow --start enterprise-architecture
# 自动执行：分析 → 设计 → 安全 → 估算 → 规划 → 文档
```

### 性能优化
```bash
/analyze --profile --deep --persona-performance --uc
/improve --performance --cache --threshold 95%
```

### 任务管理
```bash
/task --create "OAuth实现" --persona-security --checkpoint
/task --status task-123
/task --update task-123 "完成用户注册模块"
/task --complete task-123
```

## 🖥️ **核心功能**
- **Windows原生**: 无需WSL即可在Windows上运行
- **Git Bash集成**: 使用Git Bash执行命令
- **实时聊天**: 与Claude的交互式聊天界面
- **文件上传**: 支持图片和文件上传
- **会话管理**: 保存和恢复聊天会话
- **MCP支持**: 集成模型上下文协议服务器
- **思维模式**: 多级AI推理
- **计划模式**: 实施前获得详细计划
- **完整中文支持**: 界面和文档全中文

## 🎯 **使用场景**

### 个人开发者
- 使用安全专家人格进行代码审查
- 基于证据的架构设计建议
- 专业化性能分析优化
- 技术导师人格指导学习

### 团队协作
- 标准化工作流程和流程
- 团队成员间一致的代码质量
- 通过项目上下文共享知识
- 协作任务管理

### 企业应用
- 合规和安全导向的开发
- 证据驱动的决策制定
- 工作流自动化和标准化
- 成本优化和跟踪

## 📄 **许可证**

MIT许可证 - 详见LICENSE文件。

---

**用最先进的Claude增强工具改变您的开发工作流程！** 🚀✨
