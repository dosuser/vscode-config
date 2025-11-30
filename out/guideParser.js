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
exports.SettingsGuideParser = void 0;
const vscode = __importStar(require("vscode"));
const fs = __importStar(require("fs"));
/**
 * 설정 가이드 파서 - 마크다운에서 설정 추출
 */
class SettingsGuideParser {
    /**
     * 마크다운 파일에서 모든 설정 추출
     */
    static parseSettingsFromMarkdown(markdownContent) {
        const settings = new Map();
        const mcpServers = new Map();
        const profiles = new Map();
        const lines = markdownContent.split('\n');
        let currentSection = '';
        let currentName = '';
        let currentKey = '';
        let currentValue = null;
        let currentDescription = '';
        let currentCommand = '';
        let currentEnv = '';
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            // 섹션 감지
            if (line.startsWith('## ')) {
                currentSection = line.replace(/^##\s*/, '').replace(/\s*{#.*}$/, '');
            }
            // MCP 서버 섹션
            if (currentSection.includes('MCP') || currentSection.includes('Model Context Protocol')) {
                if (line.startsWith('### ') && !line.includes('Server')) {
                    currentName = line.replace(/^###\s*/, '');
                }
                if (line.startsWith('**Name**:')) {
                    const serverKey = line.replace(/\*\*Name\*\*:\s*/, '').trim();
                    if (!mcpServers.has(serverKey)) {
                        mcpServers.set(serverKey, {});
                    }
                    currentKey = serverKey;
                }
                if (line.startsWith('**Description**:') && currentKey) {
                    currentDescription = line.replace(/\*\*Description\*\*:\s*/, '').trim();
                    const server = mcpServers.get(currentKey) || {};
                    server.description = currentDescription;
                    mcpServers.set(currentKey, server);
                }
                if (line.startsWith('**Command**:') && currentKey) {
                    currentCommand = line.replace(/\*\*Command\*\*:\s*/, '').trim().replace(/`/g, '');
                    const server = mcpServers.get(currentKey) || {};
                    const parts = currentCommand.split(' ');
                    server.command = parts[0];
                    server.args = parts.slice(1);
                    mcpServers.set(currentKey, server);
                }
                if (line.startsWith('**Environment**:') && currentKey) {
                    currentEnv = line.replace(/\*\*Environment\*\*:\s*/, '').trim().replace(/`/g, '');
                    const server = mcpServers.get(currentKey) || {};
                    if (!server.env) {
                        server.env = {};
                    }
                    server.env[currentEnv] = '<your value here>';
                    mcpServers.set(currentKey, server);
                }
            }
            // 프로필 섹션
            if (line.includes('추천 설정 조합') || line.includes('초급 사용자') || line.includes('중급 사용자') || line.includes('고급 사용자')) {
                let profileName = '';
                if (line.includes('초급')) {
                    profileName = 'beginner';
                }
                if (line.includes('중급')) {
                    profileName = 'intermediate';
                }
                if (line.includes('고급')) {
                    profileName = 'advanced';
                }
                if (profileName && i + 1 < lines.length) {
                    // JSON 블록 찾기
                    let jsonStart = i + 1;
                    while (jsonStart < lines.length && !lines[jsonStart].includes('```json')) {
                        jsonStart++;
                    }
                    if (jsonStart < lines.length) {
                        let jsonEnd = jsonStart + 1;
                        while (jsonEnd < lines.length && !lines[jsonEnd].includes('```')) {
                            jsonEnd++;
                        }
                        if (jsonEnd < lines.length) {
                            const jsonContent = lines.slice(jsonStart + 1, jsonEnd).join('\n');
                            try {
                                const profileSettings = JSON.parse(jsonContent);
                                profiles.set(profileName, profileSettings);
                            }
                            catch (e) {
                                console.error('Failed to parse profile JSON:', e);
                            }
                        }
                    }
                }
            }
            // 일반 설정 추출
            if (!currentSection.includes('MCP') && !line.includes('추천 설정')) {
                if (line.startsWith('**Key**:')) {
                    currentKey = line.replace(/\*\*Key\*\*:\s*/, '').trim().replace(/`/g, '');
                }
                if (line.startsWith('**Value**:') && currentKey) {
                    const valueStr = line.replace(/\*\*Value\*\*:\s*/, '').trim().replace(/`/g, '');
                    try {
                        // JSON 파싱 시도
                        currentValue = JSON.parse(valueStr);
                    }
                    catch (e) {
                        // 문자열로 처리
                        if (valueStr === 'true') {
                            currentValue = true;
                        }
                        else if (valueStr === 'false') {
                            currentValue = false;
                        }
                        else if (!isNaN(Number(valueStr))) {
                            currentValue = Number(valueStr);
                        }
                        else {
                            currentValue = valueStr.replace(/^["']|["']$/g, '');
                        }
                    }
                }
                if (line.startsWith('**Description**:') && currentKey && currentValue !== null) {
                    currentDescription = line.replace(/\*\*Description\*\*:\s*/, '').trim();
                    settings.set(currentKey, currentValue);
                    // 다음 설정을 위해 초기화
                    currentKey = '';
                    currentValue = null;
                }
            }
        }
        return { settings, mcpServers, profiles };
    }
    /**
     * 가이드 파일 읽기
     */
    static async readGuideFile(filePath) {
        try {
            if (fs.existsSync(filePath)) {
                return fs.readFileSync(filePath, 'utf-8');
            }
            return null;
        }
        catch (error) {
            console.error('Failed to read guide file:', error);
            return null;
        }
    }
    /**
     * 설정 적용
     */
    static async applySettingsFromGuide(markdownContent, profileType) {
        const { settings, profiles } = this.parseSettingsFromMarkdown(markdownContent);
        const config = vscode.workspace.getConfiguration();
        let success = 0;
        let failed = 0;
        // 프로필이 지정된 경우
        if (profileType && profileType !== 'all') {
            const profileSettings = profiles.get(profileType);
            if (profileSettings) {
                for (const [key, value] of Object.entries(profileSettings)) {
                    try {
                        await config.update(key, value, vscode.ConfigurationTarget.Global);
                        success++;
                    }
                    catch (error) {
                        console.error(`Failed to update ${key}:`, error);
                        failed++;
                    }
                }
            }
        }
        else if (profileType === 'all') {
            // 모든 설정 적용
            for (const [key, value] of settings) {
                try {
                    await config.update(key, value, vscode.ConfigurationTarget.Global);
                    success++;
                }
                catch (error) {
                    console.error(`Failed to update ${key}:`, error);
                    failed++;
                }
            }
        }
        return { success, failed };
    }
    /**
     * 체크리스트에서 필수 설정 추출
     */
    static extractChecklistSettings(markdownContent) {
        const checklistSettings = [];
        const lines = markdownContent.split('\n');
        for (const line of lines) {
            if (line.trim().startsWith('- [ ] `') || line.trim().startsWith('- [x] `')) {
                const match = line.match(/`([^`]+)`/);
                if (match && match[1]) {
                    checklistSettings.push(match[1]);
                }
            }
        }
        return checklistSettings;
    }
}
exports.SettingsGuideParser = SettingsGuideParser;
//# sourceMappingURL=guideParser.js.map