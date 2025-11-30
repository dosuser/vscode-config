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
const assert = __importStar(require("assert"));
const settingsManager_1 = require("../../settingsManager");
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
        const result = settingsManager_1.SettingsManager.compareSettings(settings1, settings2);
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
        const result = settingsManager_1.SettingsManager.compareSettings(settings1, settings2);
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
        const result = settingsManager_1.SettingsManager.compareSettings(settings1, settings2);
        assert.strictEqual(result.removed.length, 2);
        assert.ok(result.removed.includes('editor.tabCompletion'));
        assert.ok(result.removed.includes('editor.suggest.preview'));
    });
});
//# sourceMappingURL=settingsManager.test.js.map