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
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const settingsManager_1 = require("./settingsManager");
const mcpManager_1 = require("./mcpManager");
const profileManager_1 = require("./profileManager");
const webviewPanel_1 = require("./webviewPanel");
const guideParser_1 = require("./guideParser");
const treeViewProvider_1 = require("./treeViewProvider");
// 다국어 지원
function getLocaleString(key) {
    const locale = vscode.env.language.toLowerCase();
    const isKorean = locale.startsWith('ko') || locale.includes('kr') || locale === 'ko-kr' || locale === 'kokr';
    const translations = {
        'openSettings': { ko: '설정 열기', en: 'Open Settings' },
        'mcpUser': { ko: 'MCP 사용자 설정', en: 'MCP User Settings' },
        'mcpWorkspace': { ko: 'MCP 작업공간 설정', en: 'MCP Workspace Settings' },
        'quickEnable': { ko: '빠른 활성화', en: 'Quick Enable' },
        'applyProfile': { ko: '프로필 적용', en: 'Apply Profile' },
        'applyGuide': { ko: '가이드에서 적용', en: 'Apply from Guide' },
        'saveProfile': { ko: '프로필 저장', en: 'Save Profile' },
        'manageMcp': { ko: 'MCP 관리', en: 'Manage MCP' },
        'showSettings': { ko: '설정 보기', en: 'Show Settings' },
        'restoreBackup': { ko: '백업 복원', en: 'Restore Backup' }
    };
    return translations[key] ? (isKorean ? translations[key].ko : translations[key].en) : key;
}
// 미리 정의된 프로필들
const profiles = [
    {
        name: '🚀 전체 활성화 (Full Enabled)',
        description: '모든 GitHub Copilot 기능을 활성화합니다',
        settings: {
            'github.copilot.enable': {
                '*': true
            },
            'github.copilot.editor.enableAutoCompletions': true,
            'github.copilot.editor.enableCodeActions': true,
            'github.copilot.chat.enabled': true,
            'github.copilot.chat.welcomeMessage': 'first',
            'github.copilot.inlineSuggest.enable': true,
            'editor.inlineSuggest.enabled': true,
            'editor.suggest.preview': true,
            'editor.quickSuggestions': {
                'other': true,
                'comments': true,
                'strings': true
            }
        }
    },
    {
        name: '⚡ 추천 설정 (Recommended)',
        description: '일반적으로 권장되는 균형잡힌 설정입니다',
        settings: {
            'github.copilot.enable': {
                '*': true
            },
            'github.copilot.editor.enableAutoCompletions': true,
            'github.copilot.editor.enableCodeActions': true,
            'github.copilot.chat.enabled': true,
            'github.copilot.inlineSuggest.enable': true,
            'editor.inlineSuggest.enabled': true,
            'editor.quickSuggestions': {
                'other': true,
                'comments': false,
                'strings': false
            }
        }
    },
    {
        name: '🎯 최소 설정 (Minimal)',
        description: '기본적인 자동완성만 활성화합니다',
        settings: {
            'github.copilot.enable': {
                '*': true
            },
            'github.copilot.editor.enableAutoCompletions': true,
            'github.copilot.inlineSuggest.enable': true,
            'editor.inlineSuggest.enabled': true
        }
    },
    {
        name: '💬 채팅 중심 (Chat Focused)',
        description: 'Copilot Chat 기능을 중심으로 활성화합니다',
        settings: {
            'github.copilot.enable': {
                '*': true
            },
            'github.copilot.chat.enabled': true,
            'github.copilot.chat.welcomeMessage': 'always',
            'github.copilot.editor.enableAutoCompletions': false,
            'github.copilot.inlineSuggest.enable': false
        }
    },
    {
        name: '🔧 개발자 모드 (Developer)',
        description: '고급 기능 및 실험적 기능을 포함합니다',
        settings: {
            'github.copilot.enable': {
                '*': true
            },
            'github.copilot.editor.enableAutoCompletions': true,
            'github.copilot.editor.enableCodeActions': true,
            'github.copilot.chat.enabled': true,
            'github.copilot.inlineSuggest.enable': true,
            'editor.inlineSuggest.enabled': true,
            'editor.suggest.preview': true,
            'editor.suggest.showStatusBar': true,
            'editor.quickSuggestions': {
                'other': true,
                'comments': true,
                'strings': true
            },
            'editor.acceptSuggestionOnEnter': 'on',
            'editor.tabCompletion': 'on'
        }
    }
];
function activate(context) {
    console.log('Copilot Configurator is now active!');
    const profileManager = new profileManager_1.ProfileManager(context);
    // TreeView Provider 등록
    const treeDataProvider = new treeViewProvider_1.CopilotConfiguratorProvider();
    const treeView = vscode.window.createTreeView('copilotConfiguratorView', {
        treeDataProvider: treeDataProvider
    });
    context.subscriptions.push(treeView);
    // Open Settings UI 명령 (새로운 Webview UI)
    let openSettingsUICommand = vscode.commands.registerCommand('copilotConfigurator.openSettingsUI', () => {
        webviewPanel_1.SettingsWebviewPanel.createOrShow(context.extensionUri);
    });
    // Apply Profile 명령 등록
    let applyProfileCommand = vscode.commands.registerCommand('copilotConfigurator.applyProfile', async () => {
        // 기본 프로필 + 사용자 정의 프로필 결합
        const userProfiles = await profileManager.getUserProfiles();
        const allProfiles = [...profiles, ...userProfiles];
        // 프로필 선택
        const selected = await vscode.window.showQuickPick(allProfiles.map(p => ({
            label: p.name,
            description: p.description,
            profile: p
        })), {
            placeHolder: '적용할 GitHub Copilot 프로필을 선택하세요'
        });
        if (!selected) {
            return;
        }
        // 확인 메시지
        const confirm = await vscode.window.showInformationMessage(`"${selected.profile.name}" 프로필을 적용하시겠습니까?`, '적용', '취소');
        if (confirm !== '적용') {
            return;
        }
        // 백업 생성
        await profileManager.backupCurrentSettings(selected.profile.name);
        // 설정 적용
        const result = await settingsManager_1.SettingsManager.updateSettings(selected.profile.settings);
        // 결과 메시지
        if (result.failed === 0) {
            vscode.window.showInformationMessage(`✅ "${selected.profile.name}" 프로필이 성공적으로 적용되었습니다! (${result.success}개 설정)`);
        }
        else {
            vscode.window.showWarningMessage(`⚠️ 프로필 적용 완료: ${result.success}개 성공, ${result.failed}개 실패`);
        }
    });
    // Preview Profile 명령 등록
    let previewProfileCommand = vscode.commands.registerCommand('copilotConfigurator.previewProfile', async () => {
        // 프로필 선택
        const selected = await vscode.window.showQuickPick(profiles.map(p => ({
            label: p.name,
            description: p.description,
            profile: p
        })), {
            placeHolder: '미리보기할 프로필을 선택하세요'
        });
        if (!selected) {
            return;
        }
        // 새 문서에 JSON 표시
        const doc = await vscode.workspace.openTextDocument({
            content: JSON.stringify(selected.profile.settings, null, 2),
            language: 'json'
        });
        await vscode.window.showTextDocument(doc, {
            preview: true,
            viewColumn: vscode.ViewColumn.Beside
        });
        vscode.window.showInformationMessage(`📋 "${selected.profile.name}" 프로필 설정을 확인하세요`);
    });
    // Quick Enable 명령 추가 (원클릭 활성화)
    let quickEnableCommand = vscode.commands.registerCommand('copilotConfigurator.quickEnable', async () => {
        const config = vscode.workspace.getConfiguration();
        // 핵심 설정만 빠르게 활성화
        const quickSettings = {
            'github.copilot.enable': { '*': true },
            'github.copilot.editor.enableAutoCompletions': true,
            'github.copilot.chat.enabled': true,
            'github.copilot.inlineSuggest.enable': true,
            'editor.inlineSuggest.enabled': true
        };
        let appliedCount = 0;
        for (const [key, value] of Object.entries(quickSettings)) {
            try {
                await config.update(key, value, vscode.ConfigurationTarget.Global);
                appliedCount++;
            }
            catch (error) {
                console.error(`Failed to update ${key}:`, error);
            }
        }
        vscode.window.showInformationMessage(`🚀 GitHub Copilot이 활성화되었습니다! (${appliedCount}개 설정)`);
    });
    // Current Settings 명령 추가 (현재 설정 확인)
    let currentSettingsCommand = vscode.commands.registerCommand('copilotConfigurator.showCurrentSettings', async () => {
        const settings = await settingsManager_1.SettingsManager.getAllCopilotSettings();
        const settingsObj = {};
        settings.forEach(s => {
            settingsObj[s.key] = s.value;
        });
        const doc = await vscode.workspace.openTextDocument({
            content: JSON.stringify(settingsObj, null, 2),
            language: 'json'
        });
        await vscode.window.showTextDocument(doc, {
            preview: true,
            viewColumn: vscode.ViewColumn.Beside
        });
        vscode.window.showInformationMessage('📊 현재 GitHub Copilot 설정을 확인하세요');
    });
    // Save Current as Profile 명령 추가
    let saveCurrentProfileCommand = vscode.commands.registerCommand('copilotConfigurator.saveCurrentAsProfile', async () => {
        const name = await vscode.window.showInputBox({
            prompt: '프로필 이름을 입력하세요',
            placeHolder: '예: 내 커스텀 설정'
        });
        if (!name) {
            return;
        }
        const description = await vscode.window.showInputBox({
            prompt: '프로필 설명을 입력하세요 (선택사항)',
            placeHolder: '예: Python 개발용 최적 설정'
        });
        const settings = await settingsManager_1.SettingsManager.getAllCopilotSettings();
        const settingsObj = {};
        settings.forEach(s => {
            settingsObj[s.key] = s.value;
        });
        const profile = {
            name,
            description: description || '',
            settings: settingsObj,
            isUserDefined: true
        };
        const success = await profileManager.saveUserProfile(profile);
        if (success) {
            vscode.window.showInformationMessage(`✅ 프로필 "${name}"이(가) 저장되었습니다!`);
        }
        else {
            vscode.window.showErrorMessage('프로필 저장 실패');
        }
    });
    // Export Profile 명령
    let exportProfileCommand = vscode.commands.registerCommand('copilotConfigurator.exportProfile', async () => {
        const userProfiles = await profileManager.getUserProfiles();
        const allProfiles = [...profiles, ...userProfiles];
        const selected = await vscode.window.showQuickPick(allProfiles.map(p => ({
            label: p.name,
            description: p.description,
            profile: p
        })), {
            placeHolder: '내보낼 프로필을 선택하세요'
        });
        if (selected) {
            await profileManager.exportProfile(selected.profile);
        }
    });
    // Import Profile 명령
    let importProfileCommand = vscode.commands.registerCommand('copilotConfigurator.importProfile', async () => {
        await profileManager.importProfile();
    });
    // Compare Profiles 명령
    let compareProfilesCommand = vscode.commands.registerCommand('copilotConfigurator.compareProfiles', async () => {
        const userProfiles = await profileManager.getUserProfiles();
        const allProfiles = [...profiles, ...userProfiles];
        const profile1 = await vscode.window.showQuickPick(allProfiles.map(p => ({
            label: p.name,
            description: p.description,
            profile: p
        })), {
            placeHolder: '첫 번째 프로필을 선택하세요'
        });
        if (!profile1) {
            return;
        }
        const profile2 = await vscode.window.showQuickPick(allProfiles.map(p => ({
            label: p.name,
            description: p.description,
            profile: p
        })), {
            placeHolder: '두 번째 프로필을 선택하세요'
        });
        if (!profile2) {
            return;
        }
        const comparison = settingsManager_1.SettingsManager.compareSettings(profile1.profile.settings, profile2.profile.settings);
        const resultText = `# 프로필 비교: ${profile1.profile.name} vs ${profile2.profile.name}

## 추가된 설정 (${comparison.added.length})
${comparison.added.map(k => `- ${k}`).join('\n') || '없음'}

## 제거된 설정 (${comparison.removed.length})
${comparison.removed.map(k => `- ${k}`).join('\n') || '없음'}

## 변경된 설정 (${comparison.changed.length})
${comparison.changed.map(c => `### ${c.key}
- 이전: \`${JSON.stringify(c.oldValue)}\`
- 이후: \`${JSON.stringify(c.newValue)}\`
`).join('\n') || '없음'}
`;
        const doc = await vscode.workspace.openTextDocument({
            content: resultText,
            language: 'markdown'
        });
        await vscode.window.showTextDocument(doc, {
            preview: true,
            viewColumn: vscode.ViewColumn.Beside
        });
    });
    // Restore Backup 명령
    let restoreBackupCommand = vscode.commands.registerCommand('copilotConfigurator.restoreBackup', async () => {
        const backups = await profileManager.getBackups();
        if (backups.length === 0) {
            vscode.window.showInformationMessage('백업이 없습니다.');
            return;
        }
        const selected = await vscode.window.showQuickPick(backups.map(b => ({
            label: b.profileName,
            description: new Date(b.timestamp).toLocaleString(),
            backupId: b.id
        })), {
            placeHolder: '복원할 백업을 선택하세요'
        });
        if (selected) {
            await profileManager.restoreBackup(selected.backupId);
        }
    });
    // Manage MCP Servers 명령
    let manageMCPCommand = vscode.commands.registerCommand('copilotConfigurator.manageMCP', async () => {
        const servers = await mcpManager_1.MCPManager.getMCPServers();
        const templates = mcpManager_1.MCPManager.getServerTemplates();
        const options = [
            { label: '$(add) MCP 서버 추가', action: 'add' },
            { label: '$(list-unordered) 설치된 서버 보기', action: 'list' },
            { label: '$(trash) 서버 제거', action: 'remove' }
        ];
        const selected = await vscode.window.showQuickPick(options, {
            placeHolder: 'MCP 관리 작업을 선택하세요'
        });
        if (!selected) {
            return;
        }
        if (selected.action === 'add') {
            const templateKeys = Object.keys(templates);
            const selectedTemplate = await vscode.window.showQuickPick(templateKeys.map(key => ({
                label: templates[key].name,
                description: templates[key].description,
                key
            })), {
                placeHolder: '추가할 MCP 서버를 선택하세요'
            });
            if (selectedTemplate) {
                const server = templates[selectedTemplate.key];
                const success = await mcpManager_1.MCPManager.addMCPServer(selectedTemplate.key, server);
                if (success) {
                    vscode.window.showInformationMessage(`✅ MCP 서버 "${server.name}"이(가) 추가되었습니다!`);
                }
                else {
                    vscode.window.showErrorMessage('MCP 서버 추가 실패');
                }
            }
        }
        else if (selected.action === 'list') {
            const serverList = Object.entries(servers)
                .map(([key, server]) => `### ${server.name || key}\n- Command: \`${server.command}\`\n- Args: ${JSON.stringify(server.args || [])}\n`)
                .join('\n');
            const doc = await vscode.workspace.openTextDocument({
                content: `# 설치된 MCP 서버\n\n${serverList || '설치된 서버가 없습니다.'}`,
                language: 'markdown'
            });
            await vscode.window.showTextDocument(doc, { preview: true });
        }
        else if (selected.action === 'remove') {
            const serverKeys = Object.keys(servers);
            if (serverKeys.length === 0) {
                vscode.window.showInformationMessage('제거할 서버가 없습니다.');
                return;
            }
            const selectedServer = await vscode.window.showQuickPick(serverKeys.map(key => ({
                label: servers[key].name || key,
                description: servers[key].description,
                key
            })), {
                placeHolder: '제거할 MCP 서버를 선택하세요'
            });
            if (selectedServer) {
                const success = await mcpManager_1.MCPManager.removeMCPServer(selectedServer.key);
                if (success) {
                    vscode.window.showInformationMessage(`✅ MCP 서버 "${selectedServer.label}"이(가) 제거되었습니다!`);
                }
                else {
                    vscode.window.showErrorMessage('MCP 서버 제거 실패');
                }
            }
        }
    });
    // Apply Settings from Guide 명령 (새로운 기능!)
    let applyFromGuideCommand = vscode.commands.registerCommand('copilotConfigurator.applyFromGuide', async () => {
        const guidePath = path.join(context.extensionPath, 'COPILOT_SETTINGS_GUIDE.md');
        const guideContent = await guideParser_1.SettingsGuideParser.readGuideFile(guidePath);
        if (!guideContent) {
            vscode.window.showErrorMessage('설정 가이드 파일을 찾을 수 없습니다.');
            return;
        }
        const { profiles } = guideParser_1.SettingsGuideParser.parseSettingsFromMarkdown(guideContent);
        const profileOptions = [
            { label: '🎓 초급 사용자', description: '기본 기능만 활성화', profile: 'beginner' },
            { label: '⚡ 중급 사용자 (추천)', description: '균형잡힌 설정', profile: 'intermediate' },
            { label: '🚀 고급 사용자', description: '모든 기능 활성화', profile: 'advanced' },
            { label: '🔧 전체 설정', description: '가이드의 모든 설정 적용', profile: 'all' }
        ];
        const selected = await vscode.window.showQuickPick(profileOptions, {
            placeHolder: '적용할 설정 프로필을 선택하세요'
        });
        if (!selected) {
            return;
        }
        // 백업 생성
        await profileManager.backupCurrentSettings(`Guide: ${selected.label}`);
        // 설정 적용
        const result = await guideParser_1.SettingsGuideParser.applySettingsFromGuide(guideContent, selected.profile);
        if (result.failed === 0) {
            vscode.window.showInformationMessage(`✅ "${selected.label}" 설정이 성공적으로 적용되었습니다! (${result.success}개 설정)\n\n💡 일부 설정은 VS Code 재시작 후 적용됩니다.`, 'VS Code 재시작').then(choice => {
                if (choice === 'VS Code 재시작') {
                    vscode.commands.executeCommand('workbench.action.reloadWindow');
                }
            });
        }
        else {
            vscode.window.showWarningMessage(`⚠️ 설정 적용 완료: ${result.success}개 성공, ${result.failed}개 실패`);
        }
    });
    // Open MCP User Settings 명령
    let openMCPUserSettingsCommand = vscode.commands.registerCommand('copilotConfigurator.openMCPUserSettings', async () => {
        const configPath = mcpManager_1.MCPManager.getMCPConfigPath('user');
        if (!configPath) {
            vscode.window.showErrorMessage('MCP 사용자 설정 파일 경로를 찾을 수 없습니다.');
            return;
        }
        try {
            const doc = await vscode.workspace.openTextDocument(configPath);
            await vscode.window.showTextDocument(doc);
        }
        catch (error) {
            vscode.window.showErrorMessage(`MCP 사용자 설정 파일을 열 수 없습니다: ${configPath}`);
        }
    });
    // Open MCP Workspace Settings 명령
    let openMCPWorkspaceSettingsCommand = vscode.commands.registerCommand('copilotConfigurator.openMCPWorkspaceSettings', async () => {
        const configPath = mcpManager_1.MCPManager.getMCPConfigPath('workspace');
        if (!configPath) {
            vscode.window.showErrorMessage('MCP 작업공간 설정 파일 경로를 찾을 수 없습니다.');
            return;
        }
        try {
            const doc = await vscode.workspace.openTextDocument(configPath);
            await vscode.window.showTextDocument(doc);
        }
        catch (error) {
            vscode.window.showErrorMessage(`MCP 작업공간 설정 파일을 열 수 없습니다: ${configPath}`);
        }
    });
    // Test Guide Settings 명령 (테스트용)
    let testGuideCommand = vscode.commands.registerCommand('copilotConfigurator.testGuide', async () => {
        const guidePath = path.join(context.extensionPath, 'COPILOT_SETTINGS_GUIDE.md');
        const guideContent = await guideParser_1.SettingsGuideParser.readGuideFile(guidePath);
        if (!guideContent) {
            vscode.window.showErrorMessage('설정 가이드 파일을 찾을 수 없습니다.');
            return;
        }
        const { settings, mcpServers, profiles } = guideParser_1.SettingsGuideParser.parseSettingsFromMarkdown(guideContent);
        const checklist = guideParser_1.SettingsGuideParser.extractChecklistSettings(guideContent);
        const report = `# 가이드 파일 분석 결과

## 📊 통계
- 추출된 설정: ${settings.size}개
- MCP 서버: ${mcpServers.size}개
- 프로필: ${profiles.size}개
- 체크리스트 항목: ${checklist.length}개

## 🔧 추출된 설정
${Array.from(settings.entries()).map(([key, value]) => `- \`${key}\`: ${JSON.stringify(value)}`).join('\n')}

