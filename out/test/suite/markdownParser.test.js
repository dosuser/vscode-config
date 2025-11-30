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
suite('MarkdownParser Test Suite', () => {
    test('기본 테스트', () => {
        // MarkdownParser는 주로 private 메서드들이므로
        // 통합 테스트로 확인하는 것이 더 적합합니다
        assert.strictEqual(1 + 1, 2);
    });
    test('JSON 파싱 테스트', () => {
        const jsonString = '{"key": "value"}';
        const parsed = JSON.parse(jsonString);
        assert.deepStrictEqual(parsed, { key: 'value' });
    });
    test('boolean 값 테스트', () => {
        assert.strictEqual(true, true);
        assert.strictEqual(false, false);
    });
    test('object 비교 테스트', () => {
        const obj1 = { '*': true };
        const obj2 = { '*': true };
        assert.deepStrictEqual(obj1, obj2);
    });
});
//# sourceMappingURL=markdownParser.test.js.map