# Voice2Text (FastAPI + React + Ollama optional)

A tool that turns voice recordings into accurate text. Ideal for notes, interviews, or meeting transcripts.
Saves time on manual typing and makes spoken content easy to search.

## Features
- Record audio in the browser (WebM/Opus) or upload audio files (mp3, wav, m4a, webm, etc.).
- Transcribe using **faster-whisper** (runs locally, supports CPU and GPU).
- Optional: Summarize transcripts using a local **Ollama** LLM (e.g., `llama3`, `qwen2.5`).
- Download transcript as `.txt` or copy to clipboard.

## Tech
- Backend: FastAPI, faster-whisper
- Frontend: React (Vite)
- Optional: Ollama for summaries

## Prereqs
- Python 3.9+
- Node 18+ (or 20+ recommended)
- **ffmpeg** installed and available in your PATH (required by faster-whisper to handle audio).
- (Optional) **Ollama** installed and running (for summaries): https://ollama.com
  - Example to pull a model: `ollama pull llama3`

---

## Backend Setup (FastAPI)
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
# (Optional) choose model size via env var; defaults to 'small'
export WHISPER_MODEL_SIZE=small
# Start API:
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```
> Model size options: tiny, base, small, medium, large-v3. Larger = more accurate but slower.

### API
- `POST /transcribe` - form-data `file`: audio file; `language` (optional, e.g., "en", "hi").
- `POST /summarize` - JSON `{ "text": "...", "model": "llama3" }` (requires Ollama running at `http://127.0.0.1:11434`).

---

## Frontend Setup (Vite + React)
```bash
cd frontend
npm install
# configure backend URL if needed:
#   create .env with: VITE_API_URL=http://localhost:8000
npm run dev
```

Visit: http://localhost:5173

---

## Notes
- If transcription fails on certain file formats, ensure **ffmpeg** is installed (`ffmpeg -version`).
- GPU acceleration (optional): install CUDA-compatible ctranslate2 wheels (see faster-whisper docs).
- For long recordings, processing can take time. You can watch the server logs for progress.
- Browser recording uses Opus in a WebM container; backend supports it.

## License
MIT
