import * as assert from 'assert';
import { MCPManager } from '../../mcpManager';

suite('MCPManager Test Suite', () => {
  test('getServerTemplates - 템플릿 목록 확인', () => {
    const templates = MCPManager.getServerTemplates();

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
    const templates = MCPManager.getServerTemplates();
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
    const templates = MCPManager.getServerTemplates();
    const github = templates.github;

    assert.ok(github.env);
    assert.strictEqual(github.env.GITHUB_PERSONAL_ACCESS_TOKEN, '<your token here>');
  });

  test('getServerTemplates - brave-search 템플릿', () => {
    const templates = MCPManager.getServerTemplates();
    const brave = templates['brave-search'];

    assert.strictEqual(brave.name, 'Brave Search');
    assert.ok(brave.env);
    assert.strictEqual(brave.env.BRAVE_API_KEY, '<your api key here>');
  });

  test('getServerTemplates - postgres 템플릿', () => {
    const templates = MCPManager.getServerTemplates();
    const postgres = templates.postgres;

    assert.strictEqual(postgres.name, 'PostgreSQL');
    assert.ok(postgres.env);
    assert.strictEqual(postgres.env.POSTGRES_CONNECTION_STRING, 'postgresql://localhost/mydb');
  });

  test('getServerTemplates - 모든 템플릿 활성화 상태', () => {
    const templates = MCPManager.getServerTemplates();

    Object.values(templates).forEach(template => {
      assert.strictEqual(template.enabled, true);
    });
  });

  test('getServerTemplates - 모든 템플릿 command 확인', () => {
    const templates = MCPManager.getServerTemplates();

    Object.values(templates).forEach(template => {
      assert.strictEqual(template.command, 'npx');
      assert.ok(Array.isArray(template.args));
      assert.ok(template.args.length > 0);
    });
  });
});
