#파이썬 버전
FROM python:3.11

#작업 디렉토리 설정
WORKDIR /app

#필수 시스템 패키지 설치
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# 의존성 파일 복사 및 설치
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

#소스 코드 복사
COPY . .

# 포트 개방
EXPOSE 8000

# 실행 명령 (Uvicorn으로 FastAPI 실행)
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]