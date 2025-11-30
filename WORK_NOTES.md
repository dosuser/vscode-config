# Copilot Configurator - 전체 문서

## 📋 프로젝트 개요
**이름**: Copilot Configurator  
**설명**: GitHub Copilot 설정을 원클릭으로 초기화하는 VS Code 확장 프로그램  
**버전**: 0.1.0  
**카테고리**: 개발자 도구  
**작성일**: 2025-11-30

---

# 📦 현재 구현된 기능

## 1. 원클릭 활성화 (Quick Enable)
**커맨드**: `copilotConfigurator.quickEnable`

**기능 설명**:
- GitHub Copilot 핵심 설정 5가지를 즉시 활성화
- 가장 빠른 시작 방법

**활성화되는 설정**:
- `github.copilot.enable`: Copilot 전역 활성화
- `github.copilot.editor.enableAutoCompletions`: 자동완성 활성화
- `github.copilot.chat.enabled`: Chat 기능 활성화
- `github.copilot.inlineSuggest.enable`: 인라인 제안 활성화
- `editor.inlineSuggest.enabled`: 에디터 인라인 제안 활성화

---

## 2. 프로필 적용 (Apply Profile)
**커맨드**: `copilotConfigurator.applyProfile`

**기능 설명**:
- 미리 정의된 5가지 프리셋 프로필 중 선택하여 적용
- VS Code의 사용자 설정에 GitHub Copilot 관련 설정을 일괄 적용

**제공되는 프로필**:
1. 🚀 **전체 활성화 (Full Enabled)**: 모든 기능 활성화
2. ⚡ **추천 설정 (Recommended)**: 균형잡힌 권장 설정
3. 🎯 **최소 설정 (Minimal)**: 기본 자동완성만
4. 💬 **채팅 중심 (Chat Focused)**: Copilot Chat 중심
5. 🔧 **개발자 모드 (Developer)**: 고급 및 실험적 기능 포함

**사용 방법**:
1. 명령 팔레트 (`Ctrl+Shift+P`) 열기
2. "Copilot Configurator: Apply Profile" 검색 및 선택
3. 원하는 프로필 선택
4. 확인 후 설정 자동 적용

---

## 3. 프로필 미리보기 (Preview Profile)
**커맨드**: `copilotConfigurator.previewProfile`

**기능 설명**:
- 프로필의 JSON 설정 내용을 적용 전에 미리 확인
- 어떤 설정이 변경될지 사전 검토 가능

**사용 방법**:
1. 명령 팔레트에서 "Copilot Configurator: Preview Profile JSON" 선택
2. 프로필 선택
3. 새 탭에서 JSON 형식으로 설정 내용 확인

---

## 4. 현재 설정 확인 (Show Current Settings)
**커맨드**: `copilotConfigurator.showCurrentSettings`

**기능 설명**:
- 현재 VS Code에 적용된 GitHub Copilot 설정을 확인
- JSON 형식으로 표시

**확인 가능한 설정**:
- `github.copilot.enable`
- `github.copilot.editor.enableAutoCompletions`
- `github.copilot.editor.enableCodeActions`
- `github.copilot.chat.enabled`
- `github.copilot.inlineSuggest.enable`
- `editor.inlineSuggest.enabled`

---

# 🎯 계획된 추가 기능

## 🔴 높은 우선순위 (High Priority)

### 1. 체크박스 그룹 구조
**설명**: 기능들을 체크박스 단위로 그룹핑하여 관리

**세부 내용**:
- 체크박스를 계층적으로 구성
- 상위 체크박스 하나 선택 시 → 하위의 여러 관련 기능들이 자동으로 활성화
- 예시:
  ```
  ☑ 코드 작성 지원
    ├─ 자동완성 활성화
    ├─ 인라인 제안 활성화
    ├─ 코드 액션 활성화
    └─ Quick Suggestions 활성화
  ```

**기대 효과**:
- 관련 설정을 한 번에 관리
- 사용자 편의성 향상
- 설정 누락 방지

---

### 2. VS Code 공식 설정 정보 읽기
**설명**: VS Code 공식 사이트에서 GitHub Copilot 관련 주요 설정 목록을 읽어오는 기능

