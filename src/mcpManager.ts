import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import { MCPConfig, MCPServer } from './types';

/**
 * MCP (Model Context Protocol) 설정 관리
 */
export class MCPManager {
  /**
   * MCP 설정 파일 경로 가져오기
   */
  static getMCPConfigPath(scope: 'user' | 'workspace' = 'user'): string | null {
    if (scope === 'workspace') {
      const workspaceFolders = vscode.workspace.workspaceFolders;
      if (!workspaceFolders || workspaceFolders.length === 0) {
        return null;
      }
      return path.join(workspaceFolders[0].uri.fsPath, '.vscode', 'mcp.json');
    }
    
    // User scope - 플랫폼별 경로
    const platform = os.platform();
    let basePath: string;
    
    if (platform === 'darwin') {
      // macOS
      basePath = path.join(os.homedir(), 'Library', 'Application Support');
    } else if (platform === 'win32') {
      // Windows
      basePath = process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming');
    } else {
      // Linux
      basePath = process.env.XDG_CONFIG_HOME || path.join(os.homedir(), '.config');
    }
    
    // VS Code 설정 경로
    return path.join(basePath, 'Code', 'User', 'globalStorage', 'saoudrizwan.claude-dev', 'settings', 'cline_mcp_settings.json');
  }

  /**
   * MCP 설정 읽기
   */
  static async readMCPConfig(): Promise<MCPConfig | null> {
    try {
      const configPath = this.getMCPConfigPath('user');
      
      if (!configPath || !fs.existsSync(configPath)) {
        return { mcpServers: {} };
      }

      const content = fs.readFileSync(configPath, 'utf-8');
      return JSON.parse(content) as MCPConfig;
    } catch (error) {
      console.error('Failed to read MCP config:', error);
      return null;
    }
  }

  /**
   * MCP 설정 저장
   */
  static async saveMCPConfig(config: MCPConfig): Promise<boolean> {
    try {
      const configPath = this.getMCPConfigPath('user');
      
      if (!configPath) {
        return false;
      }
      
      const configDir = path.dirname(configPath);

      // 디렉토리 생성
      if (!fs.existsSync(configDir)) {
        fs.mkdirSync(configDir, { recursive: true });
      }

      fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf-8');
      return true;
    } catch (error) {
      console.error('Failed to save MCP config:', error);
      return false;
    }
  }

  /**
   * MCP 서버 추가
   */
  static async addMCPServer(serverName: string, server: MCPServer): Promise<boolean> {
    try {
      const config = await this.readMCPConfig();
      if (!config) {
        return false;
      }

      config.mcpServers[serverName] = server;
      return await this.saveMCPConfig(config);
    } catch (error) {
      console.error('Failed to add MCP server:', error);
      return false;
    }
  }

  /**
   * MCP 서버 제거
   */
  static async removeMCPServer(serverName: string): Promise<boolean> {
    try {
      const config = await this.readMCPConfig();
      if (!config) {
        return false;
      }

      delete config.mcpServers[serverName];
      return await this.saveMCPConfig(config);
    } catch (error) {
      console.error('Failed to remove MCP server:', error);
      return false;
    }
  }

  /**
   * MCP 서버 목록 가져오기
   */
  static async getMCPServers(): Promise<{ [key: string]: MCPServer }> {
    const config = await this.readMCPConfig();
    return config?.mcpServers || {};
  }

  /**
   * 사전 정의된 MCP 서버 템플릿
   */
  static getServerTemplates(): { [key: string]: MCPServer } {
    return {
      'filesystem': {
        name: 'File System',
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-filesystem', process.cwd()],
        description: '파일 시스템 작업',
        enabled: true
      },
      'git': {
        name: 'Git',
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-git'],
        description: 'Git 저장소 작업',
        enabled: true
      },
      'github': {
        name: 'GitHub',
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-github'],
        env: {
          'GITHUB_PERSONAL_ACCESS_TOKEN': '<your token here>'
        },
        description: 'GitHub API 통합',
        enabled: true
      },
      'brave-search': {
        name: 'Brave Search',
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-brave-search'],
        env: {
          'BRAVE_API_KEY': '<your api key here>'
        },
        description: '웹 검색',
        enabled: true
      },
      'memory': {
        name: 'Memory',
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-memory'],
        description: '지식 그래프 메모리',
        enabled: true
      },
      'postgres': {
        name: 'PostgreSQL',
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-postgres'],
        env: {
          'POSTGRES_CONNECTION_STRING': 'postgresql://localhost/mydb'
        },
        description: 'PostgreSQL 데이터베이스',
        enabled: true
      },
      'puppeteer': {
        name: 'Puppeteer',
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-puppeteer'],
        description: '브라우저 자동화',
        enabled: true
      },
      'sqlite': {
        name: 'SQLite',
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-sqlite'],
        description: 'SQLite 데이터베이스',
        enabled: true
      }
    };
  }
}
