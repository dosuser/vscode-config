# Copilot Configurator - 현재 기능 명세

## 프로젝트 개요
**이름**: Copilot Configurator  
**설명**: GitHub Copilot 설정을 원클릭으로 초기화하는 VS Code 확장 프로그램  
**버전**: 0.1.0  
**카테고리**: 개발자 도구

---

## 현재 구현된 기능

### 1. 프로필 적용 (Apply Profile)
**커맨드**: `copilotConfigurator.applyProfile`  
**명령어 이름**: "Copilot: Apply Profile"

**기능 설명**:
- 미리 정의된 Copilot 설정 프로필을 선택하여 적용
- VS Code의 사용자 설정에 GitHub Copilot 관련 설정을 일괄 적용
- 빠른 설정 전환 지원

**사용 방법**:
1. 명령 팔레트 (`Ctrl+Shift+P`) 열기
2. "Copilot: Apply Profile" 검색 및 선택
3. 원하는 프로필 선택
4. 설정 자동 적용

---

### 2. 프로필 미리보기 (Preview Profile)
**커맨드**: `copilotConfigurator.previewProfile`  
**명령어 이름**: "Copilot: Preview Profile JSON"

**기능 설명**:
- 프로필의 JSON 설정 내용을 적용 전에 미리 확인
- 어떤 설정이 변경될지 사전 검토 가능
- 설정 값에 대한 이해도 향상

**사용 방법**:
1. 명령 팔레트 (`Ctrl+Shift+P`) 열기
2. "Copilot: Preview Profile JSON" 검색 및 선택
3. 프로필 선택
4. JSON 형식으로 설정 내용 확인

---

## 기술 스택

### 개발 환경
- **언어**: TypeScript 5.5.0
- **타겟**: ES2020
- **VS Code API**: ^1.90.0
- **Node.js**: ^22.0.0

### 프로젝트 구조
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
└── README.md                 # 프로젝트 설명
```

---

## 빌드 및 실행

### 컴파일
```bash
npm run compile
```

### Watch 모드 (개발 중 자동 컴파일)
```bash
npm run watch
```

### 확장 프로그램 테스트 실행
- F5 키를 누르거나
- "Run Extension" 디버그 설정 실행
- Extension Development Host 창이 열림

---

## 활성화 이벤트
확장 프로그램은 다음 상황에서 활성화됩니다:
- `copilotConfigurator.applyProfile` 명령 실행 시
- `copilotConfigurator.previewProfile` 명령 실행 시

---

## 현재 제공되는 프로필 (예상)
*주: 실제 프로필은 extension.ts 구현에 따라 달라질 수 있음*

현재 코드베이스에서 구체적인 프로필 정의를 확인할 수 없으나, 일반적으로 다음과 같은 프로필들이 포함될 것으로 예상:

- **기본 프로필**: 표준 Copilot 설정
- **고급 프로필**: 모든 기능 활성화
- **최소 프로필**: 기본적인 기능만 활성화

---

## 설정되는 VS Code 항목 (예상)

GitHub Copilot 관련 주요 설정:
- `github.copilot.enable`
- `github.copilot.editor.enableAutoCompletions`
- `github.copilot.editor.enableCodeActions`
- `github.copilot.chat.enabled`
- 기타 Copilot 세부 설정

---

## 라이선스 및 배포
- **Publisher**: your-name-or-org (배포 전 변경 필요)
- **최소 VS Code 버전**: 1.90.0

---

## 문서 정보
- **작성일**: 2025-11-30
- **버전**: 0.1.0 기준



