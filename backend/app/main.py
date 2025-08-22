from fastapi import FastAPI, UploadFile, File
import speech_recognition as sr
import tempfile

app = FastAPI()

@app.post("/transcribe")
async def transcribe(file: UploadFile = File(...)):
    with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as temp:
        temp.write(await file.read())
        temp.flush()

        recognizer = sr.Recognizer()
        with sr.AudioFile(temp.name) as source:
            audio_data = recognizer.record(source)
            text = recognizer.recognize_google(audio_data)

    return {"text": text}
