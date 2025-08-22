# Backend (FastAPI + faster-whisper)

## Quickstart
```bash
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
export WHISPER_MODEL_SIZE=small    # or tiny/base/small/medium/large-v3
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Ensure `ffmpeg` is installed and in your PATH.
