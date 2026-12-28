# STEP 2. 백엔드 구현 계획

## 1. 목표
`PRD_업무말투변환기.md`의 `8. 단계별 구현 순서 > STEP 2. 백엔드 구현` 및 `2. 완료 체크리스트 > 백엔드` 항목을 완료한다.

---

## 2. 사전 조사 결과 (원칙 2 준수)
- `langchain-upstage==0.7.7`의 `ChatUpstage`는 `from langchain_upstage import ChatUpstage`로 임포트한다.
- 주요 파라미터로 `model_name` (또는 `model="solar-pro4"`), `temperature`, `upstage_api_key`(미지정 시 환경 변수 `UPSTAGE_API_KEY` 자동 참조)를 지원한다.
- FastAPI(`0.169.1`) + Pydantic(`2.14.4`) + Uvicorn(`0.58.0`) + `python-dotenv`(`1.2.5`) 조합으로 구성한다.

---

## 3. 세부 구현 계획

### 0. 패키지 초기화 (`__init__.py`)
- 원격 저장소(`inspirecamp8/biztalk-antigravity`) 구조와 일치하도록 빈 `__init__.py` 파일 생성:
  - `backend/__init__.py`
  - `backend/models/__init__.py`
  - `backend/prompts/__init__.py`
  - `backend/routers/__init__.py`
  - `backend/services/__init__.py`

### 1. `backend/models/schemas.py` — 데이터 모델 정의
- `TargetAudience = Literal["boss", "colleague", "client", "team"]`
- `ConvertRequest(BaseModel)`:
  - `text: str` (`Field(..., min_length=1)` 및 공백만 입력된 경우 검증 실패 처리)
  - `target_audience: TargetAudience`
- `ConvertResponse(BaseModel)`:
  - `converted_text: str`
  - `target_audience: str`
  - `original_text: str`

### 2. `backend/prompts/templates.py` — 프롬프트 템플릿 작성
- 수신 대상 4종(`boss`, `colleague`, `client`, `team`)별 시스템 프롬프트를 `PROMPTS` 딕셔너리에 정의:
  - `boss`: 상사 / 임원 (격식 있는 경어체, 공손하고 간결하게)
  - `colleague`: 타팀 동료 (정중하되 협조적인 업무 어조)
  - `client`: 고객 / 외부 (친절하고 신뢰감을 주는 서비스 어조)
  - `team`: 팀 내 동료 (간결하고 실무적인 어조)

### 3. `backend/services/tone_converter.py` — 핵심 변환 로직 구현
- `python-dotenv`의 `load_dotenv()`로 `.env` 내 `UPSTAGE_API_KEY` 로드
- `ChatUpstage(model="solar-pro4")` 인스턴스를 사용하여 `SystemMessage`(대상별 프롬프트)와 `HumanMessage`(원문 `text`)를 전달해 변환 결과 문자열 반환
- `convert_tone(text: str, target_audience: str) -> str` 함수 구현

### 4. `backend/routers/convert.py` — API 라우터 구현
- `APIRouter()` 생성 및 `POST /convert` 엔드포인트 구현 (`main.py`에서 `prefix="/api"`로 등록)
- 요청 모델: `ConvertRequest`, 응답 모델: `ConvertResponse`
- 입력 검증 실패 시 `422` 반환, LLM API 호출 오류 시 `500` (`{"detail": "LLM API 호출 중 오류가 발생했습니다."}`) 반환

### 5. `backend/main.py` — 메인 앱 설정
- `FastAPI` 앱 인스턴스 생성
- `CORSMiddleware` 등록 (`allow_origins=["*"]`, `allow_methods=["*"]`, `allow_headers=["*"]`)
- `GET /health` 엔드포인트 구현 → `{"status": "ok"}` 반환
- `convert.router` 등록 (`prefix="/api"`)
- Static Page(`frontend/index.html`) 라우팅 설정 (`GET /` 및 정적 리소스 서빙, `frontend/index.html` 미생성 상태에서도 앱 기동에 문제가 없도록 처리)

### 6. 로컬 서버 실행 및 검증
- `backend` 디렉토리에서 `uvicorn main:app --reload --port 8000` 실행
- `GET /health` 응답(`{"status": "ok"}`) 확인
- `GET /docs` Swagger UI 접근(200 OK) 확인
- `POST /api/convert` 호출 테스트:
  - 유효한 입력(`boss` 등) → `200 OK` 및 변환 결과 반환 확인
  - 잘못된 입력(빈 `text` 또는 미지원 `target_audience`) → `422` 반환 확인

### 7. 문서 최신화
- `PRD_업무말투변환기.md`의 `2. 완료 체크리스트 > 백엔드` 및 `8. 단계별 구현 순서 > STEP 2` 체크 표시 업데이트

---

## 4. 제외 범위 (Scope Lock)
- 로그인/회원 인증, 변환 이력 DB 저장, 복잡한 재시도 로직 등 PRD 제외 기능은 구현하지 않는다.
