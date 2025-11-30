# Standalone Script 사용 가이드

독립 실행 스크립트를 사용하면 VS Code 확장을 설치하지 않고도 Copilot 설정을 적용할 수 있습니다.

## 🚀 빠른 시작

```bash
# 1. 프로젝트 다운로드
cd vscode-copilot-configurator

# 2. 사용 가능한 프로필 확인
node standalone.js --list

# 3. 원하는 프로필 적용
node standalone.js --profile intermediate

# 4. VS Code 재시작
```

## 📋 모든 명령어

### 프로필 목록 보기
```bash
node standalone.js --list
```

### 프로필 적용
```bash
# 초급 사용자 설정
node standalone.js --profile beginner

# 중급 사용자 설정 (추천)
node standalone.js --profile intermediate

# 고급 사용자 설정 (모든 기능)
node standalone.js --profile advanced
```

### 백업 관리
```bash
# 현재 설정 백업
node standalone.js --backup

# 백업에서 복원
node standalone.js --restore settings.json.backup.1701234567890
```

### 사용자 정의 가이드 파일 사용
```bash
node standalone.js --guide /path/to/your/guide.md --profile advanced
```

### 도움말
```bash
node standalone.js --help
```

## 🔧 설정 파일 위치

스크립트는 다음 위치의 VS Code settings.json을 수정합니다:

- **Windows**: `%APPDATA%\Code\User\settings.json`
- **macOS**: `~/Library/Application Support/Code/User/settings.json`
- **Linux**: `~/.config/Code/User/settings.json`

## ⚠️ 주의사항

1. **자동 백업**: 설정 적용 전 자동으로 백업 파일이 생성됩니다
2. **VS Code 재시작**: 설정 적용 후 VS Code를 재시작해야 적용됩니다
3. **기존 설정 유지**: 기존 설정에 새로운 설정이 병합됩니다

## 💡 팁

### CI/CD 파이프라인에서 사용
```yaml
# .github/workflows/setup-copilot.yml
- name: Configure Copilot
  run: |
    curl -O https://raw.githubusercontent.com/.../standalone.js
    curl -O https://raw.githubusercontent.com/.../COPILOT_SETTINGS_GUIDE.md
    node standalone.js --profile advanced
```

### 팀 설정 공유
```bash
# 팀 전용 가이드 파일 사용
node standalone.js --guide ./team-copilot-settings.md --profile intermediate
```

### 다중 머신 설정
```bash
# 스크립트를 Dropbox/OneDrive 등에 저장하고 여러 머신에서 실행
node ~/Dropbox/scripts/standalone.js --profile intermediate
```

## 📝 예제

### 1. 신규 개발자 온보딩
```bash
#!/bin/bash
echo "Setting up GitHub Copilot..."
node standalone.js --profile beginner
echo "Done! Please restart VS Code"
```

### 2. 프로젝트별 설정
```bash
# web-project용 설정
cd ~/projects/web-project
node ~/tools/standalone.js --profile advanced

# data-project용 설정
cd ~/projects/data-project
node ~/tools/standalone.js --profile intermediate
```

### 3. 설정 테스트
```bash
# 백업 생성
node standalone.js --backup

# 새 설정 테스트
node standalone.js --profile advanced

# 마음에 안들면 복원
node standalone.js --restore settings.json.backup.XXX
```

## 🆘 문제 해결

### 권한 오류
```bash
# Windows에서 관리자 권한으로 실행
# macOS/Linux에서
sudo node standalone.js --profile intermediate
```

### 가이드 파일을 찾을 수 없음
```bash
# 절대 경로 사용
node standalone.js --guide /absolute/path/to/COPILOT_SETTINGS_GUIDE.md --profile advanced
```

### VS Code가 설정을 인식하지 못함
1. VS Code 완전 종료 (모든 창)
2. VS Code 재시작
3. `Ctrl+,`로 설정 확인

---

**참고**: 이 스크립트는 Node.js가 설치되어 있어야 합니다.
