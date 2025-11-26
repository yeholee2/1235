# Minervini AI Trader - Launch Guide

이 문서는 AI 트레이딩 대시보드를 실제 서버 및 증권사 API와 연동하여 출시하기 위한 가이드입니다.

## 🏗 시스템 아키텍처

1. **Frontend**: React (사용자 UI)
2. **Backend API**: Python FastAPI (WebSocket 서버)
3. **Data Worker**: Python + PyQt5 (키움증권 데이터 수집기)
4. **Database**: Redis (실시간 데이터 캐싱 및 메시지 브로커)

## 🚀 실행 가이드

### 0. 사전 준비 (Windows 환경 필수)

- **Redis 설치**: [Redis for Windows](https://github.com/microsoftarchive/redis/releases) 설치 후 실행 (`redis-server.exe`)
- **Python 설치**: 32-bit 버전 권장 (키움 OpenAPI 호환성)
- **라이브러리 설치**:
  ```bash
  pip install fastapi uvicorn redis pyqt5 websockets
  ```

### 1. 백엔드 서버 실행 (API & WebSocket)

`backend/main.py`는 프론트엔드와 통신하는 웹 서버입니다.

```bash
# 프로젝트 루트에서 실행
uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```
- 서버가 실행되면 `ws://localhost:8000/ws` 엔드포인트가 열립니다.

### 2. 데이터 수집기 실행 (Kiwoom Worker)

`backend/kiwoom_worker.py`는 키움증권 서버에서 실시간 데이터를 받아 Redis에 저장합니다.

```bash
python backend/kiwoom_worker.py
```
- 실행 시 키움증권 로그인 창이 뜹니다.
- 로그인 성공 시 콘솔에 `Login Successful!`이 출력되며 데이터 수집이 시작됩니다.

### 3. 프론트엔드 연결

1. `services/api.ts` 파일을 엽니다.
2. `USE_REAL_SERVER` 상수를 `true`로 변경합니다.
3. React 앱을 실행합니다.

```typescript
const USE_REAL_SERVER = true;
```

이제 대시보드의 **"System Live"** 표시등이 녹색으로 켜지며, 키움증권의 실제 시세가 화면에 실시간으로 반영됩니다.

## ⚠️ 주의사항

- **키움 OpenAPI**: 반드시 **관리자 권한**으로 실행된 CMD/PowerShell에서 파이썬 스크립트를 실행해야 할 수도 있습니다.
- **CORS**: `main.py`의 CORS 설정에서 실제 배포 도메인을 허용해야 합니다.
