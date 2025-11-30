# Copilot Configurator

GitHub Copilot 설정을 원클릭으로 활성화하는 VS Code 확장 프로그램

## 🚀 주요 기능

### 1. 📊 설정 UI (Settings UI)
**새로운 Webview 기반 설정 관리 인터페이스**
- 체크박스 그룹으로 관련 설정을 한번에 관리
- 실시간 설정 상태 확인
- MCP 서버를 카드 형태로 추가/제거
- 명령어: `Copilot Configurator: Open Settings UI`

### 2. ⚡ 원클릭 활성화 (Quick Enable)
명령 팔레트에서 `Copilot Configurator: Quick Enable` 실행하면 GitHub Copilot의 핵심 기능이 즉시 활성화됩니다.

### 3. 🎯 프로필 기반 설정 (Apply Profile)
다양한 사용 사례에 맞는 5가지 프리셋 프로필:
- 🚀 **전체 활성화**: 모든 기능 활성화
- ⚡ **추천 설정**: 균형잡힌 권장 설정
- 🎯 **최소 설정**: 기본 자동완성만
- 💬 **채팅 중심**: Copilot Chat 중심
- 🔧 **개발자 모드**: 고급 기능 포함

### 4. 💾 사용자 정의 프로필
- **현재 설정 저장**: 현재 설정을 프로필로 저장
- **프로필 내보내기/가져오기**: JSON 형식으로 팀과 공유
- **프로필 비교**: 두 프로필 간의 차이점 확인

### 5. 🔙 백업 및 복원
- 프로필 적용 전 자동 백업
- 최근 5개 백업 유지
- 원클릭 복원 기능

### 6. 🔌 MCP 서버 관리
- 8가지 사전 정의된 MCP 서버 템플릿
- 원클릭으로 서버 추가/제거
- 시각적 카드 UI로 쉬운 관리

**지원하는 MCP 서버**:
- File System, Git, GitHub
- Brave Search, Memory
- PostgreSQL, Puppeteer, SQLite

## 📦 사용 방법

### VS Code 확장으로 사용

#### 기본 사용법
1. 명령 팔레트 열기 (`Ctrl+Shift+P` 또는 `Cmd+Shift+P`)
2. "Copilot Configurator" 입력
3. 원하는 명령 선택

#### 가이드 기반 설정 (추천! ⭐)
1. `Copilot Configurator: Apply Settings from Guide` 실행
2. 초급/중급/고급 중 선택
3. 자동으로 최적화된 설정 적용

#### 설정 UI 사용
1. `Copilot Configurator: Open Settings UI` 실행
2. 체크박스로 설정 그룹 활성화/비활성화
3. MCP 탭에서 서버 추가/제거

### 독립 실행 스크립트 사용 (확장 없이)

VS Code 확장을 설치하지 않고도 설정을 적용할 수 있습니다!

```bash
# 기본 사용 (중급 설정 적용)
node standalone.js

# 특정 프로필 적용
node standalone.js --profile beginner
node standalone.js --profile intermediate
node standalone.js --profile advanced

# 사용 가능한 프로필 목록
node standalone.js --list

# 백업만 생성
node standalone.js --backup

# 백업에서 복원
node standalone.js --restore settings.json.backup.1234567890

# 도움말
node standalone.js --help
```

#### 독립 스크립트 예제

```bash
# Windows
node standalone.js --profile advanced

# macOS/Linux
node standalone.js --profile advanced

# 사용자 정의 가이드 파일 사용
node standalone.js --guide ./my-custom-guide.md --profile intermediate
```

### 프로필 관리
1. `Apply Profile`: 미리 정의된 프로필 적용
2. `Save Current as Profile`: 현재 설정을 새 프로필로 저장
3. `Export Profile`: 프로필을 JSON 파일로 내보내기
4. `Import Profile`: JSON 파일에서 프로필 가져오기
5. `Compare Profiles`: 두 프로필 비교

