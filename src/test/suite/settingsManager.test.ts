import * as assert from 'assert';
import { SettingsManager } from '../../settingsManager';

suite('SettingsManager Test Suite', () => {
  test('compareSettings - 설정 비교 테스트', () => {
    const settings1 = {
      'github.copilot.enable': { '*': true },
      'editor.tabCompletion': 'on'
    };

    const settings2 = {
      'github.copilot.enable': { '*': true },
      'editor.tabCompletion': 'off',
      'editor.suggest.preview': true
    };

    const result = SettingsManager.compareSettings(settings1, settings2);

    assert.strictEqual(result.added.length, 1);
    assert.strictEqual(result.added[0], 'editor.suggest.preview');
    assert.strictEqual(result.removed.length, 0);
    assert.strictEqual(result.changed.length, 1);
    assert.strictEqual(result.changed[0].key, 'editor.tabCompletion');
  });

  test('compareSettings - 동일한 설정', () => {
    const settings1 = {
      'github.copilot.enable': { '*': true },
      'editor.tabCompletion': 'on'
    };

    const settings2 = {
      'github.copilot.enable': { '*': true },
      'editor.tabCompletion': 'on'
    };

    const result = SettingsManager.compareSettings(settings1, settings2);

    assert.strictEqual(result.added.length, 0);
    assert.strictEqual(result.removed.length, 0);
    assert.strictEqual(result.changed.length, 0);
  });

  test('compareSettings - 설정 제거', () => {
    const settings1 = {
      'github.copilot.enable': { '*': true },
      'editor.tabCompletion': 'on',
      'editor.suggest.preview': true
    };

    const settings2 = {
      'github.copilot.enable': { '*': true }
    };

    const result = SettingsManager.compareSettings(settings1, settings2);

    assert.strictEqual(result.removed.length, 2);
    assert.ok(result.removed.includes('editor.tabCompletion'));
    assert.ok(result.removed.includes('editor.suggest.preview'));
  });
});