## 🔌 MCP 서버
${Array.from(mcpServers.entries()).map(([key, server]) => `- **${key}**: ${server.description || 'N/A'}`).join('\n')}

## 📋 프로필
${Array.from(profiles.entries()).map(([name, settings]) => `- **${name}**: ${Object.keys(settings).length}개 설정`).join('\n')}

## ✅ 체크리스트
${checklist.map(item => `- [ ] ${item}`).join('\n')}

## 🧪 테스트 결과
모든 섹션이 성공적으로 파싱되었습니다!
`;
        const doc = await vscode.workspace.openTextDocument({
            content: report,
            language: 'markdown'
        });
        await vscode.window.showTextDocument(doc, { preview: true });
        vscode.window.showInformationMessage('✅ 가이드 파일 테스트 완료!');
    });
    context.subscriptions.push(openSettingsUICommand, applyProfileCommand, previewProfileCommand, quickEnableCommand, currentSettingsCommand, saveCurrentProfileCommand, exportProfileCommand, importProfileCommand, compareProfilesCommand, restoreBackupCommand, manageMCPCommand, applyFromGuideCommand, testGuideCommand, openMCPUserSettingsCommand, openMCPWorkspaceSettingsCommand);
}
function deactivate() {
    console.log('Copilot Configurator deactivated');
}
//# sourceMappingURL=extension.js.map