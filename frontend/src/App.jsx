import { useState } from "react";

function App() {
  const [error, setError] = useState(null);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [chunks, setChunks] = useState([]);
  const [audioURL, setAudioURL] = useState(null);
  const [text, setText] = useState("");

  const startRecording = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError("❌ Your browser does not support microphone recording.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) setChunks((prev) => [...prev, e.data]);
      };

      recorder.onstop = async () => {
        const blob = new Blob(chunks, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);

        // 👉 Upload to backend
        const formData = new FormData();
        formData.append("file", blob, "recording.webm");

        try {
          const response = await fetch("http://localhost:8000/transcribe", {
            method: "POST",
            body: formData,
          });

          if (!response.ok) {
            throw new Error("Backend error: " + response.statusText);
          }

          const data = await response.json();
          setText(data.text || "⚠️ No text returned");
        } catch (err) {
          setError("Upload failed: " + err.message);
        }

        setChunks([]);
      };

      recorder.start();
      setMediaRecorder(recorder);
      setError(null);
    } catch (err) {
      setError("❌ Microphone access denied.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setMediaRecorder(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-6">
      <h1 className="text-2xl font-bold mb-4">🎤 Voice to Text Demo</h1>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      <div className="space-x-4 mb-4">
        <button
          onClick={startRecording}
          className="px-4 py-2 bg-green-600 text-white rounded-xl shadow"
        >
          Start Recording
        </button>
        <button
          onClick={stopRecording}
          className="px-4 py-2 bg-red-600 text-white rounded-xl shadow"
        >
          Stop
        </button>
      </div>

      {audioURL && (
        <div className="mb-4">
          <p className="mb-2">✅ Recording complete:</p>
          <audio controls src={audioURL}></audio>
        </div>
      )}

      {text && (
        <div className="bg-white shadow rounded-xl p-4 max-w-md">
          <h2 className="font-semibold mb-2">📝 Transcription:</h2>
          <p>{text}</p>
        </div>
      )}
    </div>
  );
}

export default App;
