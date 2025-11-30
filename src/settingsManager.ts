import * as vscode from 'vscode';
import { SettingInfo } from './types';

/**
 * VS Code 설정 관리 유틸리티
 */
export class SettingsManager {
  /**
   * 모든 GitHub Copilot 관련 설정 읽기
   */
  static async getAllCopilotSettings(): Promise<SettingInfo[]> {
    const config = vscode.workspace.getConfiguration();
    const settings: SettingInfo[] = [];

    const copilotKeys = [
      'github.copilot.enable',
      'github.copilot.editor.enableCodeActions',
      'chat.tools.terminal.autoApprove',
      'editor.inlineSuggest.enabled',
      'editor.suggest.preview',
      'editor.quickSuggestions',
      'editor.acceptSuggestionOnEnter',
      'editor.tabCompletion',
      'editor.suggest.showStatusBar'
    ];

    for (const key of copilotKeys) {
      const inspect = config.inspect(key);
      if (inspect) {
        settings.push({
          key,
          value: config.get(key),
          defaultValue: inspect.defaultValue,
          scope: this.getScope(inspect),
          description: await this.getSettingDescription(key),
          type: typeof inspect.defaultValue
        });
      }
    }

    return settings;
  }

  /**
   * 특정 설정의 스코프 확인
   */
  private static getScope(inspect: any): 'user' | 'workspace' | 'default' {
    if (inspect.workspaceValue !== undefined) {
      return 'workspace';
    } else if (inspect.globalValue !== undefined) {
      return 'user';
    }
    return 'default';
  }

  /**
   * 설정 설명 가져오기
   */
  private static async getSettingDescription(key: string): Promise<string> {
    const descriptions: { [key: string]: string } = {
      'github.copilot.enable': 'GitHub Copilot 활성화 (모든 언어 허용)',
      'github.copilot.editor.enableCodeActions': '코드 액션 활성화',
      'chat.tools.terminal.autoApprove': '터미널 명령 자동 승인 (항상 허용)',
      'editor.inlineSuggest.enabled': '에디터 인라인 제안 활성화',
      'editor.suggest.preview': '제안 미리보기',
      'editor.quickSuggestions': '빠른 제안 설정',
      'editor.acceptSuggestionOnEnter': 'Enter로 제안 수락',
      'editor.tabCompletion': 'Tab 완성',
      'editor.suggest.showStatusBar': '상태바에 제안 표시'
    };

    return descriptions[key] || key;
  }

  /**
   * 설정 업데이트
   */
  static async updateSetting(
    key: string,
    value: any,
    target: vscode.ConfigurationTarget = vscode.ConfigurationTarget.Global
  ): Promise<void> {
    const config = vscode.workspace.getConfiguration();
    console.log(`Updating setting: ${key} = ${JSON.stringify(value)} to ${target === vscode.ConfigurationTarget.Global ? 'User (Global)' : target === vscode.ConfigurationTarget.Workspace ? 'Workspace' : 'WorkspaceFolder'}`);
    await config.update(key, value, target);
    
    // 업데이트 후 확인
    const inspect = config.inspect(key);
    console.log(`After update - globalValue: ${JSON.stringify(inspect?.globalValue)}, workspaceValue: ${JSON.stringify(inspect?.workspaceValue)}`);
  }

  /**
   * 여러 설정 일괄 업데이트
   */
  static async updateSettings(
    settings: { [key: string]: any },
    target: vscode.ConfigurationTarget = vscode.ConfigurationTarget.Global
  ): Promise<{ success: number; failed: number }> {
    const config = vscode.workspace.getConfiguration();
    let success = 0;
    let failed = 0;

    for (const [key, value] of Object.entries(settings)) {
      try {
        await config.update(key, value, target);
        success++;
      } catch (error) {
        console.error(`Failed to update ${key}:`, error);
        failed++;
      }
    }

    return { success, failed };
  }

  /**
   * 설정 비교
   */
  static compareSettings(
    settings1: { [key: string]: any },
    settings2: { [key: string]: any }
  ): {
    added: string[];
    removed: string[];
    changed: Array<{ key: string; oldValue: any; newValue: any }>;
  } {
    const keys1 = Object.keys(settings1);
    const keys2 = Object.keys(settings2);

    const added = keys2.filter(k => !keys1.includes(k));
    const removed = keys1.filter(k => !keys2.includes(k));
    const changed: Array<{ key: string; oldValue: any; newValue: any }> = [];

    for (const key of keys1.filter(k => keys2.includes(k))) {
      if (JSON.stringify(settings1[key]) !== JSON.stringify(settings2[key])) {
        changed.push({
          key,
          oldValue: settings1[key],
          newValue: settings2[key]
        });
      }
    }

    return { added, removed, changed };
  }
}
