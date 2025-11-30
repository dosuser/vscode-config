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
const mcpManager_1 = require("../../mcpManager");
suite('MCPManager Test Suite', () => {
    test('getServerTemplates - 템플릿 목록 확인', () => {
        const templates = mcpManager_1.MCPManager.getServerTemplates();
        assert.ok(templates);
        assert.ok(templates.filesystem);
        assert.ok(templates.git);
        assert.ok(templates.github);
        assert.ok(templates['brave-search']);
        assert.ok(templates.memory);
        assert.ok(templates.postgres);
        assert.ok(templates.puppeteer);
        assert.ok(templates.sqlite);
    });
    test('getServerTemplates - filesystem 템플릿 구조', () => {
        const templates = mcpManager_1.MCPManager.getServerTemplates();
        const fs = templates.filesystem;
        assert.strictEqual(fs.name, 'File System');
        assert.strictEqual(fs.description, '파일 시스템 작업');
        assert.strictEqual(fs.command, 'npx');
        assert.ok(Array.isArray(fs.args));
        assert.ok(fs.args.includes('-y'));
        assert.ok(fs.args.includes('@modelcontextprotocol/server-filesystem'));
        assert.strictEqual(fs.enabled, true);
    });
    test('getServerTemplates - github 템플릿 환경변수', () => {
        const templates = mcpManager_1.MCPManager.getServerTemplates();
        const github = templates.github;
        assert.ok(github.env);
        assert.strictEqual(github.env.GITHUB_PERSONAL_ACCESS_TOKEN, '<your token here>');
    });
    test('getServerTemplates - brave-search 템플릿', () => {
        const templates = mcpManager_1.MCPManager.getServerTemplates();
        const brave = templates['brave-search'];
        assert.strictEqual(brave.name, 'Brave Search');
        assert.ok(brave.env);
        assert.strictEqual(brave.env.BRAVE_API_KEY, '<your api key here>');
    });
    test('getServerTemplates - postgres 템플릿', () => {
        const templates = mcpManager_1.MCPManager.getServerTemplates();
        const postgres = templates.postgres;
        assert.strictEqual(postgres.name, 'PostgreSQL');
        assert.ok(postgres.env);
        assert.strictEqual(postgres.env.POSTGRES_CONNECTION_STRING, 'postgresql://localhost/mydb');
    });
    test('getServerTemplates - 모든 템플릿 활성화 상태', () => {
        const templates = mcpManager_1.MCPManager.getServerTemplates();
        Object.values(templates).forEach(template => {
            assert.strictEqual(template.enabled, true);
        });
    });
    test('getServerTemplates - 모든 템플릿 command 확인', () => {
        const templates = mcpManager_1.MCPManager.getServerTemplates();
        Object.values(templates).forEach(template => {
            assert.strictEqual(template.command, 'npx');
            assert.ok(Array.isArray(template.args));
            assert.ok(template.args.length > 0);
        });
    });
});
//# sourceMappingURL=mcpManager.test.js.map