**세부 내용**:
- 웹 스크래핑 또는 API를 통해 설정 정보 가져오기
- 수집할 정보:
  - 설정 이름 (예: `github.copilot.enable`)
  - 설정 설명
  - 설정 타입 (boolean, object, string 등)
  - 기본값
  - 가능한 값들
- 수집한 설정들을 체크박스 그룹으로 자동 변환

**참조 URL**:
- https://code.visualstudio.com/docs/copilot/...
- VS Code 공식 문서

**구현 방법**:
- `fetch_webpage` 도구 사용
- 마크다운 파싱
- 설정 메타데이터 추출

---

### 3. 현재 설정값 읽기 (강화)
**설명**: 현재 VS Code에 설정되어 있는 GitHub Copilot 관련 설정값들을 읽어오는 기능 강화

**세부 내용**:
- `vscode.workspace.getConfiguration()` API 사용
- 읽어올 정보:
  - 각 설정의 현재 값 (true/false, 객체, 문자열 등)
  - User settings vs Workspace settings 구분
  - 기본값과 현재값 비교
- UI에 현재 설정 상태 반영
  - 이미 활성화된 설정은 체크박스가 체크된 상태로 표시
  - 변경된 설정 하이라이트

**기대 효과**:
- 중복 설정 방지
- 현재 상태 파악 용이
- 설정 변경 이력 추적 가능

---

### 4. MCP (Model Context Protocol) 설정 읽기
**설명**: MCP 관련 설정을 읽어오고 관리하는 기능

**세부 내용**:
- MCP 설정 파일 위치:
  - Windows: `%APPDATA%\Code\User\globalStorage\...`
  - macOS/Linux: `~/.config/Code/User/globalStorage/...`
- 읽어올 정보:
  - MCP 서버 목록
  - 각 서버의 설정 (command, args, env 등)
  - 서버 연결 상태
  - MCP 관련 VS Code 설정
- 체크박스 형태로 MCP 서버 활성화/비활성화 관리

**연동 기능**:
- MCP 서버 추가/제거
- 서버 설정 편집
- 서버 상태 모니터링

---

### 5. 마크다운 기반 MCP 추가 버튼 동적 생성
**설명**: 마크다운 파일 내용을 분석하여 MCP 서버를 추가하는 버튼을 동적으로 생성

**세부 내용**:
- 마크다운 파일 파싱:
  - MCP 서버 정보 추출
  - 서버 이름, 설명, 설치 명령 등
- UI 구성:
  - **큰 사이즈 버튼** 생성
  - **심플하고 미니멀한 디자인**
  - 버튼 클릭 시 MCP 서버 자동 추가
- 버튼 레이아웃:
  - 그리드 형태로 배치
  - 카테고리별 그룹핑
  - 검색/필터 기능

**마크다운 파일 구조 예시**:
```markdown
## Available MCP Servers

### File System
- **Name**: filesystem
- **Description**: File operations
- **Command**: npx -y @modelcontextprotocol/server-filesystem

### Git
- **Name**: git
- **Description**: Git operations
- **Command**: npx -y @modelcontextprotocol/server-git
```

**기대 효과**:
- MCP 서버 추가 과정 단순화
- 사용자가 쉽게 필요한 MCP 서버 발견 및 설치
- 마크다운 파일로 서버 목록 관리 용이

---

### 6. 마크다운 기반 체크박스 자동 생성
**설명**: 인터넷의 마크다운 파일 내용을 분석하여 체크박스 그룹을 자동으로 생성

**세부 내용**:
- 마크다운 파일 구조 분석:
  - 헤딩 레벨로 계층 구조 파악
  - 리스트 항목을 체크박스로 변환
  - 각 항목에 대응하는 VS Code 설정 매핑
- 동적 UI 생성:
  - 마크다운 구조에 따라 체크박스 트리 생성
  - 각 체크박스에 설명 툴팁 추가
  - 그룹별 전체 선택/해제 기능

**참조 마크다운 예시**:
```markdown
# GitHub Copilot Settings

## Code Completion
- Enable auto completions
- Enable inline suggestions
- Enable code actions

## Chat Features
- Enable Copilot Chat
- Show welcome message
- Enable context awareness
```

