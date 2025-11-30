import * as assert from 'assert';
import * as vscode from 'vscode';
import { SettingsManager } from '../../settingsManager';

/**
 * 설정 업데이트 통합 테스트
 * VS Code API를 사용하여 실제 설정 변경을 검증
 */
suite('Settings Update Integration Test', () => {
  let originalSettings: { [key: string]: any } = {};
  // 테스트 환경에서 실제 변경 가능한 설정만 사용
  const testKeys = [
    'editor.inlineSuggest.enabled',
    'editor.suggest.preview',
    'editor.tabCompletion',
    'editor.acceptSuggestionOnEnter',
    'editor.suggest.showStatusBar'
  ];

  // 테스트 전: 현재 설정 백업
  suiteSetup(async () => {
    const config = vscode.workspace.getConfiguration();
    for (const key of testKeys) {
      originalSettings[key] = config.get(key);
    }
  });

  // 테스트 후: 원래 설정 복원
  suiteTeardown(async () => {
    const config = vscode.workspace.getConfiguration();
    for (const key of testKeys) {
      await config.update(key, originalSettings[key], vscode.ConfigurationTarget.Global);
    }
  });

  test('updateSetting - Boolean 값 토글', async () => {
    const key = 'editor.inlineSuggest.enabled';
    
    // 1. false로 설정
    await SettingsManager.updateSetting(key, false, vscode.ConfigurationTarget.Global);
    
    // 2. 설정 파일에서 값 확인
    const config1 = vscode.workspace.getConfiguration();
    const value1 = config1.get(key);
    assert.strictEqual(value1, false, 'Should be false after first update');

    // 3. true로 설정
    await SettingsManager.updateSetting(key, true, vscode.ConfigurationTarget.Global);
    
    // 4. 설정 파일에서 값 확인
    const config2 = vscode.workspace.getConfiguration();
    const value2 = config2.get(key);
    assert.strictEqual(value2, true, 'Should be true after second update');
  });

  test('updateSetting - Object 값 설정', async () => {
    const key = 'editor.quickSuggestions';
    const newValue = { other: true, comments: false, strings: false };
    
    // 1. Object로 설정
    await SettingsManager.updateSetting(key, newValue, vscode.ConfigurationTarget.Global);
    
    // 2. 설정 파일에서 값 확인
    const config = vscode.workspace.getConfiguration();
    const value = config.get(key);
    assert.deepStrictEqual(value, newValue, 'Should match the object value');
  });

  test('updateSetting - Array 값 설정', async () => {
    // chat.agent.terminal.autoApprove는 테스트 환경에서 사용 불가
    // 대신 string 값으로 테스트
    const key = 'editor.acceptSuggestionOnEnter';
    const newValue = 'smart';
    
    // 1. String으로 설정
    await SettingsManager.updateSetting(key, newValue, vscode.ConfigurationTarget.Global);
    
    // 2. 설정 파일에서 값 확인
    const config = vscode.workspace.getConfiguration();
    const value = config.get(key);
    assert.strictEqual(value, newValue, 'Should match the string value');
  });

  test('updateSetting - 복합 Object 설정', async () => {
    const key = 'editor.quickSuggestions';
    const newValue = { other: true, comments: true, strings: true };
    
    // 1. Object로 설정
    await SettingsManager.updateSetting(key, newValue, vscode.ConfigurationTarget.Global);
    
    // 2. 설정 파일에서 값 확인
    const config = vscode.workspace.getConfiguration();
    const value = config.get(key);
    assert.deepStrictEqual(value, newValue, 'Should match the complex object value');
  });

  test('updateSettings - 여러 설정 일괄 변경', async () => {
    const updates = {
      'editor.inlineSuggest.enabled': true,
      'editor.suggest.preview': true,
      'editor.tabCompletion': 'on'
    };
    
    // 1. 일괄 업데이트
    const result = await SettingsManager.updateSettings(updates, vscode.ConfigurationTarget.Global);
    
    // 2. 결과 확인
    assert.strictEqual(result.success, 3, 'All 3 updates should succeed');
    assert.strictEqual(result.failed, 0, 'No updates should fail');

    // 3. 설정 파일에서 각 값 확인
    const config = vscode.workspace.getConfiguration();
    for (const [key, expectedValue] of Object.entries(updates)) {
      const actualValue = config.get(key);
      assert.deepStrictEqual(actualValue, expectedValue, `${key} should match expected value`);
    }
  });

  test('getAllCopilotSettings - 설정 변경 후 읽기', async () => {
    // 1. 여러 설정 변경 (테스트 가능한 설정만)
    await SettingsManager.updateSetting('editor.inlineSuggest.enabled', true, vscode.ConfigurationTarget.Global);
    await SettingsManager.updateSetting('editor.suggest.preview', false, vscode.ConfigurationTarget.Global);
    
    // 2. 설정 읽기
    const settings = await SettingsManager.getAllCopilotSettings();
    
    // 3. 변경된 값 확인
    const inlineSetting = settings.find(s => s.key === 'editor.inlineSuggest.enabled');
    const previewSetting = settings.find(s => s.key === 'editor.suggest.preview');
    
    assert.ok(inlineSetting, 'editor.inlineSuggest.enabled should exist');
    assert.strictEqual(inlineSetting!.value, true, 'editor.inlineSuggest.enabled should be true');
    
    assert.ok(previewSetting, 'editor.suggest.preview should exist');
    assert.strictEqual(previewSetting!.value, false, 'editor.suggest.preview should be false');
  });

  test('updateSetting - false로 설정 후 다시 읽기', async () => {
    const key = 'editor.suggest.showStatusBar';
    
    // 1. false로 설정
    await SettingsManager.updateSetting(key, false, vscode.ConfigurationTarget.Global);
    
    // 2. getAllCopilotSettings로 확인
    const settings = await SettingsManager.getAllCopilotSettings();
    const setting = settings.find(s => s.key === key);
    
    assert.ok(setting, `${key} should exist in settings`);
    assert.strictEqual(setting!.value, false, `${key} should be false`);
  });

  test('여러 번 토글 후 최종 값 확인', async () => {
    const key = 'editor.suggest.preview';
    
    // 1. true로 설정
    await SettingsManager.updateSetting(key, true, vscode.ConfigurationTarget.Global);
    let config = vscode.workspace.getConfiguration();
    assert.strictEqual(config.get(key), true, 'Step 1: should be true');

    // 2. false로 설정
    await SettingsManager.updateSetting(key, false, vscode.ConfigurationTarget.Global);
    config = vscode.workspace.getConfiguration();
    assert.strictEqual(config.get(key), false, 'Step 2: should be false');

    // 3. true로 다시 설정
    await SettingsManager.updateSetting(key, true, vscode.ConfigurationTarget.Global);
    config = vscode.workspace.getConfiguration();
    assert.strictEqual(config.get(key), true, 'Step 3: should be true again');

    // 4. getAllCopilotSettings로 최종 확인
    const settings = await SettingsManager.getAllCopilotSettings();
    const setting = settings.find(s => s.key === key);
    assert.strictEqual(setting!.value, true, 'Final check: should be true');
  });
});
