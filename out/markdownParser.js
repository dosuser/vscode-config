"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MarkdownParser = void 0;
/**
 * 마크다운 파싱 유틸리티
 */
class MarkdownParser {
    /**
     * 마크다운에서 MCP 서버 정보 추출
     */
    static parseMCPServers(markdown) {
        const servers = [];
        const lines = markdown.split('\n');
        let currentCategory = '';
        let currentServer = null;
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            // 카테고리 헤딩
            if (line.startsWith('###')) {
                currentCategory = line.replace(/^###\s*/, '').trim();
                currentServer = null;
            }
            // 서버 이름
            if (line.startsWith('- **Name**:')) {
                if (currentServer) {
                    servers.push(currentServer);
                }
                currentServer = {
                    name: line.replace(/- \*\*Name\*\*:\s*/, '').trim(),
                    description: '',
                    command: '',
                    category: currentCategory
                };
            }
            // 설명
            if (currentServer && line.startsWith('- **Description**:')) {
                currentServer.description = line.replace(/- \*\*Description\*\*:\s*/, '').trim();
            }
            // 명령어
            if (currentServer && line.startsWith('- **Command**:')) {
                currentServer.command = line.replace(/- \*\*Command\*\*:\s*/, '').trim();
            }
        }
        // 마지막 서버 추가
        if (currentServer) {
            servers.push(currentServer);
        }
        return servers;
    }
    /**
     * 마크다운에서 설정 그룹 추출
     */
    static parseSettingGroups(markdown) {
        const groups = [];
        const lines = markdown.split('\n');
        let currentGroup = null;
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            // 그룹 헤딩
            if (line.startsWith('##') && !line.startsWith('###')) {
                if (currentGroup) {
                    groups.push(currentGroup);
                }
                currentGroup = {
                    name: line.replace(/^##\s*/, '').trim(),
                    description: '',
                    settings: []
                };
            }
            // 설정 항목
            if (currentGroup && line.startsWith('- ')) {
                const match = line.match(/- (.+?)\s*\(([^)]+)\)/);
                if (match) {
                    currentGroup.settings.push({
                        name: match[1].trim(),
                        key: match[2].trim(),
                        description: match[1].trim()
                    });
                }
                else {
                    // 키가 없는 경우
                    const settingName = line.replace(/^-\s*/, '').trim();
                    if (settingName) {
                        currentGroup.settings.push({
                            name: settingName,
                            key: this.inferSettingKey(settingName),
                            description: settingName
                        });
                    }
                }
            }
        }
        // 마지막 그룹 추가
        if (currentGroup) {
            groups.push(currentGroup);
        }
        return groups;
    }
    /**
     * 설정 이름에서 키 추론
     */
    static inferSettingKey(name) {
        const lowerName = name.toLowerCase();
        if (lowerName.includes('auto completion') || lowerName.includes('자동완성')) {
            return 'github.copilot.editor.enableAutoCompletions';
        }
        if (lowerName.includes('inline suggest') || lowerName.includes('인라인 제안')) {
            return 'github.copilot.inlineSuggest.enable';
        }
        if (lowerName.includes('code action') || lowerName.includes('코드 액션')) {
            return 'github.copilot.editor.enableCodeActions';
        }
        if (lowerName.includes('chat') || lowerName.includes('채팅')) {
            return 'github.copilot.chat.enabled';
        }
        if (lowerName.includes('welcome message') || lowerName.includes('환영 메시지')) {
            return 'github.copilot.chat.welcomeMessage';
        }
        return 'github.copilot.enable';
    }
    /**
     * VS Code 문서에서 설정 정보 추출
     */
    static parseVSCodeSettings(html) {
        const settings = [];
        // 간단한 패턴 매칭 (실제로는 더 복잡한 파싱이 필요할 수 있음)
        const codeBlocks = html.match(/`github\.copilot\.[^`]+`/g) || [];
        for (const block of codeBlocks) {
            const key = block.replace(/`/g, '');
            settings.push({
                key,
                description: '',
                type: 'boolean',
                defaultValue: true
            });
        }
        return settings;
    }
}
exports.MarkdownParser = MarkdownParser;
//# sourceMappingURL=markdownParser.js.map