**변환 결과**:
```
☑ Code Completion
  ☑ Enable auto completions (github.copilot.editor.enableAutoCompletions)
  ☑ Enable inline suggestions (github.copilot.inlineSuggest.enable)
  ☑ Enable code actions (github.copilot.editor.enableCodeActions)

☑ Chat Features
  ☑ Enable Copilot Chat (github.copilot.chat.enabled)
  ☐ Show welcome message (github.copilot.chat.welcomeMessage)
  ☐ Enable context awareness (...)
```

---

### 7. 사용자 정의 프로필 생성 기능
**설명**: 사용자가 자신만의 프로필을 만들고 저장할 수 있는 기능

**세부 기능**:
- [ ] 현재 설정을 프로필로 저장
- [ ] 프로필 이름 지정 및 설명 추가
- [ ] 사용자 프로필 목록 관리
- [ ] 프로필 내보내기/가져오기 (JSON)
- [ ] 프로필 삭제 기능

**기대 효과**: 개인화된 설정 관리 및 팀 간 공유 가능

---

### 8. 프로필 비교 기능
**설명**: 두 프로필 간의 차이점을 시각적으로 비교

**세부 기능**:
- [ ] 두 프로필 선택 인터페이스
- [ ] Diff 뷰어로 차이점 표시
- [ ] 변경되는 설정 항목 하이라이트
- [ ] 현재 설정과 프로필 비교

**기대 효과**: 프로필 적용 전 정확한 변경 사항 파악

---

### 9. 설정 백업 및 복원
**설명**: 프로필 적용 전 현재 설정을 자동 백업

**세부 기능**:
- [ ] 프로필 적용 전 자동 백업
- [ ] 백업 이력 관리 (최근 5개)
- [ ] 원클릭 복원 기능
- [ ] 백업 파일 위치 설정
- [ ] 백업 만료 정책 설정


### 10. 프로필 추천 시스템
**설명**: 사용자의 작업 패턴에 맞는 프로필 추천

**세부 기능**:
- [ ] 사용 중인 언어/프레임워크 감지
- [ ] 프로젝트 타입 분석 (웹/모바일/데이터 등)
- [ ] 추천 프로필 표시 및 설명
- [ ] 추천 이유 설명

**기대 효과**: 초보 사용자의 빠른 적응 지원

---

### 11. 워크스페이스별 프로필 자동 적용
**설명**: 특정 워크스페이스를 열 때 자동으로 프로필 적용

**세부 기능**:
- [ ] 워크스페이스-프로필 매핑 설정
- [ ] 워크스페이스 열기 시 자동 적용
- [ ] 전역 설정과 워크스페이스 설정 분리
- [ ] 자동 적용 확인 알림 (옵션)

**기대 효과**: 프로젝트별 설정 자동화

---

### 12. 프로필 템플릿 갤러리
**설명**: 커뮤니티 공유 프로필 템플릿 제공

**세부 기능**:
- [ ] 인기 프로필 템플릿 목록
- [ ] 카테고리별 분류 (언어별, 용도별)
- [ ] 템플릿 검색 기능
- [ ] 템플릿 평가 및 리뷰
- [ ] 원클릭 설치

**기대 효과**: 커뮤니티 기반 설정 공유 활성화

---

### 13. 설정 마이그레이션 도우미
**설명**: 다른 에디터/설정에서 Copilot 설정 가져오기

**세부 기능**:
- [ ] JetBrains IDE Copilot 설정 가져오기
- [ ] 이전 VS Code 버전 설정 변환
- [ ] 설정 파일 자동 변환
- [ ] 변환 중 충돌 해결

**기대 효과**: 다른 환경에서 쉬운 전환

---

## 🟢 낮은 우선순위 (Low Priority)

### 14. 팀 프로필 동기화
**설명**: 팀원 간 설정 프로필 공유 및 동기화

**세부 기능**:
- [ ] Git 저장소 기반 프로필 공유
- [ ] 팀 프로필 중앙 관리
- [ ] 프로필 버전 관리
- [ ] 변경 사항 알림

**기대 효과**: 팀 내 일관된 개발 환경 유지

