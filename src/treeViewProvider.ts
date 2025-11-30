import * as vscode from 'vscode';

// 다국어 지원
function getLocaleString(key: string): string {
  const locale = vscode.env.language.toLowerCase();
  const isKorean = locale.startsWith('ko') || locale.includes('kr') || locale === 'ko-kr' || locale === 'kokr';
  
  const translations: { [key: string]: { ko: string; en: string } } = {
    'openSettings': { ko: '설정 열기', en: 'Open Settings' },
    'mcpUser': { ko: 'MCP 사용자 설정', en: 'MCP User Settings' },
    'mcpWorkspace': { ko: 'MCP 작업공간 설정', en: 'MCP Workspace Settings' },
    'quickEnable': { ko: '빠른 활성화', en: 'Quick Enable' },
    'applyProfile': { ko: '프로필 적용', en: 'Apply Profile' },
    'applyGuide': { ko: '가이드에서 적용', en: 'Apply from Guide' },
    'saveProfile': { ko: '프로필 저장', en: 'Save Profile' },
    'manageMcp': { ko: 'MCP 관리', en: 'Manage MCP' },
    'showSettings': { ko: '설정 보기', en: 'Show Settings' },
    'restoreBackup': { ko: '백업 복원', en: 'Restore Backup' },
    'openSettingsDesc': { ko: '설정 UI 열기', en: 'Open Settings UI' },
    'mcpUserDesc': { ko: 'MCP User 설정 파일 열기', en: 'Open MCP User Settings File' },
    'mcpWorkspaceDesc': { ko: 'MCP Workspace 설정 파일 열기', en: 'Open MCP Workspace Settings File' },
    'quickEnableDesc': { ko: '원클릭 활성화', en: 'One-click Enable' },
    'applyProfileDesc': { ko: '프로필 적용', en: 'Apply Profile' },
    'applyGuideDesc': { ko: '가이드에서 설정 적용', en: 'Apply Settings from Guide' },
    'saveProfileDesc': { ko: '현재 설정 저장', en: 'Save Current Settings' },
    'manageMcpDesc': { ko: 'MCP 서버 관리', en: 'Manage MCP Servers' },
    'showSettingsDesc': { ko: '현재 설정 보기', en: 'Show Current Settings' },
    'restoreBackupDesc': { ko: '백업 복원', en: 'Restore Backup' }
  };
  
  return translations[key] ? (isKorean ? translations[key].ko : translations[key].en) : key;
}

export class CopilotConfiguratorProvider implements vscode.TreeDataProvider<TreeItem> {
  private _onDidChangeTreeData: vscode.EventEmitter<TreeItem | undefined | null | void> = new vscode.EventEmitter<TreeItem | undefined | null | void>();
  readonly onDidChangeTreeData: vscode.Event<TreeItem | undefined | null | void> = this._onDidChangeTreeData.event;

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  getTreeItem(element: TreeItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: TreeItem): Thenable<TreeItem[]> {
    if (!element) {
      // Root level items
      return Promise.resolve([
        new TreeItem(
          `⚙️ ${getLocaleString('openSettings')}`,
          'copilotConfigurator.openSettingsUI',
          vscode.TreeItemCollapsibleState.None,
          getLocaleString('openSettingsDesc')
        ),
        new TreeItem(
          `👤 ${getLocaleString('mcpUser')}`,
          'copilotConfigurator.openMCPUserSettings',
          vscode.TreeItemCollapsibleState.None,
          getLocaleString('mcpUserDesc')
        ),
        new TreeItem(
          `📁 ${getLocaleString('mcpWorkspace')}`,
          'copilotConfigurator.openMCPWorkspaceSettings',
          vscode.TreeItemCollapsibleState.None,
          getLocaleString('mcpWorkspaceDesc')
        ),
        new TreeItem(
          `🚀 ${getLocaleString('quickEnable')}`,
          'copilotConfigurator.quickEnable',
          vscode.TreeItemCollapsibleState.None,
          getLocaleString('quickEnableDesc')
        ),
        new TreeItem(
          `📋 ${getLocaleString('applyProfile')}`,
          'copilotConfigurator.applyProfile',
          vscode.TreeItemCollapsibleState.None,
          getLocaleString('applyProfileDesc')
        ),
        new TreeItem(
          `📖 ${getLocaleString('applyGuide')}`,
          'copilotConfigurator.applyFromGuide',
          vscode.TreeItemCollapsibleState.None,
          getLocaleString('applyGuideDesc')
        ),
        new TreeItem(
          `💾 ${getLocaleString('saveProfile')}`,
          'copilotConfigurator.saveCurrentAsProfile',
          vscode.TreeItemCollapsibleState.None,
          getLocaleString('saveProfileDesc')
        ),
        new TreeItem(
          `🔌 ${getLocaleString('manageMcp')}`,
          'copilotConfigurator.manageMCP',
          vscode.TreeItemCollapsibleState.None,
          getLocaleString('manageMcpDesc')
        ),
        new TreeItem(
          `📊 ${getLocaleString('showSettings')}`,
          'copilotConfigurator.showCurrentSettings',
          vscode.TreeItemCollapsibleState.None,
          getLocaleString('showSettingsDesc')
        ),
        new TreeItem(
          `🔙 ${getLocaleString('restoreBackup')}`,
          'copilotConfigurator.restoreBackup',
          vscode.TreeItemCollapsibleState.None,
          getLocaleString('restoreBackupDesc')
        )
      ]);
    }
    return Promise.resolve([]);
  }
}

class TreeItem extends vscode.TreeItem {
  constructor(
    public readonly label: string,
    public readonly commandId: string,
    public readonly collapsibleState: vscode.TreeItemCollapsibleState,
    public readonly tooltip: string
  ) {
    super(label, collapsibleState);
    this.tooltip = tooltip;
    this.command = {
      command: commandId,
      title: label,
      arguments: []
    };
  }
}
