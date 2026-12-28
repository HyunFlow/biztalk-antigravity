# STEP 3. 프론트엔드 구현 계획

## 1. 목표
`PRD_업무말투변환기.md`의 `8. 단계별 구현 순서 > STEP 3. 프론트엔드 구현` 및 `2. 완료 체크리스트 > 프론트엔드` 항목을 완료한다.

---

## 2. 디자인 및 UX 방향 (`frontend-design` 가이드 반영)
- **서비스 성격**: 한국어 비즈니스 커뮤니케이션을 돕는 실무용 문장 변환 에디터
- **컬러 팔레트**:
  - 배경 (`--bg`): `#F8FAFC`
  - 작업 카드/입력면 (`--surface`): `#FFFFFF`
  - 본문 텍스트 (`--ink`): `#0F172A`
  - 보조 텍스트 (`--muted`): `#475569`
  - 경계선 (`--border`): `#CBD5E1`
  - 주요 액센트 (`--accent`): `#1D4ED8` (수신 대상 활성 상태 및 `[변환하기]` 버튼)
  - 성공 상태 (`--success`): `#0F766E` (`[복사하기]` 완료 피드백)
  - 오류 상태 (`--error`): `#B91C1C` (입력 누락 및 API 오류 안내)
- **타이포그래피**: `Pretendard`, `Noto Sans KR`, 시스템 산세리프 계열을 사용하고, 입력/출력 본문은 가독성을 위해 `15px` / `line-height: 1.65`로 통일한다.
- **레이아웃**:
  - 데스크톱: 좌측(원문 입력 + 수신 대상 4종 선택 + 변환 버튼) / 우측(변환 결과 출력 + 복사 버튼) 2단 편집기 구조
  - 모바일/태블릿: 상하 1단 스택 반응형 구조
  - 불필요한 장식 요소를 배제하고, 키보드 포커스(`:focus-visible`)와 `prefers-reduced-motion`을 준수한다.

---

## 3. 세부 구현 계획

### 1. `frontend/index.html` — HTML 구조 설계
- 시맨틱 HTML5 구조(`header`, `main`, `section`) 작성
- FastAPI 정적 서빙(`http://localhost:8000/`) 및 파일 직접 열기 모두 호환되도록 `css/style.css`, `js/app.js` 상대 경로로 연결
- 핵심 UI 요소:
  - 원문 입력창: `<textarea id="inputText">`
  - 수신 대상 4종 선택 버튼 (`.target-btn`, `data-target` 속성):
    - `boss`: 상사 / 임원
    - `colleague`: 타팀 동료
    - `client`: 고객 / 외부
    - `team`: 팀 내 동료
  - 변환 실행 버튼: `<button id="convertBtn">변환하기</button>`
  - 로딩 상태 표시 영역: `#loadingIndicator`
  - 변환 결과 출력창: `<textarea id="outputText" readonly>`
  - 복사 버튼: `<button id="copyBtn">복사하기</button>`
  - 인라인 상태/오류 메시지 영역: `#statusMessage`

### 2. `frontend/css/style.css` — CSS 스타일링
- CSS 변수 기반 토큰 정의 및 반응형 그리드 레이아웃 구현
- `.target-btn.active` 선택 상태 스타일 명확화(파란색 계열 강조 및 대비 확보)
- 버튼 호버/비활성화(`:disabled`), 로딩 스피너, 복사 완료/오류 배너 스타일 정의

### 3. `frontend/js/app.js` — JavaScript 기능 구현
- `API_BASE` 설정: `const API_BASE = "http://localhost:8000";` (PRD 명세 준수, 배포 시 변경 포인트 주석 유지)
- 수신 대상 버튼 클릭 이벤트: 단일 선택(`active` 클래스 및 `aria-pressed` 토글)
- `convertTone()` 구현:
  - 원문 공백 여부 및 수신 대상 선택 여부 검증
  - `setLoading(true)` 호출 후 `POST ${API_BASE}/api/convert` 요청
  - `response.ok` 확인 후 `converted_text`를 `#outputText`에 출력 (오류 시 상태 메시지 표시)
  - `finally` 블록에서 `setLoading(false)` 복원
- `copyResult()` 구현:
  - `navigator.clipboard.writeText()`로 결과 복사 (미지원 환경 폴백 포함)
  - 복사 완료 시 버튼/메시지 피드백 제공

### 4. 브라우저 검증
- FastAPI 서버 기동 상태에서 `http://localhost:8000/` 접속 확인
- Playwright를 이용해 UI 동작 검증:
  - 텍스트 입력 및 수신 대상 4종 버튼 토글 확인
  - `[변환하기]` 클릭 시 로딩 표시 → API 호출 → 결과 출력 확인
  - `[복사하기]` 버튼 동작 확인
  - 데스크톱/모바일 뷰포트 레이아웃 확인

### 5. 문서 최신화
- `PRD_업무말투변환기.md`의 `2. 완료 체크리스트 > 프론트엔드` (6개 항목) 및 `8. 단계별 구현 순서 > STEP 3. 프론트엔드 구현` 체크 표시 업데이트

---

## 4. 제외 범위 (Scope Lock)
- 로그인/회원 기능, 변환 이력 저장/DB, 과도한 디자인 고도화, 복잡한 에러 재시도 로직 등 PRD 제외 기능은 구현하지 않는다.