---

### 15. 스케줄 기반 프로필 전환
**설명**: 시간대나 요일에 따라 자동으로 프로필 전환

**세부 기능**:
- [ ] 스케줄 설정 UI
- [ ] 시간대별 프로필 매핑
- [ ] 자동 전환 활성화/비활성화
- [ ] 전환 이력 로그

**기대 효과**: 작업 컨텍스트에 맞는 자동 최적화

---

### 16. 프로필 성능 분석
**설명**: 각 프로필의 성능 영향 분석 및 최적화 제안

**세부 기능**:
- [ ] Copilot 응답 시간 측정
- [ ] 리소스 사용량 모니터링
- [ ] 프로필별 성능 비교
- [ ] 최적화 권장사항 제공

**기대 효과**: 성능 기반 프로필 선택 지원

---

### 17. 다국어 지원
**설명**: UI 및 프로필 설명의 다국어 지원

**세부 기능**:
- [ ] 한국어 지원
- [ ] 영어 지원
- [ ] 일본어 지원
- [ ] 중국어 지원
- [ ] 자동 언어 감지

**기대 효과**: 글로벌 사용자 접근성 향상

---

### 18. 대화형 프로필 설정 마법사
**설명**: 질문-답변 형식으로 최적의 프로필 생성

**세부 기능**:
- [ ] 단계별 설정 가이드
- [ ] 사용자 선호도 질문
- [ ] 실시간 프로필 미리보기
- [ ] 맞춤형 프로필 생성

**기대 효과**: 초보자 친화적 설정 경험

---

### 19. 설정 변경 이력 추적
**설명**: 프로필 적용 이력 및 변경 사항 추적

**세부 기능**:
- [ ] 프로필 적용 타임라인
- [ ] 변경 사항 상세 로그
- [ ] 특정 시점으로 되돌리기
- [ ] 이력 검색 및 필터링

**기대 효과**: 설정 변경 추적 및 문제 해결 지원

---

### 20. 프로필 테스트 모드
**설명**: 실제 적용 없이 프로필을 임시로 테스트

**세부 기능**:
- [ ] 샌드박스 환경에서 테스트
- [ ] 제한 시간 동안 임시 적용
- [ ] 테스트 중 피드백 수집
- [ ] 자동 복원 기능

**기대 효과**: 위험 없이 프로필 실험 가능

---

# 🛠️ 기술 스택 및 구현

## 개발 환경
- **언어**: TypeScript 5.5.0
- **타겟**: ES2020
- **VS Code API**: ^1.90.0
- **Node.js**: ^22.0.0

## 프로젝트 구조
```
vscode-copilot-configurator/
├── src/
│   └── extension.ts          # 확장 프로그램 메인 코드
├── out/                       # 컴파일된 JavaScript 출력
├── .vscode/
│   ├── launch.json           # 디버깅 설정
│   └── tasks.json            # 빌드 작업 설정
├── package.json              # 확장 프로그램 매니페스트
├── tsconfig.json             # TypeScript 설정
├── README.md                 # 프로젝트 설명
├── CURRENT_FEATURES.md       # 현재 기능 명세 (통합됨)
├── TODO_FEATURES.md          # 추가 기능 계획 (통합됨)
└── WORK_NOTES.md            # 전체 통합 문서 (이 파일)
```

## 필요한 기술/라이브러리
- **마크다운 파싱**: `marked`, `markdown-it`, 또는 정규식
- **웹 스크래핑**: VS Code API 또는 fetch
- **UI 컴포넌트**: VS Code Webview API
- **파일 시스템**: Node.js `fs` 모듈

## VS Code API
- `vscode.workspace.getConfiguration()`
- `vscode.window.createWebviewPanel()`
- `vscode.workspace.fs.readFile()`
- `vscode.commands.registerCommand()`
- `vscode.window.showQuickPick()`
- `vscode.window.showInformationMessage()`

---

# 🏗️ 구현 우선순위 및 로드맵