### 백업 관리
- 프로필 적용 시 자동 백업 생성
- `Restore Backup`: 이전 설정으로 복원

## 🎨 전체 명령어 목록

| 명령어 | 설명 | 아이콘 |
|--------|------|--------|
| `Open Settings UI` | 설정 관리 UI 열기 | ⚙️ |
| `Apply Settings from Guide` | 가이드에서 설정 적용 (추천!) | 📖 |
| `Quick Enable` | 원클릭 활성화 | 🚀 |
| `Apply Profile` | 프로필 적용 | 📋 |
| `Preview Profile JSON` | 프로필 미리보기 | 👁️ |
| `Show Current Settings` | 현재 설정 보기 | 📄 |
| `Save Current as Profile` | 현재 설정을 프로필로 저장 | 💾 |
| `Export Profile` | 프로필 내보내기 | 📤 |
| `Import Profile` | 프로필 가져오기 | 📥 |
| `Compare Profiles` | 프로필 비교 | 🔍 |
| `Restore Backup` | 백업 복원 | ⏮️ |
| `Manage MCP Servers` | MCP 서버 관리 | 🔌 |
| `Test Guide Parsing` | 가이드 파싱 테스트 | 🧪 |

## ⚙️ 활성화되는 설정

### 코드 작성 지원
- `github.copilot.editor.enableAutoCompletions`
- `github.copilot.inlineSuggest.enable`
- `github.copilot.editor.enableCodeActions`
- `editor.inlineSuggest.enabled`
- `editor.suggest.preview`

### 채팅 기능
- `github.copilot.chat.enabled`
- `github.copilot.chat.welcomeMessage`

### 고급 설정
- `editor.quickSuggestions`
- `editor.acceptSuggestionOnEnter`
- `editor.tabCompletion`
- `editor.suggest.showStatusBar`

## 🛠️ 기술 스택

- **언어**: TypeScript 5.5.0
- **플랫폼**: VS Code Extension API ^1.90.0
- **UI**: Webview API with HTML/CSS/JavaScript
- **저장소**: VS Code Extension Global State

## 📁 프로젝트 구조

```
vscode-copilot-configurator/
├── src/
│   ├── extension.ts          # 메인 확장 프로그램
│   ├── types.ts              # TypeScript 타입 정의
│   ├── settingsManager.ts    # 설정 관리
│   ├── mcpManager.ts         # MCP 서버 관리
│   ├── guideParser.ts        # 가이드 파일 파서
│   └── webviewPanel.ts       # Webview UI
├── out/                      # 컴파일된 JavaScript
├── standalone.js             # 독립 실행 스크립트
├── COPILOT_SETTINGS_GUIDE.md # 공식 설정 가이드
├── WORK_NOTES.md             # 개발 문서
├── package.json              # 확장 프로그램 매니페스트
└── README.md                 # 이 파일
```

## 🧪 테스트

### 가이드 파일 테스트
1. `Copilot Configurator: Test Guide Parsing` 실행
2. 파싱 결과 확인
3. 모든 설정이 올바르게 추출되었는지 검증

### 독립 스크립트 테스트
```bash
# 프로필 목록 확인
node standalone.js --list

# 백업 생성 테스트
node standalone.js --backup

# 테스트 적용 (초급 설정)
node standalone.js --profile beginner JavaScript
├── package.json              # 확장 프로그램 매니페스트
└── README.md                 # 이 파일
```

## 🔧 개발자 정보

### 빌드
```bash
npm install
npm run compile
```

### Watch 모드
```bash
npm run watch
```

### 테스트 실행
F5를 눌러 Extension Development Host 실행

## 📚 관련 문서

- [전체 개발 문서](./WORK_NOTES.md)

## 📄 라이선스

MIT

---

**버전**: 0.1.0  
**최소 VS Code 버전**: 1.90.0
