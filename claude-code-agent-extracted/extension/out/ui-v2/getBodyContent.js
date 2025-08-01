"use strict";
// This file contains the getBodyContent function for UI v2
// It returns the exact same HTML structure as the original UI
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBodyContent = getBodyContent;
function getBodyContent() {
    return `
	<div class="header">
		<div style="display: flex; align-items: center;">
			<h2>Claude Code Chat</h2>
			<span id="versionDisplay" style="font-size: 12px; color: var(--vscode-descriptionForeground); margin-left: 8px; opacity: 0.7; align-self: flex-end; margin-bottom: 2px;">v1.4.0</span>
			<!-- <div id="sessionInfo" class="session-badge" style="display: none;">
				<span class="session-icon">💬</span>
				<span id="sessionId">-</span>
				<span class="session-label">session</span>
			</div> -->
		</div>
		<div style="display: flex; gap: 8px; align-items: center;">
			<div id="sessionStatus" class="session-status" style="display: none;">No session</div>
			<button class="btn outlined" id="settingsBtn" onclick="toggleSettings()" title="Settings">⚙️</button>
			<button class="btn outlined" id="statsBtn" onclick="toggleStats()" title="Usage Statistics">📊</button>
			<button class="btn outlined" id="historyBtn" onclick="toggleConversationHistory()" style="display: none;">📚 History</button>
			<button class="btn primary" id="newSessionBtn" onclick="newSession()" style="display: none;">New Chat</button>
		</div>
	</div>
	
	<div id="conversationHistory" class="conversation-history" style="display: none;">
		<div class="conversation-header">
			<h3>Conversation History</h3>
			<button class="btn" onclick="toggleConversationHistory()">✕ Close</button>
		</div>
		<div id="conversationList" class="conversation-list">
			<!-- Conversations will be loaded here -->
		</div>
	</div>

	<div id="statsPanel" class="stats-panel" style="display: none;">
		<div class="stats-header">
			<h3>Usage Statistics</h3>
			<button class="btn" onclick="toggleStats()">✕ Close</button>
		</div>
		<div class="stats-tabs">
			<button class="stats-tab active" onclick="switchStatsTab('daily')">Daily</button>
			<button class="stats-tab" onclick="switchStatsTab('monthly')">Monthly</button>
			<button class="stats-tab" onclick="switchStatsTab('blocks')">Blocks</button>
			<button class="stats-tab" onclick="switchStatsTab('session')">Session</button>
		</div>
		<div id="statsContent" class="stats-content">
			<div class="stats-loading">Loading statistics...</div>
		</div>
	</div>

	<div class="chat-container" id="chatContainer">
		<div class="messages" id="messages"></div>
		
		<div class="input-container" id="inputContainer">
			<div class="input-modes">
				<div class="mode-toggle">
					<span onclick="togglePlanMode()">计划优先</span>
					<div class="mode-switch" id="planModeSwitch" onclick="togglePlanMode()"></div>
				</div>
				<div class="mode-toggle">
					<span id="thinkingModeLabel" onclick="toggleThinkingMode()">思考模式</span>
					<div class="mode-switch" id="thinkingModeSwitch" onclick="toggleThinkingMode()"></div>
				</div>
			</div>
			<div class="textarea-container">
				<div class="textarea-wrapper">
					<textarea class="input-field" id="messageInput" placeholder="输入您要发送给Claude code agent no.1的消息..." rows="1"></textarea>
					<div class="input-controls">
						<div class="left-controls">
							<button class="model-selector" id="modelSelector" onclick="showModelSelector()" title="Select model">
								<span id="selectedModel">Opus</span>
								<svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
									<path d="M1 2.5l3 3 3-3"></path>
								</svg>
							</button>
							<button class="tools-btn" onclick="showToolsModal()" title="配置工具">
								工具: 全部
								<svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
									<path d="M1 2.5l3 3 3-3"></path>
								</svg>
							</button>
							<button class="persona-selector" id="personaSelector" onclick="showPersonaSelector()" title="选择认知人格" style="display: none;">
								<span id="selectedPersona">人格</span>
								<svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
									<path d="M1 2.5l3 3 3-3"></path>
								</svg>
							</button>
						</div>
						<div class="right-controls">
							<button class="at-btn" onclick="showFilePicker()" title="Reference files">@</button>
							<button class="image-btn" id="imageBtn" onclick="selectImage()" title="Attach images">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 16 16"
								width="14"
								height="16"
								>
								<g fill="currentColor">
									<path d="M6.002 5.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0"></path>
									<path d="M1.5 2A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2zm13 1a.5.5 0 0 1 .5.5v6l-3.775-1.947a.5.5 0 0 0-.577.093l-3.71 3.71l-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12v.54L1 12.5v-9a.5.5 0 0 1 .5-.5z"></path>
								</g>
							</svg>
							</button>
							<button class="send-btn" id="sendBtn" onclick="sendMessage()">
							<div>
							<span>发送 </span>
							   <svg
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 24 24"
								width="11"
								height="11"
								>
								<path
									fill="currentColor"
									d="M20 4v9a4 4 0 0 1-4 4H6.914l2.5 2.5L8 20.914L3.086 16L8 11.086L9.414 12.5l-2.5 2.5H16a2 2 0 0 0 2-2V4z"
								></path>
								</svg>
								</div>
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	
	<div class="status ready" id="status">
		<div class="status-indicator"></div>
		<div class="status-text" id="statusText">初始化中...</div>
		<button class="btn stop" id="stopBtn" onclick="stopRequest()" style="display: none;">
			<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
				<path d="M6 6h12v12H6z"/>
			</svg>
			停止
		</button>
	</div>

	<div class="beta-warning">
		测试版。所有Claude code agent no.1工具均已启用。使用风险自负。
	</div>

	<!-- File picker modal -->
	<div id="filePickerModal" class="file-picker-modal" style="display: none;">
		<div class="file-picker-content">
			<div class="file-picker-header">
				<span>选择文件</span>
				<input type="text" id="fileSearchInput" placeholder="搜索文件..." class="file-search-input">
			</div>
			<div id="fileList" class="file-list">
				<!-- Files will be loaded here -->
			</div>
		</div>
	</div>

	<!-- Tools modal -->
	<div id="toolsModal" class="tools-modal" style="display: none;">
		<div class="tools-modal-content">
			<div class="tools-modal-header">
				<span>Claude code agent no.1 工具</span>
				<button class="tools-close-btn" onclick="hideToolsModal()">✕</button>
			</div>
			<div class="tools-beta-warning">
				测试版：所有工具默认启用。使用风险自负。
			</div>
			<div id="toolsList" class="tools-list">
				<div class="tool-item">
					<input type="checkbox" id="tool-bash" checked disabled>
					<label for="tool-bash">Bash - 执行Shell命令</label>
				</div>
				<div class="tool-item">
					<input type="checkbox" id="tool-read" checked disabled>
					<label for="tool-read">Read - 读取文件内容</label>
				</div>
				<div class="tool-item">
					<input type="checkbox" id="tool-edit" checked disabled>
					<label for="tool-edit">Edit - 修改文件</label>
				</div>
				<div class="tool-item">
					<input type="checkbox" id="tool-write" checked disabled>
					<label for="tool-write">Write - 创建新文件</label>
				</div>
				<div class="tool-item">
					<input type="checkbox" id="tool-glob" checked disabled>
					<label for="tool-glob">Glob - 按模式查找文件</label>
				</div>
				<div class="tool-item">
					<input type="checkbox" id="tool-grep" checked disabled>
					<label for="tool-grep">Grep - 搜索文件内容</label>
				</div>
				<div class="tool-item">
					<input type="checkbox" id="tool-ls" checked disabled>
					<label for="tool-ls">LS - 列出目录内容</label>
				</div>
				<div class="tool-item">
					<input type="checkbox" id="tool-multiedit" checked disabled>
					<label for="tool-multiedit">MultiEdit - 编辑多个文件</label>
				</div>
				<div class="tool-item">
					<input type="checkbox" id="tool-websearch" checked disabled>
					<label for="tool-websearch">WebSearch - 搜索网络</label>
				</div>
				<div class="tool-item">
					<input type="checkbox" id="tool-webfetch" checked disabled>
					<label for="tool-webfetch">WebFetch - 获取网页内容</label>
				</div>
			</div>
		</div>
	</div>

	<!-- Settings modal -->
	<div id="settingsModal" class="tools-modal" style="display: none;">
		<div class="tools-modal-content">
			<div class="tools-modal-header">
				<span>Claude code agent no.1 设置</span>
				<button class="tools-close-btn" onclick="hideSettingsModal()">✕</button>
			</div>
			<div class="tools-list">
				<h3 style="margin-top: 0; margin-bottom: 16px; font-size: 14px; font-weight: 600;">MCP配置</h3>
				<div>
					<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 0;">
						模型上下文协议（MCP）允许Claude code agent no.1连接到外部系统和服务，以增强数据库、API和工具等功能。
					</p>
				</div>
				<div class="settings-group">
					<div class="tool-item">
						<input type="checkbox" id="mcp-enabled" onchange="updateSettings()">
						<label for="mcp-enabled">启用MCP集成</label>
					</div>
					
					<div id="mcpOptions" style="margin-left: 24px; margin-top: 12px; display: none;">
						<div id="mcpStatusBar" style="margin-bottom: 12px; padding: 8px; background: var(--vscode-panel-background); border: 1px solid var(--vscode-panel-border); border-radius: 4px; display: flex; align-items: center; justify-content: space-between;">
							<div id="mcpStatusText" style="font-size: 12px;">
								<span style="opacity: 0.8;">状态:</span> <span id="mcpStatusValue" style="font-weight: 500;">未配置</span>
							</div>
							<button class="btn outlined" onclick="testMcpConnection()" style="font-size: 11px; padding: 2px 8px;">
								测试连接
							</button>
						</div>
						<div id="mcpServersList" style="margin-bottom: 12px;">
							<!-- MCP servers will be dynamically added here -->
						</div>
						<div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
							<button class="btn outlined" onclick="addMcpServer()" style="font-size: 12px; padding: 4px 8px;">
								+ 添加MCP服务器
							</button>
							<select id="mcpTemplateSelector" onchange="addMcpFromTemplate()" style="font-size: 12px; padding: 4px 8px; background: var(--vscode-dropdown-background); color: var(--vscode-dropdown-foreground); border: 1px solid var(--vscode-dropdown-border); border-radius: 4px;">
								<option value="">从模板添加...</option>
								<option value="sequential-thinking">Sequential Thinking</option>
								<option value="context7">Context7</option>
							</select>
						</div>
						<div style="margin-top: 12px; padding: 8px; background: rgba(255, 255, 255, 0.05); border-radius: 4px;">
							<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 0;">
								📘 <strong>快速开始:</strong> 从上面选择模板或手动添加您的MCP服务器。
								了解更多可用的MCP服务器请访问
								<a href="https://github.com/modelcontextprotocol/servers" style="color: var(--vscode-textLink-foreground);">MCP服务器仓库</a>
							</p>
							<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 8px 0 0 0;">
								💡 <strong>工作原理:</strong> MCP服务器扩展Claude的功能。例如，添加SQLite服务器来查询数据库，或添加文件系统服务器来访问工作区外的文件。
							</p>
						</div>
					</div>
				</div>

				<h3 style="margin-top: 24px; margin-bottom: 16px; font-size: 14px; font-weight: 600;">API配置</h3>
				<div>
					<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 0;">
						为Claude code agent no.1配置自定义API端点。适用于第三方API服务或企业部署。
					</p>
				</div>
				<div class="settings-group">
					<div class="tool-item">
						<input type="checkbox" id="api-useCustomAPI" onchange="toggleApiOptions()">
						<label for="api-useCustomAPI">使用自定义API端点</label>
					</div>
					
					<div id="apiOptions" style="margin-left: 24px; margin-top: 12px; display: none;">
						<div style="margin-bottom: 12px;">
							<label for="api-key" style="display: block; font-size: 12px; margin-bottom: 4px;">API密钥</label>
							<input type="password" id="api-key" placeholder="sk-ant-xxxxxxxxxx" style="width: 100%; padding: 6px 8px; font-size: 12px; background: var(--vscode-input-background); color: var(--vscode-input-foreground); border: 1px solid var(--vscode-input-border); border-radius: 4px;" onchange="updateSettings()">
						</div>
						<div style="margin-bottom: 12px;">
							<label for="api-baseUrl" style="display: block; font-size: 12px; margin-bottom: 4px;">基础URL</label>
							<input type="text" id="api-baseUrl" placeholder="https://api.tu-zi.com" value="https://api.anthropic.com" style="width: 100%; padding: 6px 8px; font-size: 12px; background: var(--vscode-input-background); color: var(--vscode-input-foreground); border: 1px solid var(--vscode-input-border); border-radius: 4px;" onchange="updateSettings()">
						</div>
						<div style="padding: 8px; background: rgba(255, 255, 255, 0.05); border-radius: 4px;">
							<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 0;">
								🔒 您的API密钥将安全存储在VS Code设置中。
							</p>
							<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 4px 0 0 0;">
								💡 热门第三方服务：tu-zi.com、openrouter.ai等。
							</p>
						</div>
					</div>
				</div>

				<h3 style="margin-top: 24px; margin-bottom: 16px; font-size: 14px; font-weight: 600;">用户规则</h3>
				<div>
					<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 0;">
						定义将自动应用于与Claude code agent no.1的所有对话的自定义规则。这些规则将添加到您发送的每条消息前。
					</p>
				</div>
				<div class="settings-group">
					<div class="tool-item">
						<input type="checkbox" id="userRules-enabled" onchange="toggleUserRulesOptions()">
						<label for="userRules-enabled">启用用户规则</label>
					</div>

					<div id="userRulesOptions" style="margin-left: 24px; margin-top: 12px; display: none;">
						<div style="margin-bottom: 12px;">
							<label for="userRules-content" style="display: block; font-size: 12px; margin-bottom: 4px;">规则内容</label>
							<textarea id="userRules-content" placeholder="在此输入您的自定义规则...&#10;&#10;示例:&#10;- 始终以专业语调回应&#10;- 解释技术概念时提供代码示例&#10;- 如果请求模糊，请提出澄清问题" style="width: 100%; height: 120px; padding: 8px; font-size: 12px; background: var(--vscode-input-background); color: var(--vscode-input-foreground); border: 1px solid var(--vscode-input-border); border-radius: 4px; resize: vertical; font-family: var(--vscode-editor-font-family); line-height: 1.4;" onchange="updateSettings()"></textarea>
						</div>
						<div style="padding: 8px; background: rgba(255, 255, 255, 0.05); border-radius: 4px;">
							<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 0;">
								💡 <strong>工作原理:</strong> 您的规则将自动添加到发送给Claude code agent no.1的每条消息的开头。
							</p>
							<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 4px 0 0 0;">
								📝 <strong>使用技巧:</strong> 要具体明确。对于多个规则，使用项目符号或编号列表。
							</p>
						</div>
					</div>
				</div>

				<h3 style="margin-top: 24px; margin-bottom: 16px; font-size: 14px; font-weight: 600;">专业命令系统</h3>
				<div>
					<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 0;">
						启用SuperClaude风格的专业命令，如 /review、/analyze、/build、/troubleshoot 等。
					</p>
				</div>
				<div class="settings-group">
					<div class="tool-item">
						<input type="checkbox" id="commands-enabled" onchange="updateSettings()">
						<label for="commands-enabled">启用专业命令系统</label>
					</div>
				</div>

				<h3 style="margin-top: 24px; margin-bottom: 16px; font-size: 14px; font-weight: 600;">认知人格系统</h3>
				<div>
					<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 0;">
						启用专业认知人格，获得领域专家支持（系统架构师、安全专家、前端专家等）。
					</p>
				</div>
				<div class="settings-group">
					<div class="tool-item">
						<input type="checkbox" id="personas-enabled" onchange="togglePersonaOptions()">
						<label for="personas-enabled">启用认知人格系统</label>
					</div>

					<div id="personaOptions" style="margin-left: 24px; margin-top: 12px; display: none;">
						<div style="margin-bottom: 12px;">
							<label for="personas-activePersona" style="display: block; font-size: 12px; margin-bottom: 4px;">活跃人格</label>
							<select id="personas-activePersona" style="width: 100%; padding: 6px; font-size: 12px; background: var(--vscode-input-background); color: var(--vscode-input-foreground); border: 1px solid var(--vscode-input-border); border-radius: 4px;" onchange="updateSettings()">
								<option value="">无活跃人格</option>
								<option value="architect">系统架构师 - 系统思维、可扩展性、架构模式</option>
								<option value="security">安全专家 - 威胁建模、零信任、OWASP合规</option>
								<option value="frontend">前端专家 - UI/UX、可访问性、现代Web标准</option>
								<option value="backend">后端专家 - API、数据库、可靠性</option>
								<option value="performance">性能专家 - 优化、性能分析、效率</option>
								<option value="qa">质量保证专家 - 测试、边界情况、验证</option>
								<option value="analyzer">系统分析师 - 根因分析、调查</option>
								<option value="refactorer">重构专家 - 代码质量、可维护性</option>
								<option value="mentor">技术导师 - 知识传递、学习</option>
							</select>
						</div>
						<div style="padding: 8px; background: rgba(255, 255, 255, 0.05); border-radius: 4px;">
							<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 0;">
								🎭 <strong>工作原理：</strong> 人格系统为不同领域提供专业知识和思维方式。
							</p>
							<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 4px 0 0 0;">
								💡 <strong>使用建议：</strong> 系统设计用架构师，安全审计用安全专家，UI工作用前端专家等。
							</p>
						</div>
					</div>
				</div>

				<h3 style="margin-top: 24px; margin-bottom: 16px; font-size: 14px; font-weight: 600;">Token优化</h3>
				<div>
					<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 0;">
						启用高级Token优化功能，包括可减少70%Token使用的超压缩模式。
					</p>
				</div>
				<div class="settings-group">
					<div class="tool-item">
						<input type="checkbox" id="tokenOptimization-enabled" onchange="updateSettings()">
						<label for="tokenOptimization-enabled">启用Token优化</label>
					</div>
					<div class="tool-item">
						<input type="checkbox" id="tokenOptimization-ultraCompressed" onchange="updateSettings()">
						<label for="tokenOptimization-ultraCompressed">启用超压缩模式（减少70%）</label>
					</div>
				</div>

				<h3 style="margin-top: 24px; margin-bottom: 16px; font-size: 14px; font-weight: 600;">任务管理</h3>
				<div>
					<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 0;">
						启用高级任务管理系统，具备智能分解、进度跟踪和检查点功能。
					</p>
				</div>
				<div class="settings-group">
					<div class="tool-item">
						<input type="checkbox" id="taskManagement-enabled" onchange="updateSettings()">
						<label for="taskManagement-enabled">启用任务管理系统</label>
					</div>
					<div class="tool-item">
						<input type="checkbox" id="taskManagement-autoDecompose" onchange="updateSettings()">
						<label for="taskManagement-autoDecompose">自动分解复杂任务</label>
					</div>
					<div class="tool-item">
						<input type="checkbox" id="taskManagement-autoCheckpoints" onchange="updateSettings()">
						<label for="taskManagement-autoCheckpoints">自动创建检查点</label>
					</div>
				</div>

				<h3 style="margin-top: 24px; margin-bottom: 16px; font-size: 14px; font-weight: 600;">自定义斜杠命令</h3>
				<div>
					<p style="font-size: 11px; color: var(--vscode-descriptionForeground); margin: 0;">
						添加您自己的自定义斜杠命令，这些命令将出现在命令模态框中。为常用终端命令定义快捷方式。
					</p>
				</div>
				<div class="settings-group">
					<div style="margin-top: 12px;">
						<button class="mcp-template-btn" onclick="showCustomCommandsModal()" style="margin-bottom: 8px;">
							管理自定义命令
						</button>
					</div>
					<div id="custom-commands-list" style="margin-top: 12px; display: none;">
						<!-- Custom commands will be listed here -->
					</div>
				</div>
				
			</div>
		</div>
	</div>

	<!-- Model selector modal -->
	<div id="modelModal" class="tools-modal" style="display: none;">
		<div class="tools-modal-content" style="width: 400px;">
			<div class="tools-modal-header">
				<span>强制使用模型</span>
				<button class="tools-close-btn" onclick="hideModelModal()">✕</button>
			</div>
			<div class="model-explanatory-text">
				这将仅为此对话覆盖您的默认模型设置。
			</div>
			<div class="tools-list">
				<div class="tool-item" onclick="selectModel('opus')">
					<input type="radio" name="model" id="model-opus" value="opus" checked>
					<label for="model-opus">
						<div class="model-title">Opus - 最强大的模型</div>
						<div class="model-description">
							最适合复杂任务和最高质量输出
						</div>
					</label>
				</div>
				<div class="tool-item" onclick="selectModel('sonnet')">
					<input type="radio" name="model" id="model-sonnet" value="sonnet">
					<label for="model-sonnet">
						<div class="model-title">Sonnet - 平衡模型</div>
						<div class="model-description">
							速度和能力的良好平衡
						</div>
					</label>
				</div>
				<div class="tool-item" onclick="selectModel('default')">
					<input type="radio" name="model" id="model-default" value="default">
					<label for="model-default" class="default-model-layout">
						<div class="model-option-content">
							<div class="model-title">默认 - 用户配置</div>
							<div class="model-description">
								使用您在设置中配置的模型
							</div>
						</div>
						<button class="secondary-button configure-button" onclick="event.stopPropagation(); openModelTerminal();">
							配置
						</button>
					</label>
				</div>
			</div>
		</div>
	</div>

	<!-- Thinking intensity modal -->
	<div id="thinkingIntensityModal" class="tools-modal" style="display: none;">
		<div class="tools-modal-content" style="width: 450px;">
			<div class="tools-modal-header">
				<span>Thinking Mode Intensity</span>
				<button class="tools-close-btn" onclick="hideThinkingIntensityModal()">✕</button>
			</div>
			<div class="thinking-modal-description">
				Configure the intensity of thinking mode. Higher levels provide more detailed reasoning but consume more tokens.
			</div>
			<div class="tools-list">
				<div class="thinking-slider-container">
					<input type="range" min="0" max="3" value="0" step="1" class="thinking-slider" id="thinkingIntensitySlider" oninput="updateThinkingIntensityDisplay(this.value)">
					<div class="slider-labels">
						<div class="slider-label active" id="thinking-label-0" onclick="setThinkingIntensityValue(0)">Think</div>
						<div class="slider-label" id="thinking-label-1" onclick="setThinkingIntensityValue(1)">Think Hard</div>
						<div class="slider-label" id="thinking-label-2" onclick="setThinkingIntensityValue(2)">Think Harder</div>
						<div class="slider-label" id="thinking-label-3" onclick="setThinkingIntensityValue(3)">Ultrathink</div>
					</div>
				</div>
				<div class="thinking-modal-actions">
					<button class="confirm-btn" onclick="confirmThinkingIntensity()">Confirm</button>
				</div>
			</div>
		</div>
	</div>

	<!-- Slash commands modal -->
	<div id="slashCommandsModal" class="tools-modal" style="display: none;">
		<div class="tools-modal-content">
			<div class="tools-modal-header">
				<span>Claude code agent no.1 命令</span>
				<button class="tools-close-btn" onclick="hideSlashCommandsModal()">✕</button>
			</div>
			<div class="slash-commands-info">
				<p>这些命令需要Claude code agent no.1 CLI，将在VS Code终端中打开。完成后返回此处。</p>
			</div>
			<div class="slash-commands-list">
				<div class="slash-command-item" onclick="executeSlashCommand('bug')">
					<div class="slash-command-icon">🐛</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/bug</div>
						<div class="slash-command-description">报告错误（将对话发送给Anthropic）</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('clear')">
					<div class="slash-command-icon">🗑️</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/clear</div>
						<div class="slash-command-description">清除对话历史</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('compact')">
					<div class="slash-command-icon">📦</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/compact</div>
						<div class="slash-command-description">压缩对话，可选择焦点指令</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('config')">
					<div class="slash-command-icon">⚙️</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/config</div>
						<div class="slash-command-description">查看/修改配置</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('cost')">
					<div class="slash-command-icon">💰</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/cost</div>
						<div class="slash-command-description">显示Token使用统计</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('doctor')">
					<div class="slash-command-icon">🩺</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/doctor</div>
						<div class="slash-command-description">检查Claude code agent no.1安装的健康状态</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('help')">
					<div class="slash-command-icon">❓</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/help</div>
						<div class="slash-command-description">获取使用帮助</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('init')">
					<div class="slash-command-icon">🚀</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/init</div>
						<div class="slash-command-description">使用CLAUDE.md指南初始化项目</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('login')">
					<div class="slash-command-icon">🔑</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/login</div>
						<div class="slash-command-description">切换Anthropic账户</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('logout')">
					<div class="slash-command-icon">🚪</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/logout</div>
						<div class="slash-command-description">退出Anthropic账户</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('mcp')">
					<div class="slash-command-icon">🔌</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/mcp</div>
						<div class="slash-command-description">管理MCP服务器连接和OAuth认证</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('memory')">
					<div class="slash-command-icon">🧠</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/memory</div>
						<div class="slash-command-description">编辑CLAUDE.md记忆文件</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('model')">
					<div class="slash-command-icon">🧙</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/model</div>
						<div class="slash-command-description">选择或更改AI模型</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('permissions')">
					<div class="slash-command-icon">🔒</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/permissions</div>
						<div class="slash-command-description">查看或更新权限</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('pr_comments')">
					<div class="slash-command-icon">💬</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/pr_comments</div>
						<div class="slash-command-description">View pull request comments</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('review')">
					<div class="slash-command-icon">👀</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/review</div>
						<div class="slash-command-description">Request code review</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('status')">
					<div class="slash-command-icon">📊</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/status</div>
						<div class="slash-command-description">View account and system statuses</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('terminal-setup')">
					<div class="slash-command-icon">⌨️</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/terminal-setup</div>
						<div class="slash-command-description">Install Shift+Enter key binding for newlines</div>
					</div>
				</div>
				<div class="slash-command-item" onclick="executeSlashCommand('vim')">
					<div class="slash-command-icon">📝</div>
					<div class="slash-command-content">
						<div class="slash-command-title">/vim</div>
						<div class="slash-command-description">Enter vim mode for alternating insert and command modes</div>
					</div>
				</div>
				
				<!-- Custom Commands Section -->
				<div id="customCommandsSection" style="display: none;">
					<div style="padding: 10px 15px; border-top: 1px solid var(--vscode-panel-border); margin-top: 10px;">
						<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
							<span style="font-size: 12px; font-weight: 600; color: var(--vscode-foreground);">Your Custom Commands</span>
							<button class="manage-btn" onclick="hideSlashCommandsModal(); showCustomCommandsModal();" style="font-size: 11px; padding: 2px 8px;">Manage</button>
						</div>
						<div id="customCommandsList">
							<!-- Custom commands will be dynamically added here -->
						</div>
					</div>
				</div>
				
				<div class="slash-command-item custom-command-item">
					<div class="slash-command-icon">⚡</div>
					<div class="slash-command-content">
						<div class="slash-command-title">Custom Command</div>
						<div class="slash-command-description">
							<div class="custom-command-input-container">
								<span class="command-prefix">/</span>
								<input type="text" 
									   class="custom-command-input" 
									   id="customCommandInput"
									   placeholder="enter-command" 
									   onkeydown="handleCustomCommandKeydown(event)"
									   onclick="event.stopPropagation()">
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- Custom Commands Management Modal -->
	<div id="customCommandsModal" class="tools-modal" style="display: none;">
		<div class="tools-modal-content" style="width: 600px; max-height: 80vh;">
			<div class="tools-modal-header">
				<span>Manage Custom Commands</span>
				<button class="tools-close-btn" onclick="hideCustomCommandsModal()">✕</button>
			</div>
			<div style="padding: 20px;">
				<p style="font-size: 12px; color: var(--vscode-descriptionForeground); margin-bottom: 16px;">
					Create custom slash commands for frequently used terminal commands. These will appear in the slash commands menu.
				</p>
				
				<!-- Add/Edit Command Form -->
				<div style="background: var(--vscode-editor-background); border: 1px solid var(--vscode-panel-border); border-radius: 4px; padding: 16px; margin-bottom: 16px;">
					<h4 style="margin: 0 0 12px 0; font-size: 13px;">Add New Command</h4>
					<input type="hidden" id="commandId" value="">
					<div style="margin-bottom: 12px;">
						<label style="display: block; font-size: 11px; margin-bottom: 4px;">Command Name (without /)</label>
						<input type="text" id="commandName" placeholder="e.g., test" style="width: 100%; padding: 6px; background: var(--vscode-input-background); border: 1px solid var(--vscode-input-border); color: var(--vscode-input-foreground); border-radius: 2px;">
					</div>
					<div style="margin-bottom: 12px;">
						<label style="display: block; font-size: 11px; margin-bottom: 4px;">Description</label>
						<input type="text" id="commandDescription" placeholder="e.g., Run test suite" style="width: 100%; padding: 6px; background: var(--vscode-input-background); border: 1px solid var(--vscode-input-border); color: var(--vscode-input-foreground); border-radius: 2px;">
					</div>
					<div style="margin-bottom: 12px;">
						<label style="display: block; font-size: 11px; margin-bottom: 4px;">Command to Execute</label>
						<input type="text" id="commandValue" placeholder="e.g., npm test" style="width: 100%; padding: 6px; background: var(--vscode-input-background); border: 1px solid var(--vscode-input-border); color: var(--vscode-input-foreground); border-radius: 2px;">
					</div>
					<div style="margin-bottom: 12px;">
						<label style="display: block; font-size: 11px; margin-bottom: 4px;">Icon (Emoji, optional)</label>
						<input type="text" id="commandIcon" placeholder="e.g., 🧪" maxlength="2" style="width: 60px; padding: 6px; background: var(--vscode-input-background); border: 1px solid var(--vscode-input-border); color: var(--vscode-input-foreground); border-radius: 2px;">
					</div>
					<div style="display: flex; gap: 8px;">
						<button onclick="saveCustomCommand()" style="padding: 6px 12px; background: var(--vscode-button-background); color: var(--vscode-button-foreground); border: none; border-radius: 2px; cursor: pointer;">Save Command</button>
						<button onclick="clearCommandForm()" style="padding: 6px 12px; background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground); border: none; border-radius: 2px; cursor: pointer;">Clear</button>
					</div>
				</div>
				
				<!-- Existing Commands List -->
				<div>
					<h4 style="margin: 16px 0 12px 0; font-size: 13px;">Existing Commands</h4>
					<div id="existingCommandsList" style="max-height: 300px; overflow-y: auto;">
						<!-- Commands will be listed here -->
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- Persona selector modal -->
	<div id="personaModal" class="tools-modal" style="display: none;">
		<div class="tools-modal-content" style="width: 500px;">
			<div class="tools-modal-header">
				<span>选择认知人格</span>
				<button class="tools-close-btn" onclick="hidePersonaModal()">✕</button>
			</div>
			<div class="model-explanatory-text">
				选择专业认知人格，获得领域专家级的思维方式和专业建议。
			</div>
			<div class="tools-list">
				<div class="tool-item" onclick="selectPersona('')">
					<input type="radio" name="persona" id="persona-none" value="" checked>
					<label for="persona-none">
						<div class="model-title">🚫 无人格</div>
						<div class="model-description">
							使用默认AI助手模式
						</div>
					</label>
				</div>
				<div class="tool-item" onclick="selectPersona('architect')">
					<input type="radio" name="persona" id="persona-architect" value="architect">
					<label for="persona-architect">
						<div class="model-title">🏗️ 系统架构师</div>
						<div class="model-description">
							系统思维、可扩展性、架构模式
						</div>
					</label>
				</div>
				<div class="tool-item" onclick="selectPersona('security')">
					<input type="radio" name="persona" id="persona-security" value="security">
					<label for="persona-security">
						<div class="model-title">🛡️ 安全专家</div>
						<div class="model-description">
							威胁建模、零信任原则、OWASP合规
						</div>
					</label>
				</div>
				<div class="tool-item" onclick="selectPersona('frontend')">
					<input type="radio" name="persona" id="persona-frontend" value="frontend">
					<label for="persona-frontend">
						<div class="model-title">🎨 前端专家</div>
						<div class="model-description">
							UI/UX专注、可访问性、现代Web标准
						</div>
					</label>
				</div>
				<div class="tool-item" onclick="selectPersona('backend')">
					<input type="radio" name="persona" id="persona-backend" value="backend">
					<label for="persona-backend">
						<div class="model-title">⚙️ 后端专家</div>
						<div class="model-description">
							API、数据库、可靠性、服务器架构
						</div>
					</label>
				</div>
				<div class="tool-item" onclick="selectPersona('performance')">
					<input type="radio" name="persona" id="persona-performance" value="performance">
					<label for="persona-performance">
						<div class="model-title">⚡ 性能专家</div>
						<div class="model-description">
							优化、性能分析、效率、可扩展性
						</div>
					</label>
				</div>
				<div class="tool-item" onclick="selectPersona('qa')">
					<input type="radio" name="persona" id="persona-qa" value="qa">
					<label for="persona-qa">
						<div class="model-title">🧪 质量保证专家</div>
						<div class="model-description">
							测试、边界情况、验证、质量指标
						</div>
					</label>
				</div>
				<div class="tool-item" onclick="selectPersona('analyzer')">
					<input type="radio" name="persona" id="persona-analyzer" value="analyzer">
					<label for="persona-analyzer">
						<div class="model-title">🔍 系统分析师</div>
						<div class="model-description">
							根因分析、基于证据的调查
						</div>
					</label>
				</div>
				<div class="tool-item" onclick="selectPersona('refactorer')">
					<input type="radio" name="persona" id="persona-refactorer" value="refactorer">
					<label for="persona-refactorer">
						<div class="model-title">🔧 重构专家</div>
						<div class="model-description">
							代码质量、可维护性、技术债务减少
						</div>
					</label>
				</div>
				<div class="tool-item" onclick="selectPersona('mentor')">
					<input type="radio" name="persona" id="persona-mentor" value="mentor">
					<label for="persona-mentor">
						<div class="model-title">👨‍🏫 技术导师</div>
						<div class="model-description">
							知识传递、学习、技能发展
						</div>
					</label>
				</div>
			</div>
		</div>
	</div>
  `;
}
//# sourceMappingURL=getBodyContent.js.map