## Phase 1: 기본 인프라 (v0.2.0)
1. ✅ 원클릭 활성화 기능 (완료)
2. ✅ 프로필 적용 기능 (완료)
3. ✅ 프로필 미리보기 (완료)
4. ✅ 현재 설정 확인 (완료)
5. 현재 설정값 읽기 강화
6. VS Code 공식 설정 정보 읽기
7. MCP 설정 읽기

## Phase 2: UI 개발 (v0.3.0)
8. 체크박스 그룹 구조 UI
9. 마크다운 기반 체크박스 자동 생성
10. 사용자 정의 프로필 생성
11. 프로필 비교 기능
12. 설정 백업 및 복원

## Phase 3: 고급 기능 (v0.4.0)
13. 마크다운 기반 MCP 추가 버튼 동적 생성
14. 워크스페이스별 프로필 자동 적용
15. 프로필 추천 시스템
16. 프로필 템플릿 갤러리

## Phase 4: 완성도 향상 (v1.0.0)
17. 팀 프로필 동기화
18. 설정 마이그레이션 도우미
19. 다국어 지원
20. 성능 분석 및 최적화
21. 완전한 테스트 커버리지

---

# 📝 추가 고려사항

## UX 개선
- [ ] 로딩 인디케이터 추가
- [ ] 에러 핸들링 (네트워크 실패, 파일 읽기 실패 등)
- [ ] 설정 변경 전 확인 다이얼로그
- [ ] 변경 사항 실시간 미리보기
- [ ] 프로필 선택 퀵픽에 아이콘 추가
- [ ] 설정 항목별 설명 툴팁
- [ ] 다크/라이트 테마 최적화
- [ ] 키보드 단축키 지원

## 성능
- [ ] 마크다운 파일 캐싱
- [ ] 설정 읽기 최적화
- [ ] 대용량 마크다운 파일 처리
- [ ] 대용량 프로필 처리 최적화
- [ ] 설정 적용 속도 개선
- [ ] 메모리 사용량 최적화
- [ ] 비동기 처리 개선

## 보안
- [ ] 외부 URL 검증
- [ ] MCP 서버 설치 전 확인
- [ ] 신뢰할 수 있는 소스만 허용
- [ ] 설정 값 검증 강화
- [ ] 민감한 정보 보호
- [ ] 오류 처리 개선
- [ ] 롤백 메커니즘 강화

## 테스트 및 품질
- [ ] 단위 테스트 작성
- [ ] 통합 테스트 작성
- [ ] E2E 테스트 작성
- [ ] CI/CD 파이프라인 구축
- [ ] 코드 커버리지 80% 이상

## 문서화
- [ ] API 문서 작성
- [ ] 사용자 가이드 작성
- [ ] 개발자 가이드 작성
- [ ] 비디오 튜토리얼 제작
- [ ] FAQ 작성

---

# 💡 아이디어 백로그
*추후 검토가 필요한 아이디어들*

- [ ] AI 기반 프로필 자동 최적화
- [ ] Copilot 사용 통계 대시보드
- [ ] 프로필 A/B 테스팅 기능
- [ ] 음성 명령으로 프로필 전환
- [ ] VS Code 마켓플레이스 프로필 공유
- [ ] 프로필 적용 전 시뮬레이션

---

