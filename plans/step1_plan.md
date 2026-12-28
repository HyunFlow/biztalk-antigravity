# STEP 1. 환경 준비 구현 계획

## 1. 목표
`PRD_업무말투변환기.md`의 `8. 단계별 구현 순서 > STEP 1. 환경 준비` 항목을 완료한다.

## 2. 세부 작업 계획

1. **GitHub 레포지토리 확인** (완료)
   - `origin` 원격 저장소(`https://github.com/HyunFlow/biztalk-antigravity.git`) 연결 상태 확인

2. **디렉토리 구조 생성** (완료)
   - `backend/models`, `backend/prompts`, `backend/services`, `backend/routers`
   - `frontend/css`, `frontend/js`

3. **`.gitignore` 점검 및 보완** (완료)
   - `.env`, `.env.*`, `mcp_config.json`, `__pycache__/`, `*.pyc`, `.venv/` 포함 여부 확인 및 반영

4. **`.env` 파일 확인** (완료)
   - 프로젝트 루트에 `.env` 파일 존재 확인 (보안상 내용 열람 및 출력 금지)

5. **`backend/requirements.txt` 작성** (완료)
   - 최신 버전 조사 후 명시:
     - `fastapi==0.169.1`
     - `uvicorn==0.58.0`
     - `langchain==1.7.1`
     - `langchain-upstage==0.7.7`
     - `python-dotenv==1.2.5`
     - `pydantic==2.14.4`

6. **가상환경(`.venv`) 생성 및 패키지 설치** (완료)
   - `python -m venv .venv` 실행 완료
   - `.venv\Scripts\pip.exe install -r backend/requirements.txt` 실행 완료

7. **문서 최신화** (완료)
   - `PRD_업무말투변환기.md`의 `2. 완료 체크리스트`(`.env` 및 `.gitignore` 항목) 및 `8. 단계별 구현 순서 > STEP 1` 체크 표시 업데이트 완료

## 3. 검증 기준
- `.venv\Scripts\python.exe -m pip list`로 `fastapi`, `uvicorn`, `langchain`, `langchain-upstage`, `python-dotenv`, `pydantic` 설치 확인
- `.gitignore`에 민감 파일 및 `.venv/` 제외 설정 확인
