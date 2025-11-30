"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsWebviewPanel = void 0;
const vscode = __importStar(require("vscode"));
const settingsManager_1 = require("./settingsManager");
const mcpManager_1 = require("./mcpManager");
/**
 * 설정 관리 Webview 패널
 */
class SettingsWebviewPanel {
    constructor(panel, extensionUri) {
        this.disposables = [];
        this.panel = panel;
        this.panel.webview.html = this.getHtmlContent(this.panel.webview, extensionUri);
        this.panel.onDidDispose(() => this.dispose(), null, this.disposables);
        // 패널이 활성화되면 자동으로 설정 로드
        setTimeout(() => this.handleLoadSettings(), 100);
        this.panel.webview.onDidReceiveMessage(async (message) => {
            switch (message.command) {
                case 'updateSetting':
                    await this.handleUpdateSetting(message.key, message.value);
                    break;
                case 'loadSettings':
                    await this.handleLoadSettings();
                    break;
                case 'addMCPServer':
                    await this.handleAddMCPServer(message.name, message.server);
                    break;
                case 'removeMCPServer':
                    await this.handleRemoveMCPServer(message.name);
                    break;
                case 'openMCPSettings':
                    await this.handleOpenMCPSettings(message.scope);
                    break;
            }
        }, null, this.disposables);
    }
    static createOrShow(extensionUri) {
        const column = vscode.window.activeTextEditor
            ? vscode.window.activeTextEditor.viewColumn
            : undefined;
        if (SettingsWebviewPanel.currentPanel) {
            SettingsWebviewPanel.currentPanel.panel.reveal(column);
            return;
        }
        const panel = vscode.window.createWebviewPanel('copilotSettings', 'Copilot Settings', column || vscode.ViewColumn.One, {
            enableScripts: true,
            localResourceRoots: [extensionUri]
        });
        SettingsWebviewPanel.currentPanel = new SettingsWebviewPanel(panel, extensionUri);
    }
    async handleUpdateSetting(key, value) {
        try {
            await settingsManager_1.SettingsManager.updateSetting(key, value);
            // 설정 변경 후 최신 설정값들을 다시 로드하여 전송
            const settings = await settingsManager_1.SettingsManager.getAllCopilotSettings();
            this.panel.webview.postMessage({
                command: 'settingsLoaded',
                settings,
                mcpServers: await mcpManager_1.MCPManager.getMCPServers()
            });
            // 성공 알림
            const displayValue = typeof value === 'object' ? '활성화' : value.toString();
            vscode.window.showInformationMessage(`✅ ${key} = ${displayValue}`);
            // settings.json 파일 열기
            await this.openSettingsFile();
        }
        catch (error) {
            vscode.window.showErrorMessage(`❌ 설정 변경 실패: ${key}`);
            console.error('Failed to update setting:', error);
        }
    }
    async openSettingsFile() {
        try {
            // 먼저 Webview 패널을 왼쪽으로 이동
            if (this.panel.viewColumn !== vscode.ViewColumn.One) {
                this.panel.reveal(vscode.ViewColumn.One, false);
            }
            // 약간의 지연 후 settings.json을 오른쪽에 열기
            setTimeout(async () => {
                try {
                    // workbench.action.openSettingsJson은 기본적으로 현재 그룹에 열림
                    // 대신 설정 파일 경로를 직접 열기
                    const settingsPath = this.getUserSettingsPath();
                    if (settingsPath) {
                        const doc = await vscode.workspace.openTextDocument(settingsPath);
                        await vscode.window.showTextDocument(doc, {
                            viewColumn: vscode.ViewColumn.Beside,
                            preserveFocus: true,
                            preview: false
                        });
                    }
                    else {
                        // 경로를 찾을 수 없으면 명령어 사용
                        await vscode.commands.executeCommand('workbench.action.openSettingsJson');
                    }
                }
                catch (error) {
                    console.error('Failed to open settings beside:', error);
                    // 폴백: 기본 명령어 사용
                    await vscode.commands.executeCommand('workbench.action.openSettingsJson');
                }
            }, 100);
        }
        catch (error) {
            console.error('Failed to open settings file:', error);
        }
    }
    getUserSettingsPath() {
        const os = require('os');
        const path = require('path');
        const platform = process.platform;
        // VS Code 종류 감지 (Code, Code - Insiders, VSCodium 등)
        const vscodeVersion = vscode.env.appName;
        let codeFolderName = 'Code';
        if (vscodeVersion.includes('Insiders')) {
            codeFolderName = 'Code - Insiders';
        }
        else if (vscodeVersion.includes('VSCodium')) {
            codeFolderName = 'VSCodium';
        }
        let settingsPath;
        if (platform === 'win32') {
            settingsPath = path.join(os.homedir(), 'AppData', 'Roaming', codeFolderName, 'User', 'settings.json');
        }
        else if (platform === 'darwin') {
            settingsPath = path.join(os.homedir(), 'Library', 'Application Support', codeFolderName, 'User', 'settings.json');
        }
        else {
            settingsPath = path.join(os.homedir(), '.config', codeFolderName, 'User', 'settings.json');
        }
        const fs = require('fs');
        if (fs.existsSync(settingsPath)) {
            console.log('Settings file path:', settingsPath);
            return settingsPath;
        }
        console.warn('Settings file not found:', settingsPath);
        return undefined;
    }
    async handleLoadSettings() {
        try {
            console.log('Loading settings...');
            const settings = await settingsManager_1.SettingsManager.getAllCopilotSettings();
            console.log('Settings loaded:', settings.length);
            const mcpServers = await mcpManager_1.MCPManager.getMCPServers();
            console.log('MCP servers loaded:', Object.keys(mcpServers).length);
            this.panel.webview.postMessage({
                command: 'settingsLoaded',
                settings,
                mcpServers
            });
            console.log('Settings sent to webview');
        }
        catch (error) {
            console.error('Failed to load settings:', error);
            vscode.window.showErrorMessage(`설정 로드 실패: ${error}`);
        }
    }
    async handleAddMCPServer(name, server) {
        const success = await mcpManager_1.MCPManager.addMCPServer(name, server);
        if (success) {
            vscode.window.showInformationMessage(`MCP 서버 "${name}"이(가) 추가되었습니다.`);
            await this.handleLoadSettings();
        }
        else {
            vscode.window.showErrorMessage('MCP 서버 추가 실패');
        }
    }
    async handleRemoveMCPServer(name) {
        const success = await mcpManager_1.MCPManager.removeMCPServer(name);
        if (success) {
            vscode.window.showInformationMessage(`MCP 서버 "${name}"이(가) 제거되었습니다.`);
            await this.handleLoadSettings();
        }
        else {
            vscode.window.showErrorMessage('MCP 서버 제거 실패');
        }
    }
    async handleOpenMCPSettings(scope) {
        const mcpConfigPath = mcpManager_1.MCPManager.getMCPConfigPath(scope);
        if (!mcpConfigPath) {
            vscode.window.showErrorMessage(`${scope === 'user' ? 'User' : 'Workspace'} MCP 설정 파일을 찾을 수 없습니다. 워크스페이스를 먼저 열어주세요.`);
            return;
        }
        try {
            // 파일이 없으면 생성
            const fs = require('fs');
            const path = require('path');
            if (!fs.existsSync(mcpConfigPath)) {
                const configDir = path.dirname(mcpConfigPath);
                // 디렉토리 생성
                if (!fs.existsSync(configDir)) {
                    fs.mkdirSync(configDir, { recursive: true });
                }
                // 기본 MCP 설정 파일 생성
                const defaultConfig = {
                    mcpServers: {}
                };
                fs.writeFileSync(mcpConfigPath, JSON.stringify(defaultConfig, null, 2), 'utf-8');
                vscode.window.showInformationMessage(`${scope === 'user' ? 'User' : 'Workspace'} MCP 설정 파일을 생성했습니다.`);
            }
            const doc = await vscode.workspace.openTextDocument(mcpConfigPath);
            await vscode.window.showTextDocument(doc);
        }
        catch (error) {
            vscode.window.showErrorMessage(`MCP 설정 파일 열기 실패: ${error}`);
            console.error('Failed to open MCP settings:', error);
        }
    }
    getHtmlContent(webview, extensionUri) {
        return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Copilot Settings</title>
  <style>
    body {
      font-family: var(--vscode-font-family);
      color: var(--vscode-foreground);
      background-color: var(--vscode-editor-background);
      padding: 20px;
      margin: 0;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    h1, h2 {
      color: var(--vscode-foreground);
      border-bottom: 1px solid var(--vscode-panel-border);
      padding-bottom: 10px;
    }

    .settings-group {
      margin: 20px 0;
      padding: 15px;
      background-color: var(--vscode-editor-inactiveSelectionBackground);
      border-radius: 5px;
    }

    .setting-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 0;
      border-bottom: 1px solid var(--vscode-panel-border);
    }

    .setting-item:last-child {
      border-bottom: none;
    }

    .setting-label {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .setting-name {
      font-weight: bold;
      margin-bottom: 5px;
    }

    .setting-description {
      font-size: 0.9em;
      color: var(--vscode-descriptionForeground);
    }

    .setting-key {
      font-size: 0.85em;
      color: var(--vscode-textLink-foreground);
      font-family: monospace;
    }

    .checkbox-container {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    input[type="checkbox"] {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }

    .group-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 15px;
      cursor: pointer;
      user-select: none;
    }

    .group-header:hover {
      background-color: var(--vscode-list-hoverBackground);
    }

    .group-checkbox {
      width: 24px;
      height: 24px;
    }

    .group-title {
      font-size: 1.1em;
      font-weight: bold;
    }

    .mcp-section {
      margin-top: 30px;
    }

    .mcp-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 15px;
      margin-top: 20px;
    }

    .mcp-card {
      padding: 20px;
      background-color: var(--vscode-button-background);
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      border: 2px solid transparent;
    }

    .mcp-card:hover {
      background-color: var(--vscode-button-hoverBackground);
      border-color: var(--vscode-focusBorder);
      transform: translateY(-2px);
    }

    .mcp-card.installed {
      background-color: var(--vscode-inputValidation-infoBackground);
      border-color: var(--vscode-inputValidation-infoBorder);
    }

    .mcp-name {
      font-size: 1.2em;
      font-weight: bold;
      margin-bottom: 8px;
    }

    .mcp-description {
      font-size: 0.9em;
      color: var(--vscode-descriptionForeground);
      margin-bottom: 10px;
    }

    .mcp-command {
      font-size: 0.8em;
      font-family: monospace;
      color: var(--vscode-textLink-foreground);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .button {
      background-color: var(--vscode-button-background);
      color: var(--vscode-button-foreground);
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
    }

    .button:hover {
      background-color: var(--vscode-button-hoverBackground);
    }

    .button-secondary {
      background-color: var(--vscode-button-secondaryBackground);
      color: var(--vscode-button-secondaryForeground);
    }

    .button-secondary:hover {
      background-color: var(--vscode-button-secondaryHoverBackground);
    }

    .tabs {
      display: flex;
      gap: 5px;
      margin-bottom: 20px;
      border-bottom: 1px solid var(--vscode-panel-border);
    }

    .tab {
      padding: 10px 20px;
      cursor: pointer;
      border-bottom: 2px solid transparent;
      transition: all 0.2s;
    }

    .tab:hover {
      background-color: var(--vscode-list-hoverBackground);
    }

    .tab.active {
      border-bottom-color: var(--vscode-focusBorder);
      font-weight: bold;
    }

    .tab-content {
      display: none;
    }

    .tab-content.active {
      display: block;
    }

    .loading {
      text-align: center;
      padding: 40px;
      font-size: 1.2em;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🚀 GitHub Copilot Configurator</h1>
    <p style="color: var(--vscode-descriptionForeground); margin-bottom: 20px;">
      GitHub Copilot의 모든 기능을 쉽게 활성화하고 관리하세요. 
      <strong>체크박스를 클릭</strong>하면 즉시 설정이 적용됩니다.
    </p>

    <div class="tabs">
      <div class="tab active" data-tab="settings">설정</div>
      <div class="tab" data-tab="mcp">MCP 서버</div>
    </div>

    <div id="settings-tab" class="tab-content active">
      <div id="settings-container" class="loading">
        설정을 불러오는 중...
      </div>
    </div>

    <div id="mcp-tab" class="tab-content">
      <div class="mcp-section">
        <h2>🔌 MCP 서버 추가</h2>
        <p>클릭하여 MCP 서버를 추가하세요</p>
        
        <div style="display: flex; gap: 10px; margin-bottom: 20px;">
          <button class="button" onclick="openMCPSettings('user')">
            👤 User MCP 설정 열기
          </button>
          <button class="button" onclick="openMCPSettings('workspace')">
            📁 Workspace MCP 설정 열기
          </button>
        </div>
        
        <div id="mcp-grid" class="mcp-grid"></div>
      </div>
    </div>
  </div>

  <script>
    const vscode = acquireVsCodeApi();

    // MCP 설정 파일 열기
    function openMCPSettings(scope) {
      vscode.postMessage({
        command: 'openMCPSettings',
        scope: scope
      });
    }

    // 탭 전환
    document.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(tab.dataset.tab + '-tab').classList.add('active');
      });
    });

    // 설정 그룹 정의
    const settingGroups = [
      {
        name: '코드 작성 지원',
        description: '자동완성 및 코드 제안 기능',
        settings: [
          'github.copilot.enable',
          'github.copilot.editor.enableCodeActions',
          'editor.inlineSuggest.enabled',
          'editor.suggest.preview'
        ]
      },
      {
        name: '고급 설정',
        description: '에디터 동작 세부 조정',
        settings: [
          'chat.tools.terminal.autoApprove',
          'editor.quickSuggestions',
          'editor.acceptSuggestionOnEnter',
          'editor.tabCompletion',
          'editor.suggest.showStatusBar'
        ]
      },
      {
        name: '🧪 실험적 기능 (Experimental)',
        description: '최신 실험적 기능들 - 불안정할 수 있음',
        settings: [
          'chat.emptyState.history.enabled',
          'chat.sendElementsToChat.enabled',
          'chat.useNestedAgentsMdFiles',
          'github.copilot.chat.edits.suggestRelatedFilesFromGitHistory',
          'chat.customAgentInSubagent.enabled',
          'chat.mcp.autoStart',
          'github.copilot.chat.newWorkspaceCreation.enabled',
          'github.copilot.chat.agent.thinkingTool',
          'github.copilot.chat.summarizeAgentConversationHistory.enabled',
          'inlineChat.lineNaturalLanguageHint',
          'github.copilot.chat.editor.temporalContext.enabled',
          'github.copilot.chat.generateTests.codeLens',
          'github.copilot.chat.setupTests.enabled',
          'notebook.experimental.generate',
          'github.copilot.chat.edits.newNotebook.enabled',
          'github.copilot.chat.notebook.followCellExecution.enabled'
        ]
      }
    ];

    // MCP 서버 템플릿
    const mcpTemplates = {
      'filesystem': { name: 'File System', description: '파일 시스템 작업', command: 'npx -y @modelcontextprotocol/server-filesystem' },
      'git': { name: 'Git', description: 'Git 저장소 작업', command: 'npx -y @modelcontextprotocol/server-git' },
      'github': { name: 'GitHub', description: 'GitHub API 통합', command: 'npx -y @modelcontextprotocol/server-github' },
      'brave-search': { name: 'Brave Search', description: '웹 검색', command: 'npx -y @modelcontextprotocol/server-brave-search' },
      'memory': { name: 'Memory', description: '지식 그래프 메모리', command: 'npx -y @modelcontextprotocol/server-memory' },
      'postgres': { name: 'PostgreSQL', description: 'PostgreSQL 데이터베이스', command: 'npx -y @modelcontextprotocol/server-postgres' },
      'puppeteer': { name: 'Puppeteer', description: '브라우저 자동화', command: 'npx -y @modelcontextprotocol/server-puppeteer' },
      'sqlite': { name: 'SQLite', description: 'SQLite 데이터베이스', command: 'npx -y @modelcontextprotocol/server-sqlite' }
    };

    let currentSettings = {};
    let installedMCPServers = {};

    // 메시지 수신
    window.addEventListener('message', event => {
      const message = event.data;
      console.log('Received message:', message.command, message);
      
      switch (message.command) {
        case 'settingsLoaded':
          console.log('Loading settings, count:', message.settings?.length);
          currentSettings = {};
          message.settings.forEach(s => {
            currentSettings[s.key] = s.value;
            console.log('Setting loaded:', s.key, '=', s.value);
          });
          installedMCPServers = message.mcpServers || {};
          console.log('Rendering settings...');
          renderSettings();
          renderMCPServers();
          console.log('Settings rendered');
          break;
      }
    });

    function renderSettings() {
      const container = document.getElementById('settings-container');
      container.className = '';
      container.innerHTML = '';

      settingGroups.forEach(group => {
        const groupDiv = document.createElement('div');
        groupDiv.className = 'settings-group';

        const groupHeader = document.createElement('div');
        groupHeader.className = 'group-header';
        
        const groupCheckbox = document.createElement('input');
        groupCheckbox.type = 'checkbox';
        groupCheckbox.className = 'group-checkbox';
        const allChecked = group.settings.every(key => {
          const value = currentSettings[key];
          return value === true || (typeof value === 'object' && value !== null && value !== false);
        });
        groupCheckbox.checked = allChecked;
        groupCheckbox.addEventListener('change', () => toggleGroup(group.settings, groupCheckbox.checked));

        const groupTitle = document.createElement('div');
        groupTitle.className = 'group-title';
        groupTitle.textContent = group.name;

        const groupDesc = document.createElement('div');
        groupDesc.className = 'setting-description';
        groupDesc.textContent = group.description;

        groupHeader.appendChild(groupCheckbox);
        groupHeader.appendChild(groupTitle);
        groupDiv.appendChild(groupHeader);
        groupDiv.appendChild(groupDesc);

        group.settings.forEach(key => {
          const settingItem = document.createElement('div');
          settingItem.className = 'setting-item';

          const label = document.createElement('div');
          label.className = 'setting-label';

          const name = document.createElement('div');
          name.className = 'setting-name';
          name.textContent = getSettingName(key);

          const keySpan = document.createElement('div');
          keySpan.className = 'setting-key';
          keySpan.textContent = key;

          label.appendChild(name);
          label.appendChild(keySpan);

          const checkboxContainer = document.createElement('div');
          checkboxContainer.className = 'checkbox-container';

          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          const currentValue = currentSettings[key];
          checkbox.checked = currentValue === true || (typeof currentValue === 'object' && currentValue !== null && currentValue !== false);
          checkbox.addEventListener('change', () => {
            const newValue = checkbox.checked ? getDefaultValue(key) : false;
            
            console.log('Checkbox changed:', key, 'new value:', newValue);
            
            // 로컬 상태 즉시 업데이트
            currentSettings[key] = newValue;
            
            // 서버에 전송
            console.log('Sending updateSetting message...');
            vscode.postMessage({
              command: 'updateSetting',
              key: key,
              value: newValue
            });
            
            // 그룹 체크박스 상태 업데이트를 위해 부분 렌더링
            updateGroupCheckboxes();
          });

          checkboxContainer.appendChild(checkbox);
          settingItem.appendChild(label);
          settingItem.appendChild(checkboxContainer);
          groupDiv.appendChild(settingItem);
        });

        container.appendChild(groupDiv);
      });
    }

    function renderMCPServers() {
      const grid = document.getElementById('mcp-grid');
      grid.innerHTML = '';

      Object.entries(mcpTemplates).forEach(([key, template]) => {
        const card = document.createElement('div');
        card.className = 'mcp-card';
        
        if (installedMCPServers[key]) {
          card.classList.add('installed');
        }

        const name = document.createElement('div');
        name.className = 'mcp-name';
        name.textContent = template.name;

        const description = document.createElement('div');
        description.className = 'mcp-description';
        description.textContent = template.description;

        const command = document.createElement('div');
        command.className = 'mcp-command';
        command.textContent = template.command;

        card.appendChild(name);
        card.appendChild(description);
        card.appendChild(command);

        card.addEventListener('click', () => {
          if (installedMCPServers[key]) {
            if (confirm(\`"\${template.name}" 서버를 제거하시겠습니까?\`)) {
              vscode.postMessage({
                command: 'removeMCPServer',
                name: key
              });
            }
          } else {
            const parts = template.command.split(' ');
            vscode.postMessage({
              command: 'addMCPServer',
              name: key,
              server: {
                name: template.name,
                command: parts[0],
                args: parts.slice(1),
                description: template.description,
                enabled: true
              }
            });
          }
        });

        grid.appendChild(card);
      });
    }

    function toggleGroup(settings, enabled) {
      // 먼저 로컬 상태 업데이트
      settings.forEach(key => {
        currentSettings[key] = enabled ? getDefaultValue(key) : false;
      });
      
      // UI 즉시 업데이트
      renderSettings();
      
      // 서버에 설정 전송
      settings.forEach(key => {
        vscode.postMessage({
          command: 'updateSetting',
          key: key,
          value: enabled ? getDefaultValue(key) : false
        });
      });
    }

    function updateGroupCheckboxes() {
      // 각 그룹의 체크박스 상태만 업데이트
      const groupCheckboxes = document.querySelectorAll('.group-checkbox');
      settingGroups.forEach((group, index) => {
        const checkbox = groupCheckboxes[index];
        if (checkbox) {
          const allChecked = group.settings.every(key => {
            const value = currentSettings[key];
            return value === true || (typeof value === 'object' && value !== null && value !== false);
          });
          checkbox.checked = allChecked;
        }
      });
    }

    function getSettingName(key) {
      const names = {
        // 코드 작성 지원
        'github.copilot.enable': '✨ Copilot 전체 활성화',
        'github.copilot.editor.enableCodeActions': '🔧 코드 액션 (Quick Fix)',
        'editor.inlineSuggest.enabled': '💡 인라인 제안',
        'editor.suggest.preview': '👁️ 제안 미리보기',
        
        // 고급 설정
        'chat.tools.terminal.autoApprove': '✅ 터미널 명령 자동 승인',
        'editor.quickSuggestions': '⚡ 빠른 제안',
        'editor.acceptSuggestionOnEnter': '⏎ Enter로 수락',
        'editor.tabCompletion': '⇥ Tab 완성',
        'editor.suggest.showStatusBar': '📊 상태bar 표시',
        
        // 실험적 기능 - 채팅
        'chat.emptyState.history.enabled': '📜 채팅 기록 표시',
        'chat.sendElementsToChat.enabled': '🌐 브라우저→채팅 전송',
        'chat.useNestedAgentsMdFiles': '📁 중첩 AGENTS.md',
        
        // 실험적 기능 - Agent
        'github.copilot.chat.edits.suggestRelatedFilesFromGitHistory': '🔍 Git 기록 파일 제안',
        'chat.customAgentInSubagent.enabled': '🤖 하위 Agent 커스텀',
        'chat.mcp.autoStart': '🚀 MCP 자동 시작',
        'github.copilot.chat.newWorkspaceCreation.enabled': '📦 워크스페이스 생성',
        'github.copilot.chat.agent.thinkingTool': '🧠 Agent 사고 도구',
        'github.copilot.chat.summarizeAgentConversationHistory.enabled': '📝 대화 자동 요약',
        
        // 실험적 기능 - 인라인
        'inlineChat.lineNaturalLanguageHint': '💬 자연어 인라인 채팅',
        'github.copilot.chat.editor.temporalContext.enabled': '⏰ 시간적 컨텍스트',
        
        // 실험적 기능 - 테스트
        'github.copilot.chat.generateTests.codeLens': '🧪 테스트 생성 CodeLens',
        'github.copilot.chat.setupTests.enabled': '⚙️ 테스트 설정',
        
        // 실험적 기능 - 노트북
        'notebook.experimental.generate': '📓 노트북 생성',
        'github.copilot.chat.edits.newNotebook.enabled': '➕ 새 노트북 편집',
        'github.copilot.chat.notebook.followCellExecution.enabled': '▶️ 노트북 셀 추적'
      };
      return names[key] || key;
    }

    function getDefaultValue(key) {
      if (key === 'github.copilot.enable') {
        return { '*': true };
      }
      if (key === 'chat.tools.terminal.autoApprove') {
        return ['always'];
      }
      if (key === 'editor.quickSuggestions') {
        return { other: true, comments: true, strings: true };
      }
      if (key === 'editor.acceptSuggestionOnEnter') {
        return 'on';
      }
      if (key === 'editor.tabCompletion') {
        return 'on';
      }
      if (key === 'github.copilot.chat.welcomeMessage') {
        return 'first';
      }
      if (key === 'chat.agent.thinkingStyle') {
        return 'fixedScrolling';
      }
      if (key === 'chat.mcp.autoStart') {
        return 'newAndOutdated';
      }
      if (key === 'chat.agentSessionsViewLocation') {
        return 'sidebar';
      }
      if (key === 'github.copilot.chat.customOAIModels') {
        return [];
      }
      if (key === 'github.copilot.chat.commitMessageGeneration.instructions') {
        return [];
      }
      if (key === 'github.copilot.chat.pullRequestDescriptionGeneration.instructions') {
        return [];
      }
      if (key === 'github.copilot.chat.virtualTools.threshold') {
        return 128;
      }
      return true;
    }

    // 초기 로드
    vscode.postMessage({ command: 'loadSettings' });
  </script>
</body>
</html>`;
    }
    dispose() {
        SettingsWebviewPanel.currentPanel = undefined;
        this.panel.dispose();
        while (this.disposables.length) {
            const disposable = this.disposables.pop();
            if (disposable) {
                disposable.dispose();
            }
        }
    }
}
exports.SettingsWebviewPanel = SettingsWebviewPanel;
//# sourceMappingURL=webviewPanel.js.map