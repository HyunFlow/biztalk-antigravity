# AGENTS.md — 업무 말투 변환기 (biztalk_antigravity)

이 문서는 **업무 말투 변환기** 프로젝트를 개발할 때 Antigravity 에이전트가 참고해야 할 프로젝트 개요, 구조, 그리고 개발 규칙을 정의합니다.

---

## 1. 프로젝트 개요

- **프로젝트명**: 업무 말투 변환기 (`biztalk_antigravity`)
- **목적**: 사용자가 편하게 입력한 문장을 수신 대상에 맞는 적절한 비즈니스 언어로 자동 변환해주는 웹 서비스 (One Day 바이브 코딩 프로젝트)
- **핵심 문서**:
  - [개요서_업무말투변환기.md](./개요서_업무말투변환기.md): 서비스 목적, 대상 사용자, 핵심 기능 요약
  - [PRD_업무말투변환기.md](./PRD_업무말투변환기.md): 완료 기준, 기술 스택, API 명세, 구현 순서

### 핵심 기능 (F-01 ~ F-06)
1. **텍스트 입력**: 변환할 원문 입력 (`text`)
2. **수신 대상 선택 (4종)**:
   - `boss`: 상사 / 임원 (격식 있는 경어체, 공손하고 간결하게)
   - `colleague`: 타팀 동료 (정중하되 협조적인 업무 어조)
   - `client`: 고객 / 외부 (친절하고 신뢰감을 주는 서비스 어조)
   - `team`: 팀 내 동료 (간결하고 실무적인 어조)
3. **말투 변환 처리**: FastAPI → LangChain → Upstage `solar-pro4` 호출
4. **결과 출력 및 로딩 표시**: 변환 중 상태 표시 및 변환 결과 화면 출력
5. **결과 복사**: 변환된 텍스트 클립보드 복사

---

## 2. 기술 스택 및 아키텍처

```text
[프론트엔드]                 [백엔드]                    [AI 모델]
HTML5 / CSS3 / JS   --->   Python FastAPI / Uvicorn ---> Upstage Solar-pro4
(frontend/index.html)      (backend/main.py)             (langchain-upstage)
```

| 영역       | 기술                             | 비고                                                 |
| ---------- | -------------------------------- | ---------------------------------------------------- |
| 프론트엔드 | HTML5 / CSS3 / Vanilla JS (ES6+) | 별도 프레임워크 없음                                 |
| 백엔드     | Python 3.11+ / FastAPI / Uvicorn | CORS, Static Page(`index.html`) 라우팅, `/docs` 제공 |
| AI 연동    | `langchain`, `langchain-upstage` | 모델: `solar-pro4`                                   |
| 환경 변수  | `python-dotenv`                  | `.env` 내 `UPSTAGE_API_KEY` 관리                     |
| 배포       | GitHub / Vercel                  | 프론트엔드 및 백엔드 배포                            |

---

## 3. 디렉토리 구조

### 현재 상태 (초기 세팅 단계)
현재 저장소에는 기획 문서와 에이전트 설정 파일만 존재하며, `backend/` 및 `frontend/` 코드는 구현 전 상태입니다.
- `.agents/`: MCP 설정(`mcp_config.json`) 및 스킬(`.agents/skills/frontend-design`, `.agents/skills/karpathy-guidelines`)
- `.env`: API 키 등 환경 변수 (Git 제외)
- `.gitignore`: `mcp_config.json`, `.env`, `.env.*` 제외 설정됨
- `개요서_업무말투변환기.md`, `PRD_업무말투변환기.md`

### 목표 구조 (PRD 기준)
```text
biztalk_antigravity/
├── .venv/                        # Python 가상환경
├── backend/
│   ├── main.py                   # FastAPI 앱, CORS, 정적 파일 라우팅
│   ├── requirements.txt          # 의존성 최신 버전 명시
│   ├── models/
│   │   └── schemas.py            # Pydantic 요청/응답 모델
│   ├── prompts/
│   │   └── templates.py          # 수신 대상(4종)별 프롬프트 템플릿
│   ├── services/
│   │   └── tone_converter.py     # LangChain + Solar-pro4 연동 로직
│   └── routers/
│       └── convert.py            # POST /api/convert 라우터
├── frontend/
│   ├── index.html                # 메인 화면
│   ├── css/
│   │   └── style.css             # 스타일시트
│   └── js/
│       └── app.js                # API 호출 및 UI 상호작용
├── .env                          # 환경 변수 (절대 커밋 금지)
├── .gitignore
├── AGENTS.md
├── PRD_업무말투변환기.md
└── 개요서_업무말투변환기.md
```

---

## 4. Antigravity 개발 규칙