# 📚 참고 문서
- [VS Code Extension API](https://code.visualstudio.com/api)
- [VS Code Webview Guide](https://code.visualstudio.com/api/extension-guides/webview)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [GitHub Copilot Documentation](https://docs.github.com/en/copilot)
- [VS Code Settings](https://code.visualstudio.com/docs/getstarted/settings)

---

# 🔧 빌드 및 실행

## 설치
```bash
npm install
```

## 컴파일
```bash
npm run compile
```

## Watch 모드 (개발 중 자동 컴파일)
```bash
npm run watch
```

## 확장 프로그램 테스트 실행
- F5 키를 누르거나
- "Run Extension" 디버그 설정 실행
- Extension Development Host 창이 열림

## 사용 방법
1. 명령 팔레트 열기 (`Ctrl+Shift+P` 또는 `Cmd+Shift+P`)
2. 다음 명령어 중 하나 입력:
   - `Copilot Configurator: Quick Enable` - 즉시 활성화
   - `Copilot Configurator: Apply Profile` - 프로필 선택
   - `Copilot Configurator: Preview Profile JSON` - 프로필 미리보기
   - `Copilot Configurator: Show Current Settings` - 현재 설정 확인

---

# 📄 문서 정보
- **작성일**: 2025-11-30
- **최종 업데이트**: 2025-11-30
- **버전**: 0.1.0 기준
- **상태**: 개발 진행 중
- **통합 문서**: CURRENT_FEATURES.md, TODO_FEATURES.md, WORK_NOTES.md 통합

---

## 참고사항
- 각 기능은 독립적으로 구현 가능하도록 설계
- 사용자 피드백에 따라 우선순위 조정 가능
- 기능 추가 시 기존 기능과의 호환성 유지 필수

### 1. 체크박스 그룹 구조
**설명**: 기능들을 체크박스 단위로 그룹핑하여 관리

**세부 내용**:
- 체크박스를 계층적으로 구성
- 상위 체크박스 하나 선택 시 → 하위의 여러 관련 기능들이 자동으로 활성화
- 예시:
  ```
  ☑ 코드 작성 지원
    ├─ 자동완성 활성화
    ├─ 인라인 제안 활성화
    ├─ 코드 액션 활성화
    └─ Quick Suggestions 활성화
  ```

**기대 효과**:
- 관련 설정을 한 번에 관리
- 사용자 편의성 향상
- 설정 누락 방지

---

### 2. VS Code 공식 설정 정보 읽기
**설명**: VS Code 공식 사이트에서 GitHub Copilot 관련 주요 설정 목록을 읽어오는 기능

**세부 내용**:
- 웹 스크래핑 또는 API를 통해 설정 정보 가져오기
- 수집할 정보:
  - 설정 이름 (예: `github.copilot.enable`)
  - 설정 설명
  - 설정 타입 (boolean, object, string 등)
  - 기본값
  - 가능한 값들
- 수집한 설정들을 체크박스 그룹으로 자동 변환

**참조 URL**:
- https://code.visualstudio.com/docs/copilot/...
- VS Code 공식 문서

**구현 방법**:
- `fetch_webpage` 도구 사용
- 마크다운 파싱
- 설정 메타데이터 추출

---

### 3. 현재 설정값 읽기
**설명**: 현재 VS Code에 설정되어 있는 GitHub Copilot 관련 설정값들을 읽어오는 기능

**세부 내용**:
- `vscode.workspace.getConfiguration()` API 사용
- 읽어올 정보:
  - 각 설정의 현재 값 (true/false, 객체, 문자열 등)
  - User settings vs Workspace settings 구분
  - 기본값과 현재값 비교
- UI에 현재 설정 상태 반영
  - 이미 활성화된 설정은 체크박스가 체크된 상태로 표시
  - 변경된 설정 하이라이트

**기대 효과**:
- 중복 설정 방지
- 현재 상태 파악 용이
- 설정 변경 이력 추적 가능

---

### 4. MCP (Model Context Protocol) 설정 읽기
**설명**: MCP 관련 설정을 읽어오고 관리하는 기능

**세부 내용**:
- MCP 설정 파일 위치:
  - Windows: `%APPDATA%\Code\User\globalStorage\...`
  - macOS/Linux: `~/.config/Code/User/globalStorage/...`
- 읽어올 정보:
  - MCP 서버 목록
  - 각 서버의 설정 (command, args, env 등)
  - 서버 연결 상태
  - MCP 관련 VS Code 설정
- 체크박스 형태로 MCP 서버 활성화/비활성화 관리

**연동 기능**:
- MCP 서버 추가/제거
- 서버 설정 편집
- 서버 상태 모니터링

---

### 5. 마크다운 기반 MCP 추가 버튼 동적 생성
**설명**: 마크다운 파일 내용을 분석하여 MCP 서버를 추가하는 버튼을 동적으로 생성

**세부 내용**:
- 마크다운 파일 파싱:
  - MCP 서버 정보 추출
  - 서버 이름, 설명, 설치 명령 등
- UI 구성:
  - **큰 사이즈 버튼** 생성
  - **심플하고 미니멀한 디자인**
  - 버튼 클릭 시 MCP 서버 자동 추가
- 버튼 레이아웃:
  - 그리드 형태로 배치
  - 카테고리별 그룹핑
  - 검색/필터 기능

**마크다운 파일 구조 예시**:
```markdown
## Available MCP Servers

### File System
- **Name**: filesystem
- **Description**: File operations
- **Command**: npx -y @modelcontextprotocol/server-filesystem

### Git
- **Name**: git
- **Description**: Git operations
- **Command**: npx -y @modelcontextprotocol/server-git
```

**기대 효과**:
- MCP 서버 추가 과정 단순화
- 사용자가 쉽게 필요한 MCP 서버 발견 및 설치
- 마크다운 파일로 서버 목록 관리 용이

---

### 6. 마크다운 기반 체크박스 자동 생성
**설명**: 인터넷의 마크다운 파일 내용을 분석하여 체크박스 그룹을 자동으로 생성

**세부 내용**:
- 마크다운 파일 구조 분석:
  - 헤딩 레벨로 계층 구조 파악
  - 리스트 항목을 체크박스로 변환
  - 각 항목에 대응하는 VS Code 설정 매핑
- 동적 UI 생성:
  - 마크다운 구조에 따라 체크박스 트리 생성
  - 각 체크박스에 설명 툴팁 추가
  - 그룹별 전체 선택/해제 기능

**참조 마크다운 예시**:
```markdown
# GitHub Copilot Settings

## Code Completion
- Enable auto completions
- Enable inline suggestions
- Enable code actions

## Chat Features
- Enable Copilot Chat
- Show welcome message
- Enable context awareness
```

**변환 결과**:
```
☑ Code Completion
  ☑ Enable auto completions (github.copilot.editor.enableAutoCompletions)
  ☑ Enable inline suggestions (github.copilot.inlineSuggest.enable)
  ☑ Enable code actions (github.copilot.editor.enableCodeActions)

☑ Chat Features
  ☑ Enable Copilot Chat (github.copilot.chat.enabled)
  ☐ Show welcome message (github.copilot.chat.welcomeMessage)
  ☐ Enable context awareness (...)
```

---

## 🏗️ 구현 우선순위

### Phase 1: 기본 인프라
1. 현재 설정값 읽기 기능
2. VS Code 공식 설정 정보 읽기
3. MCP 설정 읽기

### Phase 2: UI 개발
4. 체크박스 그룹 구조 UI
5. 마크다운 기반 체크박스 자동 생성

### Phase 3: 고급 기능
6. 마크다운 기반 MCP 추가 버튼 동적 생성

---

## 🛠️ 기술 스택

### 필요한 기술/라이브러리
- **마크다운 파싱**: `marked`, `markdown-it`, 또는 정규식
- **웹 스크래핑**: VS Code API 또는 fetch
- **UI 컴포넌트**: VS Code Webview API
- **파일 시스템**: Node.js `fs` 모듈

### VS Code API
- `vscode.workspace.getConfiguration()`
- `vscode.window.createWebviewPanel()`
- `vscode.workspace.fs.readFile()`

---

## 📝 추가 고려사항

### UX 개선
- [ ] 로딩 인디케이터 추가
- [ ] 에러 핸들링 (네트워크 실패, 파일 읽기 실패 등)
- [ ] 설정 변경 전 확인 다이얼로그
- [ ] 변경 사항 실시간 미리보기

### 성능
- [ ] 마크다운 파일 캐싱
- [ ] 설정 읽기 최적화
- [ ] 대용량 마크다운 파일 처리

### 보안
- [ ] 외부 URL 검증
- [ ] MCP 서버 설치 전 확인
- [ ] 신뢰할 수 있는 소스만 허용

---

## 📚 참고 문서
- [VS Code Extension API](https://code.visualstudio.com/api)
- [VS Code Webview Guide](https://code.visualstudio.com/api/extension-guides/webview)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [GitHub Copilot Documentation](https://docs.github.com/en/copilot)

---

## 문서 정보
- **작성일**: 2025-11-30
- **작성자**: 작업 메모
- **관련 문서**: 
  - [CURRENT_FEATURES.md](./CURRENT_FEATURES.md)
  - [TODO_FEATURES.md](./TODO_FEATURES.md)
