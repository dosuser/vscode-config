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
exports.ProfileManager = void 0;
const vscode = __importStar(require("vscode"));
/**
 * 프로필 관리
 */
class ProfileManager {
    constructor(context) {
        this.context = context;
    }
    /**
     * 사용자 정의 프로필 저장
     */
    async saveUserProfile(profile) {
        try {
            const profiles = await this.getUserProfiles();
            profiles.push({ ...profile, isUserDefined: true });
            await this.context.globalState.update(ProfileManager.STORAGE_KEY, profiles);
            return true;
        }
        catch (error) {
            console.error('Failed to save user profile:', error);
            return false;
        }
    }
    /**
     * 사용자 정의 프로필 목록 가져오기
     */
    async getUserProfiles() {
        return this.context.globalState.get(ProfileManager.STORAGE_KEY, []);
    }
    /**
     * 프로필 삭제
     */
    async deleteUserProfile(profileName) {
        try {
            const profiles = await this.getUserProfiles();
            const filtered = profiles.filter(p => p.name !== profileName);
            await this.context.globalState.update(ProfileManager.STORAGE_KEY, filtered);
            return true;
        }
        catch (error) {
            console.error('Failed to delete profile:', error);
            return false;
        }
    }
    /**
     * 프로필 내보내기
     */
    async exportProfile(profile) {
        const uri = await vscode.window.showSaveDialog({
            defaultUri: vscode.Uri.file(`${profile.name}.json`),
            filters: { 'JSON': ['json'] }
        });
        if (uri) {
            const content = JSON.stringify(profile, null, 2);
            await vscode.workspace.fs.writeFile(uri, Buffer.from(content, 'utf-8'));
            vscode.window.showInformationMessage(`프로필이 ${uri.fsPath}에 저장되었습니다.`);
        }
    }
    /**
     * 프로필 가져오기
     */
    async importProfile() {
        const uri = await vscode.window.showOpenDialog({
            canSelectMany: false,
            filters: { 'JSON': ['json'] },
            openLabel: '프로필 가져오기'
        });
        if (uri && uri[0]) {
            try {
                const content = await vscode.workspace.fs.readFile(uri[0]);
                const profile = JSON.parse(content.toString());
                await this.saveUserProfile(profile);
                vscode.window.showInformationMessage(`프로필 "${profile.name}"을 가져왔습니다.`);
                return profile;
            }
            catch (error) {
                vscode.window.showErrorMessage('프로필 가져오기 실패: ' + error);
                return null;
            }
        }
        return null;
    }
    /**
     * 현재 설정을 백업
     */
    async backupCurrentSettings(profileName) {
        try {
            const config = vscode.workspace.getConfiguration();
            const settings = {};
            const keys = [
                'github.copilot.enable',
                'github.copilot.editor.enableAutoCompletions',
                'github.copilot.editor.enableCodeActions',
                'github.copilot.chat.enabled',
                'github.copilot.chat.welcomeMessage',
                'github.copilot.inlineSuggest.enable',
                'editor.inlineSuggest.enabled',
                'editor.suggest.preview',
                'editor.quickSuggestions',
                'editor.acceptSuggestionOnEnter',
                'editor.tabCompletion'
            ];
            for (const key of keys) {
                settings[key] = config.get(key);
            }
            const backup = {
                id: Date.now().toString(),
                timestamp: Date.now(),
                profileName,
                settings
            };
            const backups = await this.getBackups();
            backups.unshift(backup);
            // 최대 개수 유지
            if (backups.length > ProfileManager.MAX_BACKUPS) {
                backups.splice(ProfileManager.MAX_BACKUPS);
            }
            await this.context.globalState.update(ProfileManager.BACKUP_KEY, backups);
            return true;
        }
        catch (error) {
            console.error('Failed to backup settings:', error);
            return false;
        }
    }
    /**
     * 백업 목록 가져오기
     */
    async getBackups() {
        return this.context.globalState.get(ProfileManager.BACKUP_KEY, []);
    }
    /**
     * 백업 복원
     */
    async restoreBackup(backupId) {
        try {
            const backups = await this.getBackups();
            const backup = backups.find(b => b.id === backupId);
            if (!backup) {
                vscode.window.showErrorMessage('백업을 찾을 수 없습니다.');
                return false;
            }
            const config = vscode.workspace.getConfiguration();
            for (const [key, value] of Object.entries(backup.settings)) {
                await config.update(key, value, vscode.ConfigurationTarget.Global);
            }
            vscode.window.showInformationMessage('백업이 복원되었습니다.');
            return true;
        }
        catch (error) {
            console.error('Failed to restore backup:', error);
            return false;
        }
    }
    /**
     * 백업 삭제
     */
    async deleteBackup(backupId) {
        try {
            const backups = await this.getBackups();
            const filtered = backups.filter(b => b.id !== backupId);
            await this.context.globalState.update(ProfileManager.BACKUP_KEY, filtered);
            return true;
        }
        catch (error) {
            console.error('Failed to delete backup:', error);
            return false;
        }
    }
}
exports.ProfileManager = ProfileManager;
ProfileManager.STORAGE_KEY = 'copilot-configurator.profiles';
ProfileManager.BACKUP_KEY = 'copilot-configurator.backups';
ProfileManager.MAX_BACKUPS = 5;
//# sourceMappingURL=profileManager.js.map