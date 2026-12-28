# STEP 4. 배포 계획 (Deployment Plan)

[PRD_업무말투변환기.md](../PRD_업무말투변환기.md)의 **2. 완료 체크리스트 > 배포** 및 **8. 단계별 구현 순서 > STEP 4. 배포**를 완료하기 위한 실행 계획입니다.

---

## 1. 목표 및 완료 기준

- [ ] GitHub 레포지토리에 코드가 올라가 있다
- [ ] Vercel에 프론트엔드와 백엔드를 같이 배포한다
- [ ] Vercel에서 프론트엔드가 정상 접속된다
- [ ] 배포된 URL에서 실제 변환이 작동한다

---

## 2. 세부 실행 단계

### 2-1. 배포 전 코드 및 설정 점검 (로컬)
1. **백엔드 임포트 경로 보완 (`backend/main.py`)**
   - Vercel `@vercel/python` 런타임은 프로젝트 루트 기준으로 `backend/main.py`를 로드하므로, `backend/` 폴더가 `sys.path`에 포함되도록 `backend/main.py` 상단에 경로 추가 로직을 반영합니다.
   - 이를 통해 `from routers import convert`, `from models.schemas import ...`, `from services.tone_converter import ...`, `from prompts.templates import PROMPTS` 임포트가 Vercel 환경에서도 정상 동작하도록 합니다.
2. **프론트엔드 API 주소 환경 분기 (`frontend/js/app.js`)**
   - 현재 `const API_BASE = "http://localhost:8000";`으로 고정되어 있으므로, 로컬 실행과 Vercel 동일 도메인 배포 모두에서 동작하도록 분기 처리합니다.
   - 예: `localhost` / `127.0.0.1` 접속 시 `http://localhost:8000`, 배포 도메인 접속 시 `""` (상대 경로 `/api/convert` 호출).
3. **Vercel 설정 및 의존성 확인**
   - 루트 `vercel.json`: `@vercel/python` (`backend/main.py`), `@vercel/static` (`frontend/**`), `/api/(.*)`·`/health`·정적 파일 라우팅 확인 (작성 완료, `/docs`·`/openapi.json` 제외됨).
   - 루트 `requirements.txt`: `backend/requirements.txt`와 동일한 의존성 목록 확인 (생성 완료).
   - `.gitignore`: `.env`, `.env.*`, `.venv/`, `__pycache__/`, `mcp_config.json` 제외 여부 최종 확인.
4. **로컬 회귀 확인**
   - 수정 후 로컬에서 서버 기동 및 `GET /health`, `POST /api/convert` 동작이 기존과 동일하게 정상인지 확인합니다.

### 2-2. GitHub 레포지토리 푸시 (사용자 직접 실행)
- 에이전트 글로벌 지침(§4-1)에 따라 `git commit` 및 `git push`는 사용자가 직접 실행합니다.
- `git status`로 민감 파일(`.env` 등) 제외 여부를 확인한 뒤 `origin/main`에 푸시합니다.

### 2-3. Vercel 배포 및 환경 변수 설정
1. Vercel 대시보드에서 GitHub 저장소(`HyunFlow/biztalk-antigravity`)를 Import합니다.
2. **Environment Variables**에 `UPSTAGE_API_KEY`를 등록합니다.
3. 프로젝트 루트(`vercel.json` 기준)로 배포(`Deploy`)를 실행하고 빌드 로그에 오류가 없는지 확인합니다.

### 2-4. 배포 URL 동작 검증
1. 배포된 도메인(`https://<project>.vercel.app/`) 접속 시 화면 및 CSS/JS가 정상 로딩되는지 확인합니다.
2. `GET https://<project>.vercel.app/health` 호출 시 `{"status": "ok"}`가 반환되는지 확인합니다.
3. 배포된 UI에서 원문 입력 → 수신 대상 선택 → `[변환하기]` 클릭 시 실제 변환 결과가 출력되고 `[복사하기]`가 동작하는지 확인합니다.

### 2-5. 문서 최신화
- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md)의 `2. 완료 체크리스트 > 배포` 및 `8. 단계별 구현 순서 > STEP 4. 배포` 항목을 완료(`[x]`)로 업데이트합니다.

---

## 3. 확인 요청

위 계획대로 **2-1단계(배포 전 코드 보완: `backend/main.py` 및 `frontend/js/app.js` 수정 및 로컬 확인)**부터 진행해도 될까요?
