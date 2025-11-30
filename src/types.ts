// 타입 정의

export interface CopilotProfile {
  name: string;
  description: string;
  settings: { [key: string]: any };
  category?: string;
  isUserDefined?: boolean;
}

export interface SettingInfo {
  key: string;
  value: any;
  defaultValue?: any;
  scope: 'user' | 'workspace' | 'default';
  description?: string;
  type?: string;
}

export interface MCPServer {
  name: string;
  command: string;
  args?: string[];
  env?: { [key: string]: string };
  description?: string;
  enabled?: boolean;
}

export interface MCPConfig {
  mcpServers: { [key: string]: MCPServer };
}

export interface SettingGroup {
  name: string;
  description: string;
  settings: string[];
  children?: SettingGroup[];
}

export interface BackupInfo {
  id: string;
  timestamp: number;
  profileName: string;
  settings: { [key: string]: any };
}

export interface ProfileComparison {
  added: string[];
  removed: string[];
  changed: Array<{
    key: string;
    oldValue: any;
    newValue: any;
  }>;
}
