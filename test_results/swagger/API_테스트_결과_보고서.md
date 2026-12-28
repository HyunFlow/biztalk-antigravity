# Swagger UI API 자동 테스트 결과 보고서

## 1. 테스트 개요

- **대상 URL**: `http://localhost:8000/docs` (`업무 말투 변환기 API`)
- **테스트 일시**: 2026-12-28 16:11:37 (KST) / `2026-12-28T07:11:37Z`
- **테스트 도구**: Playwright (`playwright-core`, Headless Chromium)
- **테스트 결과 요약**: **전체 2건 중 2건 통과 (PASS 100%)**

| No | 엔드포인트 | 메서드 | 요청 URL | 예상 상태 코드 | 실제 상태 코드 | 소요 시간 | 결과 |
| :-: | :--- | :---: | :--- | :---: | :---: | :---: | :---: |
| 1 | `/health` | `GET` | `http://localhost:8000/health` | `200` | `200` | 767 ms | **PASS** |
| 2 | `/api/convert` | `POST` | `http://localhost:8000/api/convert` | `200` | `200` | 2,793 ms | **PASS** |

---

## 2. Swagger UI 초기 화면

- 페이지 타이틀 `업무 말투 변환기 API - Swagger UI` 및 등록된 엔드포인트(`POST /api/convert`, `GET /health`, `GET /`)와 스키마(`ConvertRequest`, `ConvertResponse`, `HTTPValidationError`, `ValidationError`) 정상 로딩을 확인했습니다.

![Swagger UI 초기 화면](./01_swagger_overview.png)

---

## 3. 상세 테스트 결과

### 3-1. `GET /health`

- **목적**: FastAPI 백엔드 서버의 헬스 체크 상태 확인
- **요청 정보**: 파라미터 없음
- **검증 항목**:
  - HTTP 응답 상태 코드가 `200`인지 확인 → **통과 (`200`)**
  - 응답 JSON의 `status` 필드 값이 `"ok"`인지 확인 → **통과 (`"ok"`)**
- **실제 응답 본문**:
  ```json
  {
    "status": "ok"
  }
  ```

![GET /health 테스트 결과](./02_health_get_result.png)

---

### 3-2. `POST /api/convert`

- **목적**: 입력 원문을 지정된 수신 대상(`boss`)의 비즈니스 말투로 변환하는 API 동작 및 스키마 검증
- **요청 본문 (Request Body)**:
  ```json
  {
    "text": "팀장님, 오늘 오후 회의 자료 다 만들었으니까 검토 좀 해주세요.",
    "target_audience": "boss"
  }
  ```
- **검증 항목**:
  - HTTP 응답 상태 코드가 `200`인지 확인 → **통과 (`200`)**
  - `converted_text` 필드가 비어 있지 않은 문자열인지 확인 → **통과**
  - `target_audience` 필드가 요청값(`"boss"`)과 일치하는지 확인 → **통과 (`"boss"`)**
  - `original_text` 필드가 요청 원문과 일치하는지 확인 → **통과**
- **실제 응답 본문**:
  ```json
  {
    "converted_text": "팀장님, 오늘 오후 회의 자료를 모두 작성하였습니다. 바쁘시더라도 시간 내어 검토해 주시기 바랍니다.",
    "target_audience": "boss",
    "original_text": "팀장님, 오늘 오후 회의 자료 다 만들었으니까 검토 좀 해주세요."
  }
  ```

![POST /api/convert 테스트 결과](./03_convert_post_result.png)

---

## 4. 산출물 목록

- 보고서: `test_results/swagger/API_테스트_결과_보고서.md`
- 캡처 이미지:
  - `test_results/swagger/01_swagger_overview.png`
  - `test_results/swagger/02_health_get_result.png`
  - `test_results/swagger/03_convert_post_result.png`