### 4-1. 바이브 코딩 3원칙 (PRD 준수)
1. **완료 기준 우선 (Scope Lock)**:
   - [PRD_업무말투변환기.md](./PRD_업무말투변환기.md)의 완료 체크리스트와 필수 기능(F-01~F-06)에 집중한다.
   - **제외 기능**(로그인/회원 기능, 변환 이력 저장 및 DB 구성, 과도한 디자인 고도화, 복잡한 에러 재시도 로직 등)은 사용자가 명시적으로 요청하지 않는 한 임의로 추가하지 않는다.
2. **조사 먼저, 구현 나중**:
   - `langchain-upstage`, `solar-pro4`, `fastapi` 등 외부 라이브러리/API 연동 전에는 반드시 최신 버전과 사용법을 먼저 조사·확인한 뒤 구현한다.
   - `.agents/mcp_config.json`에 설정된 `context7` MCP 등을 적극 활용해 최신 라이브러리 문서를 확인한다.
3. **버그 분석 먼저, 수정 나중**:
   - 에러가 발생하면 즉시 코드를 추측으로 수정하지 않는다. 원인을 먼저 분석해 사용자에게 설명한 뒤 수정을 진행한다.

### 4-2. 코드 작성 및 품질 원칙 (Karpathy Guidelines 반영)
- **추측 금지**: 요구사항이나 구현 방식이 모호하면 임의로 결정하지 말고 가정과 선택지를 명시해 질문한다.
- **단순성 우선**: One Day 프로젝트 규모에 맞게 최소한의 명확한 코드만 작성한다. 단일 사용 목적의 과도한 추상화나 불필요한 설정 옵션을 만들지 않는다.
- **외과적 변경 (Surgical Changes)**: 요청된 작업과 직접 관련된 파일과 코드만 수정하며, 기존 문서나 무관한 코드를 임의로 리팩토링하지 않는다.
- **검증 기반 완료**: 구현 후에는 로컬 서버 기동, `/health` 및 `/api/convert` 호출, `/docs` 확인, UI 동작 등 검증 기준을 직접 확인한다.

### 4-3. API 및 명세 준수
- `GET /health` → `{"status": "ok"}` 반환
- `POST /api/convert`:
  - 요청: `{"text": string, "target_audience": "boss" | "colleague" | "client" | "team"}`
  - 응답(200): `{"converted_text": string, "target_audience": string, "original_text": string}`
  - 오류: 입력 검증 실패 시 `422`, LLM API 오류 시 `500`
- FastAPI에서 `frontend/index.html` 정적 페이지 라우팅 및 CORS 설정, Swagger UI(`/docs`)를 지원한다.

### 4-4. 프론트엔드 디자인 가이드
- 프레임워크 없는 HTML5 / CSS3 / Vanilla JS를 사용한다.
- UI 작업 시 `.agents/skills/frontend-design/SKILL.md`의 원칙을 참고하되, 핵심 사용성(입력창, 4종 대상 선택 버튼, 변환 버튼, 로딩 표시, 결과 출력, 복사 버튼)을 해치지 않는 선에서 깔끔하게 구성한다.

### 4-5. 보안 및 환경 관리
- `.env` 파일의 내용(API 키, 토큰 등)은 절대 읽거나 터미널에 출력하거나 Git에 커밋하지 않는다.
- `.gitignore`에 `.env`, `.env.*`, `mcp_config.json`, `__pycache__/`, `*.pyc`, `.venv/` 등이 포함되어 있는지 항상 확인한다.
- 프로덕션 배포(Vercel) 전 `app.js`의 `API_BASE` 및 백엔드 `allow_origins` 설정을 점검한다.

---

## 5. 로컬 실행 및 확인 명령어

```powershell
# 1. 가상환경 활성화 (Windows PowerShell)
.venv\Scripts\Activate.ps1

# 2. 의존성 설치
pip install -r backend/requirements.txt

# 3. 백엔드 서버 실행 (backend 폴더 기준)
cd backend
uvicorn main:app --reload --port 8000
```

- **Swagger UI**: `http://localhost:8000/docs`
- **Health Check**: `http://localhost:8000/health`

---

## 6. @PRD_업무말투변환기.md 문서와 AGENTS.md 문서 항상 최신화 하기
- 모든 변경사항이 발생하면 (예를 들어 기능이나 요구사항이 변경 되거나, 화면명세가 변경되거나, Source Code가 변경 되거나 라이브러리 버전이 변경되면) 관련된 markdown 문서들도 반드시 업데이트 합니다. 
- 구현이 완료된 사항들은 `@PRD_업무말투변환기.md\2. 완료 체크리스트`에 모두 체크표시를 해서 완료 되었음을 반드시 표시하세요.
- `@PRD_업무말투변환기.md\8. 단계별 구현 순서` 에서도 단계별로 구현이 완료되면 체크표시를 해서 완료 되었음을 반드시 표시하세요.

---

## 7. Plan 수립한 결과를 @plans/ 폴더에 md 형식으로 저장하세요.
- 단계별 구현을 요청하면 먼저 단계별 plan markdown 문서를 @plans/ 폴더 아래에 작성하세요.
- plan을 먼저 작성하고 반드시 확인을 받으세요. 