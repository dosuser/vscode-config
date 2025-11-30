# GitHub Copilot 완전 설정 가이드

> VS Code에서 GitHub Copilot의 모든 기능을 최대한 활용하기 위한 완전한 설정 가이드

## 📋 목차

1. [핵심 기능 설정](#핵심-기능-설정)
2. [인라인 제안 설정](#인라인-제안-설정)
3. [채팅 및 대화형 기능](#채팅-및-대화형-기능)
4. [자율 코딩 (Agents)](#자율-코딩-agents)
5. [스마트 액션](#스마트-액션)
6. [커스터마이징](#커스터마이징)
7. [성능 최적화](#성능-최적화)
8. [고급 설정](#고급-설정)

---

## 핵심 기능 설정

### 기본 활성화
**Name**: Copilot 전역 활성화
**Key**: `github.copilot.enable`
**Value**: `{"*": true}`
**Description**: 모든 언어에서 GitHub Copilot 활성화

---

## 인라인 제안 설정

### 자동완성 활성화
**Name**: 자동완성 활성화
**Key**: `github.copilot.editor.enableAutoCompletions`
**Value**: `true`
**Description**: 코드 작성 중 자동 완성 제안 표시

### 인라인 제안
**Name**: Copilot 인라인 제안
**Key**: `github.copilot.inlineSuggest.enable`
**Value**: `true`
**Description**: 인라인 코드 제안 활성화

### 에디터 인라인 제안
**Name**: 에디터 인라인 제안
**Key**: `editor.inlineSuggest.enabled`
**Value**: `true`
**Description**: VS Code 에디터의 인라인 제안 기능

### 제안 미리보기
**Name**: 제안 미리보기
**Key**: `editor.suggest.preview`
**Value**: `true`
**Description**: 제안을 적용하기 전 미리보기 표시

### 코드 액션
**Name**: 코드 액션 활성화
**Key**: `github.copilot.editor.enableCodeActions`
**Value**: `true`
**Description**: Quick Fix 및 리팩토링 제안

### 빠른 제안
**Name**: 빠른 제안
**Key**: `editor.quickSuggestions`
**Value**: `{"other": true, "comments": true, "strings": true}`
**Description**: 모든 컨텍스트에서 빠른 제안 표시

### 제안 수락 키
**Name**: Enter로 제안 수락
**Key**: `editor.acceptSuggestionOnEnter`
**Value**: `"on"`
**Description**: Enter 키로 제안 수락

### Tab 완성
**Name**: Tab 완성
**Key**: `editor.tabCompletion`
**Value**: `"on"`
**Description**: Tab 키로 스니펫 완성

### 상태바 표시
**Name**: 상태바에 제안 표시
**Key**: `editor.suggest.showStatusBar`
**Value**: `true`
**Description**: 에디터 하단에 제안 상태 표시

---

## 채팅 및 대화형 기능

### Chat 활성화
**Name**: Copilot Chat 활성화
**Key**: `github.copilot.chat.enabled`
**Value**: `true`
**Description**: GitHub Copilot Chat 기능 활성화

### 환영 메시지
**Name**: Chat 환영 메시지
**Key**: `github.copilot.chat.welcomeMessage`
**Value**: `"always"`
**Description**: Chat 창 열 때마다 환영 메시지 표시 (옵션: "never", "first", "always")

### Chat 컨텍스트 인식
**Name**: 컨텍스트 자동 포함
**Key**: `github.copilot.chat.useProjectTemplates`
**Value**: `true`
**Description**: 프로젝트 구조 및 컨텍스트 자동 포함

### Inline Chat
**Name**: 에디터 Inline Chat
**Key**: `github.copilot.editor.iterativeFixing`
**Value**: `true`
**Description**: 에디터에서 직접 Chat 사용 (Ctrl+I)

---

## 자율 코딩 (Agents)

### Agent 모드
**Name**: Autonomous Agent 활성화
**Key**: `github.copilot.chat.experimental.agentEnabled`
**Value**: `true`
**Description**: 복잡한 작업을 자율적으로 수행하는 Agent 모드

### 멀티파일 편집
**Name**: 여러 파일 동시 편집
**Key**: `github.copilot.chat.experimental.multiFileEdits`
**Value**: `true`
**Description**: 하나의 프롬프트로 여러 파일 수정

### 터미널 명령 실행
**Name**: 터미널 명령 자동 실행
**Key**: `github.copilot.chat.experimental.terminalCommands`
**Value**: `true`
**Description**: Agent가 터미널 명령을 자동으로 실행

---

## 스마트 액션

### 자동 커밋 메시지
**Name**: AI 커밋 메시지 생성
**Key**: `github.copilot.chat.commitMessageGeneration`
**Value**: `true`
**Description**: 변경사항을 분석하여 커밋 메시지 자동 생성

### 코드 설명
**Name**: 코드 설명 생성
**Key**: `github.copilot.chat.codeExplanation`
**Value**: `true`
**Description**: 선택한 코드에 대한 설명 자동 생성

### 테스트 생성
**Name**: 자동 테스트 생성
**Key**: `github.copilot.chat.testGeneration`
**Value**: `true`
**Description**: 코드에 대한 유닛 테스트 자동 생성

### 문서화
**Name**: 자동 문서화
**Key**: `github.copilot.chat.docGeneration`
**Value**: `true`
**Description**: 함수/클래스에 대한 문서 주석 자동 생성

### 에러 수정
**Name**: 에러 자동 수정
**Key**: `github.copilot.editor.experimental.inlineCompletionsAdditions`
**Value**: `true`
**Description**: 에러 발생 시 수정 제안

---

## 커스터마이징

### 커스텀 지시사항
**Name**: 프로젝트별 지시사항
**Key**: `github.copilot.chat.customInstructions`
**Value**: `true`
**Description**: .github/copilot-instructions.md 파일 사용

### 언어 모델 선택
**Name**: 선호 모델 설정
**Key**: `github.copilot.chat.languageModel`
**Value**: `"gpt-4o"` 또는 `"claude-3.5-sonnet"`
**Description**: 사용할 AI 모델 선택

### 코드 스타일 적용
**Name**: 코드 스타일 자동 적용
**Key**: `github.copilot.editor.formatOnAccept`
**Value**: `true`
**Description**: 제안 수락 시 자동으로 포맷팅 적용

---

## 성능 최적화

### 제안 지연 시간
**Name**: 제안 딜레이
**Key**: `editor.quickSuggestionsDelay`
**Value**: `10`
**Description**: 제안 표시 전 대기 시간 (밀리초)

### 캐싱
**Name**: 제안 캐싱
**Key**: `github.copilot.editor.enableCodeLens`
**Value**: `true`
**Description**: CodeLens로 추가 정보 표시

### 백그라운드 처리
**Name**: 백그라운드 인덱싱
**Key**: `github.copilot.advanced.backgroundIndexing`
**Value**: `true`
**Description**: 백그라운드에서 코드베이스 인덱싱

---

## 실험적 기능 (Experimental)

### 채팅 기록 표시
**Name**: 채팅 기록 보기
**Key**: `chat.emptyState.history.enabled`
**Value**: `true`
**Description**: Chat 뷰의 빈 상태에서 최근 채팅 기록 표시

### 브라우저 요소 전송
**Name**: 브라우저 요소를 채팅으로
**Key**: `chat.sendElementsToChat.enabled`
**Value**: `true`
**Description**: Simple Browser의 요소를 채팅 컨텍스트로 전송

### 중첩 AGENTS.md
**Name**: 하위 폴더 AGENTS.md 사용
**Key**: `chat.useNestedAgentsMdFiles`
**Value**: `true`
**Description**: 워크스페이스 하위 폴더의 AGENTS.md 파일도 컨텍스트로 사용

### 커스텀 OpenAI 모델
**Name**: 커스텀 OpenAI 호환 모델
**Key**: `github.copilot.chat.customOAIModels`
**Value**: `[]`
**Description**: 채팅에 사용할 커스텀 OpenAI 호환 모델 설정

### Git 기록 기반 파일 제안
**Name**: Git 기록에서 관련 파일 제안
**Key**: `github.copilot.chat.edits.suggestRelatedFilesFromGitHistory`
**Value**: `true`
**Description**: Git 기록에서 관련 파일을 채팅 컨텍스트로 제안

### Agent 사고 방식
**Name**: Agent 사고 토큰 표시
**Key**: `chat.agent.thinkingStyle`
**Value**: `"fixedScrolling"`
**Description**: 채팅에서 사고 토큰 표시 방식 설정 (fixedScrolling/streaming/hidden)

### 커스텀 Agent 하위 사용
**Name**: 하위 Agent에서 커스텀 Agent 사용
**Key**: `chat.customAgentInSubagent.enabled`
**Value**: `true`
**Description**: 하위 Agent에서 커스텀 Agent 사용 활성화

### MCP 자동 시작
**Name**: MCP 서버 자동 시작
**Key**: `chat.mcp.autoStart`
**Value**: `"newAndOutdated"`
**Description**: MCP 구성 변경 감지 시 자동으로 서버 시작 (newAndOutdated/all/none)

### Agent Todo 리스트 위치
**Name**: Todo 리스트 컨트롤 위치
**Key**: `chat.agent.todoList.position`
**Value**: `"default"`
**Description**: 채팅에서 todo 리스트 컨트롤의 가시성 및 위치 설정

### 새 워크스페이스 생성
**Name**: 워크스페이스 스캐폴딩 도구
**Key**: `github.copilot.chat.newWorkspaceCreation.enabled`
**Value**: `true`
**Description**: 채팅에서 새 워크스페이스 스캐폴딩 도구 활성화

### Agent 사고 도구
**Name**: Agent 사고 도구 활성화
**Key**: `github.copilot.chat.agent.thinkingTool`
**Value**: `true`
**Description**: Agent 사용 시 사고 도구 활성화

### Agent 대화 요약
**Name**: Agent 대화 기록 자동 요약
**Key**: `github.copilot.chat.summarizeAgentConversationHistory.enabled`
**Value**: `true`
**Description**: 컨텍스트 창이 가득 찰 때 Agent 대화 기록 자동 요약

### 가상 도구 임계값
**Name**: 가상 도구 사용 임계값
**Key**: `github.copilot.chat.virtualTools.threshold`
**Value**: `128`
**Description**: 가상 도구를 사용할 도구 수 임계값 (128개 도구 제한 넘기기)

### Agent 세션 뷰
**Name**: 채팅 세션 뷰 위치
**Key**: `chat.agentSessionsViewLocation`
**Value**: `"sidebar"`
**Description**: 채팅 세션 뷰 활성화/비활성화 (disabled/sidebar/panel)

### 인라인 채팅 줄 힌트
**Name**: 빈 줄에 인라인 채팅 힌트
**Key**: `inlineChat.lineEmptyHint`
**Value**: `true`
**Description**: 빈 줄에서 에디터 인라인 채팅 힌트 표시

### 자연어 인라인 채팅
**Name**: 자연어 자동 인라인 채팅
**Key**: `inlineChat.lineNaturalLanguageHint`
**Value**: `true`
**Description**: 줄이 주로 단어로 구성되면 에디터 인라인 채팅 자동 트리거

### 시간적 컨텍스트
**Name**: 최근 파일 컨텍스트 포함
**Key**: `github.copilot.chat.editor.temporalContext.enabled`
**Value**: `true`
**Description**: 에디터 인라인 채팅 컨텍스트에 최근 본/편집한 파일 포함

### 커밋 메시지 생성 지시사항
**Name**: 커밋 메시지 커스텀 지시사항
**Key**: `github.copilot.chat.commitMessageGeneration.instructions`
**Value**: `[]`
**Description**: AI로 커밋 메시지 생성 시 커스텀 지시사항

### PR 설명 생성 지시사항
**Name**: PR 제목/설명 커스텀 지시사항
**Key**: `github.copilot.chat.pullRequestDescriptionGeneration.instructions`
**Value**: `[]`
**Description**: AI로 PR 제목 및 설명 생성 시 커스텀 지시사항

### 테스트 생성 CodeLens
**Name**: 테스트 생성 CodeLens 표시
**Key**: `github.copilot.chat.generateTests.codeLens`
**Value**: `true`
**Description**: 테스트 커버리지에 포함되지 않은 심볼에 테스트 생성 CodeLens 표시

### 테스트 설정
**Name**: 테스트 설정 intent 활성화
**Key**: `github.copilot.chat.setupTests.enabled`
**Value**: `true`
**Description**: 실험적 /setupTests intent 및 /tests 생성 프롬프팅 활성화

### 노트북 생성
**Name**: 노트북 생성 액션
**Key**: `notebook.experimental.generate`
**Value**: `true`
**Description**: 노트북 인라인 채팅으로 코드 셀 생성하는 Generate 액션 활성화

### 새 노트북 편집
**Name**: 편집 모드에서 새 노트북 생성
**Key**: `github.copilot.chat.edits.newNotebook.enabled`
**Value**: `true`
**Description**: 편집 모드에서 새 노트북 파일을 만드는 노트북 도구 활성화

### 노트북 셀 실행 추적
**Name**: 실행 중인 셀 표시
**Key**: `github.copilot.chat.notebook.followCellExecution.enabled`
**Value**: `true`
**Description**: 에디터에서 현재 실행 중인 셀 표시

---

## 고급 설정

### 프록시 설정
**Name**: HTTP 프록시
**Key**: `github.copilot.advanced.proxyUrl`
**Value**: `""`
**Description**: 프록시 서버 URL (필요한 경우)

### 디버그 모드
**Name**: 디버그 로깅
**Key**: `github.copilot.advanced.debug`
**Value**: `false`
**Description**: 디버그 정보 로깅 (문제 해결 시만)

### 텔레메트리
**Name**: 사용 데이터 수집
**Key**: `github.copilot.advanced.telemetry`
**Value**: `true`
**Description**: 서비스 개선을 위한 익명 데이터 수집

### 파일 제외
**Name**: 제외할 파일 패턴
**Key**: `github.copilot.advanced.excludedFiles`
**Value**: `["**/node_modules/**", "**/dist/**", "**/.git/**"]`
**Description**: Copilot이 무시할 파일 패턴

### 길이 제한
**Name**: 제안 최대 길이
**Key**: `github.copilot.advanced.length`
**Value**: `500`
**Description**: 단일 제안의 최대 문자 수

### 다중 제안
**Name**: 대체 제안 표시
**Key**: `github.copilot.editor.enableAlternativeSuggestions`
**Value**: `true`
**Description**: 여러 제안 중 선택 가능

### 언어별 설정
**Name**: Python 특화 설정
**Key**: `[python]`
**Value**: `{"editor.suggest.snippetsPreventQuickSuggestions": false}`
**Description**: Python 파일에서 스니펫과 제안 함께 표시

### 파일 타입별 활성화
**Name**: Markdown에서 Copilot
**Key**: `github.copilot.enable`
**Value**: `{"markdown": true}`
**Description**: 특정 파일 타입에서만 활성화

---

## 🔧 MCP (Model Context Protocol) 서버 설정

### File System Server
**Name**: filesystem
**Description**: 파일 시스템 작업
**Command**: `npx -y @modelcontextprotocol/server-filesystem`

### Git Server
**Name**: git
**Description**: Git 저장소 작업
**Command**: `npx -y @modelcontextprotocol/server-git`

### GitHub Server
**Name**: github
**Description**: GitHub API 통합
**Command**: `npx -y @modelcontextprotocol/server-github`
**Environment**: `GITHUB_PERSONAL_ACCESS_TOKEN`

### Brave Search Server
**Name**: brave-search
**Description**: 웹 검색 기능
**Command**: `npx -y @modelcontextprotocol/server-brave-search`
**Environment**: `BRAVE_API_KEY`

### Memory Server
**Name**: memory
**Description**: 지식 그래프 메모리
**Command**: `npx -y @modelcontextprotocol/server-memory`

### PostgreSQL Server
**Name**: postgres
**Description**: PostgreSQL 데이터베이스
**Command**: `npx -y @modelcontextprotocol/server-postgres`
**Environment**: `POSTGRES_CONNECTION_STRING`

### Puppeteer Server
**Name**: puppeteer
**Description**: 브라우저 자동화
**Command**: `npx -y @modelcontextprotocol/server-puppeteer`

### SQLite Server
**Name**: sqlite
**Description**: SQLite 데이터베이스
**Command**: `npx -y @modelcontextprotocol/server-sqlite`

---

## 💡 추천 설정 조합

### 초급 사용자
```json
{
  "github.copilot.enable": {"*": true},
  "github.copilot.editor.enableAutoCompletions": true,
  "github.copilot.inlineSuggest.enable": true,
  "editor.inlineSuggest.enabled": true,
  "github.copilot.chat.enabled": true
}
```

### 중급 사용자 (추천)
```json
{
  "github.copilot.enable": {"*": true},
  "github.copilot.editor.enableAutoCompletions": true,
  "github.copilot.editor.enableCodeActions": true,
  "github.copilot.inlineSuggest.enable": true,
  "github.copilot.chat.enabled": true,
  "github.copilot.chat.welcomeMessage": "first",
  "editor.inlineSuggest.enabled": true,
  "editor.suggest.preview": true,
  "editor.quickSuggestions": {
    "other": true,
    "comments": false,
    "strings": false
  }
}
```

### 고급 사용자 (전체 기능 + 실험적 기능)
```json
{
  "github.copilot.enable": {"*": true},
  "github.copilot.editor.enableAutoCompletions": true,
  "github.copilot.editor.enableCodeActions": true,
  "github.copilot.inlineSuggest.enable": true,
  "github.copilot.chat.enabled": true,
  "github.copilot.chat.welcomeMessage": "always",
  "github.copilot.chat.experimental.agentEnabled": true,
  "github.copilot.chat.experimental.multiFileEdits": true,
  "github.copilot.chat.experimental.terminalCommands": true,
  "github.copilot.chat.commitMessageGeneration": true,
  "github.copilot.chat.testGeneration": true,
  "github.copilot.chat.docGeneration": true,
  "editor.inlineSuggest.enabled": true,
  "editor.suggest.preview": true,
  "editor.suggest.showStatusBar": true,
  "editor.quickSuggestions": {
    "other": true,
    "comments": true,
    "strings": true
  },
  "editor.acceptSuggestionOnEnter": "on",
  "editor.tabCompletion": "on",
  "github.copilot.editor.enableAlternativeSuggestions": true,
  "github.copilot.advanced.backgroundIndexing": true,
  "chat.emptyState.history.enabled": true,
  "chat.sendElementsToChat.enabled": true,
  "chat.useNestedAgentsMdFiles": true,
  "github.copilot.chat.edits.suggestRelatedFilesFromGitHistory": true,
  "chat.agent.thinkingStyle": "fixedScrolling",
  "chat.customAgentInSubagent.enabled": true,
  "chat.mcp.autoStart": "newAndOutdated",
  "github.copilot.chat.newWorkspaceCreation.enabled": true,
  "github.copilot.chat.agent.thinkingTool": true,
  "github.copilot.chat.summarizeAgentConversationHistory.enabled": true,
  "inlineChat.lineNaturalLanguageHint": true,
  "github.copilot.chat.editor.temporalContext.enabled": true,
  "github.copilot.chat.generateTests.codeLens": true,
  "github.copilot.chat.setupTests.enabled": true,
  "notebook.experimental.generate": true,
  "github.copilot.chat.edits.newNotebook.enabled": true
}
```

---

## 📝 자동화 가능한 모든 설정 체크리스트

### 핵심 기능
- [ ] `github.copilot.enable` - 전역 활성화
- [ ] `github.copilot.editor.enableAutoCompletions` - 자동완성
- [ ] `github.copilot.editor.enableCodeActions` - 코드 액션
- [ ] `github.copilot.inlineSuggest.enable` - 인라인 제안
- [ ] `github.copilot.chat.enabled` - Chat 활성화
- [ ] `github.copilot.chat.welcomeMessage` - 환영 메시지
- [ ] `github.copilot.chat.experimental.agentEnabled` - Agent 모드
- [ ] `github.copilot.chat.experimental.multiFileEdits` - 멀티파일 편집
- [ ] `github.copilot.chat.commitMessageGeneration` - 커밋 메시지 생성
- [ ] `github.copilot.chat.testGeneration` - 테스트 생성
- [ ] `github.copilot.chat.docGeneration` - 문서 생성
- [ ] `editor.inlineSuggest.enabled` - 에디터 인라인 제안
- [ ] `editor.suggest.preview` - 제안 미리보기
- [ ] `editor.quickSuggestions` - 빠른 제안
- [ ] `editor.acceptSuggestionOnEnter` - Enter로 수락
- [ ] `editor.tabCompletion` - Tab 완성
- [ ] `editor.suggest.showStatusBar` - 상태바 표시
- [ ] `github.copilot.editor.enableAlternativeSuggestions` - 대체 제안
- [ ] `github.copilot.advanced.backgroundIndexing` - 백그라운드 인덱싱

### 실험적 기능 (Experimental)
- [ ] `chat.emptyState.history.enabled` - 채팅 기록 표시
- [ ] `chat.sendElementsToChat.enabled` - 브라우저 요소를 채팅으로
- [ ] `chat.useNestedAgentsMdFiles` - 중첩 AGENTS.md 사용
- [ ] `github.copilot.chat.customOAIModels` - 커스텀 OpenAI 모델
- [ ] `github.copilot.chat.edits.suggestRelatedFilesFromGitHistory` - Git 기록 기반 파일 제안
- [ ] `chat.agent.thinkingStyle` - Agent 사고 방식 표시
- [ ] `chat.customAgentInSubagent.enabled` - 하위 Agent에서 커스텀 Agent
- [ ] `chat.mcp.autoStart` - MCP 서버 자동 시작
- [ ] `chat.agent.todoList.position` - Todo 리스트 위치
- [ ] `github.copilot.chat.newWorkspaceCreation.enabled` - 워크스페이스 스캐폴딩
- [ ] `github.copilot.chat.agent.thinkingTool` - Agent 사고 도구
- [ ] `github.copilot.chat.summarizeAgentConversationHistory.enabled` - 대화 자동 요약
- [ ] `github.copilot.chat.virtualTools.threshold` - 가상 도구 임계값
- [ ] `chat.agentSessionsViewLocation` - Agent 세션 뷰 위치
- [ ] `inlineChat.lineEmptyHint` - 빈 줄 인라인 채팅 힌트
- [ ] `inlineChat.lineNaturalLanguageHint` - 자연어 인라인 채팅
- [ ] `github.copilot.chat.editor.temporalContext.enabled` - 시간적 컨텍스트
- [ ] `github.copilot.chat.commitMessageGeneration.instructions` - 커밋 메시지 지시사항
- [ ] `github.copilot.chat.pullRequestDescriptionGeneration.instructions` - PR 설명 지시사항
- [ ] `github.copilot.chat.generateTests.codeLens` - 테스트 생성 CodeLens
- [ ] `github.copilot.chat.setupTests.enabled` - 테스트 설정
- [ ] `notebook.experimental.generate` - 노트북 생성
- [ ] `github.copilot.chat.edits.newNotebook.enabled` - 새 노트북 편집
- [ ] `github.copilot.chat.notebook.followCellExecution.enabled` - 노트북 셀 실행 추적

---

## 🚀 빠른 시작

1. **기본 설정 적용**: 초급 사용자 설정으로 시작
2. **Chat 사용해보기**: `Ctrl+Alt+I`로 Chat 열기
3. **Inline Chat 시도**: 코드 선택 후 `Ctrl+I`
4. **Agent 체험**: Chat에서 "Create a simple web app" 요청
5. **설정 조정**: 필요에 따라 중급/고급 설정으로 업그레이드

---

**문서 버전**: 1.0.0  
**최종 업데이트**: 2025-11-30  
**출처**: [VS Code Copilot Documentation](https://code.visualstudio.com/docs/copilot/overview)
