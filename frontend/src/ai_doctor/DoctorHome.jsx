import axios from "axios";
import { useState, useRef } from "react";


const DoctorHome = () => {
  const [image, setImage] = useState(null);
  const [stt, setStt] = useState("");
  const [response, setResponse] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recorderRef.current = new MediaRecorder(stream, {
      mimeType: "audio/webm;codecs=opus"
      });

      chunksRef.current = [];

      recorderRef.current.ondataavailable = (e) => {
        chunksRef.current.push(e.data);
      };

      recorderRef.current.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, {
        type: "audio/webm;codecs=opus"
        });

        await handleSubmit(audioBlob);
        
        stream.getTracks().forEach(track => track.stop());
      };

      recorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Could not access microphone. Please check permissions.");
    }
  };

  const stopRecording = () => {
    if (recorderRef.current && isRecording) {
      recorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSubmit = async (audioBlob) => {
    const formData = new FormData();
    if (image) formData.append("image", image);
    formData.append("audio", audioBlob);

    try {
      setLoading(true);

      const res = await axios.post(
        "/api/ai-doctor",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setStt(res.data.transcription);
      setResponse(res.data.doctor_response);
      setAudioUrl(res.data.audio_url);
    } catch (err) {
      console.error(err);
      alert("AI Doctor failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>
        {`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          .doctor-container {
            min-height: 100vh;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }

          .doctor-card {
            max-width: 900px;
            width: 100%;
            background: linear-gradient(135deg, rgba(230, 243, 255, 0.95) 0%, rgba(248, 252, 255, 0.95) 100%);
            backdrop-filter: blur(10px);
            border-radius: 30px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            padding: 50px;
            animation: fadeIn 0.5s ease-in;
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .doctor-title {
            font-size: 42px;
            font-weight: 800;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            text-align: center;
            margin-bottom: 50px;
            letter-spacing: -1px;
          }

          .upload-wrapper {
            text-align: center;
            margin-bottom: 40px;
          }

          .upload-label {
            display: block;
            font-size: 18px;
            color: #4a5568;
            margin-bottom: 20px;
            font-weight: 600;
          }

          .file-input-wrapper {
            position: relative;
            display: inline-block;
          }

          .file-input-wrapper input[type="file"] {
            position: absolute;
            opacity: 0;
            width: 100%;
            height: 100%;
            cursor: pointer;
          }

          .file-input-label {
            display: inline-flex;
            align-items: center;
            gap: 12px;
            padding: 16px 40px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            font-size: 16px;
            font-weight: 600;
            border-radius: 50px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
          }

          .file-input-label:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 25px rgba(102, 126, 234, 0.6);
          }

          .file-input-label:active {
            transform: translateY(-1px);
          }

          .voice-recording-section {
            text-align: center;
            margin: 50px 0;
            padding: 40px;
            background: linear-gradient(135deg, #f6f8fb 0%, #e9ecef 100%);
            border-radius: 20px;
          }

          .voice-instruction {
            color: #4a5568;
            font-size: 18px;
            margin-bottom: 25px;
            font-weight: 500;
          }

          .recording-buttons {
            display: flex;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;
          }

          .record-btn {
            padding: 18px 60px;
            font-size: 18px;
            font-weight: 700;
            color: white;
            border: none;
            border-radius: 50px;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            text-transform: uppercase;
            letter-spacing: 1px;
            position: relative;
            overflow: hidden;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
          }

          .record-btn::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: translate(-50%, -50%);
            transition: width 0.6s, height 0.6s;
          }

          .record-btn:hover::before {
            width: 300px;
            height: 300px;
          }

          .btn-start {
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          }

          .btn-start:hover:not(:disabled) {
            background: linear-gradient(135deg, #059669 0%, #047857 100%);
            transform: translateY(-4px) scale(1.05);
            box-shadow: 0 10px 30px rgba(16, 185, 129, 0.5);
          }

          .btn-stop {
            background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
            animation: pulseRed 2s ease-in-out infinite;
          }

          .btn-stop:hover:not(:disabled) {
            background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
            transform: translateY(-4px) scale(1.05);
            box-shadow: 0 10px 30px rgba(239, 68, 68, 0.5);
          }

          .record-btn:disabled {
            background: linear-gradient(135deg, #9ca3af 0%, #6b7280 100%);
            cursor: not-allowed;
            transform: none;
            opacity: 0.6;
          }

          .record-btn:disabled::before {
            display: none;
          }

          @keyframes pulseRed {
            0%, 100% {
              box-shadow: 0 6px 20px rgba(239, 68, 68, 0.4);
            }
            50% {
              box-shadow: 0 6px 35px rgba(239, 68, 68, 0.8);
            }
          }

          .loading-section {
            text-align: center;
            margin: 50px 0;
            padding: 40px;
          }

          .spinner-container {
            position: relative;
            display: inline-block;
            width: 80px;
            height: 80px;
          }

          .spinner {
            position: absolute;
            width: 100%;
            height: 100%;
            border: 6px solid transparent;
            border-top-color: #667eea;
            border-right-color: #764ba2;
            border-radius: 50%;
            animation: spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
          }

          .spinner:nth-child(2) {
            border-top-color: #764ba2;
            border-right-color: #667eea;
            animation-delay: -0.3s;
          }

          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          .loading-text {
            margin-top: 25px;
            font-size: 20px;
            font-weight: 600;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: pulse 1.5s ease-in-out infinite;
          }

          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }

          .result-card {
            margin-top: 30px;
            padding: 25px;
            border-radius: 20px;
            animation: slideUp 0.5s ease-out;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          }

          @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .result-card-transcription {
            background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
            border-left: 5px solid #3b82f6;
          }

          .result-card-diagnosis {
            background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
            border-left: 5px solid #10b981;
          }

          .result-card-audio {
            background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
            border-left: 5px solid #f59e0b;
          }

          .result-heading {
            font-size: 22px;
            font-weight: 700;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            gap: 10px;
          }

          .result-heading-transcription {
            color: #1e40af;
          }

          .result-heading-diagnosis {
            color: #047857;
          }

          .result-heading-audio {
            color: #b45309;
          }

          .result-content {
            font-size: 16px;
            color: #1f2937;
            line-height: 1.8;
            font-weight: 400;
          }

          .audio-element {
            width: 100%;
            margin-top: 15px;
            border-radius: 10px;
            outline: none;
          }

          .audio-element::-webkit-media-controls-panel {
            background: rgba(255, 255, 255, 0.9);
          }
        `}
      </style>

      <div className="doctor-container">
        <div className="doctor-card">
          <h1 className="doctor-title">
            🩺 AI Doctor with Vision & Voice
          </h1>

          <div className="upload-wrapper">
            <label className="upload-label">
              Upload Medical Image 📸
            </label>
            <div className="file-input-wrapper">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />
              <div className="file-input-label">
                📁 Choose File
              </div>
            </div>
          </div>

          <div className="voice-recording-section">
            <p className="voice-instruction">
              🎙️ Ask your medical question using voice
            </p>
            <div className="recording-buttons">
              <button
                onClick={startRecording}
                disabled={isRecording || loading}
                className="record-btn btn-start"
              >
                ▶ Start
              </button>
              <button
                onClick={stopRecording}
                disabled={!isRecording || loading}
                className="record-btn btn-stop"
              >
                ⏹ Stop
              </button>
            </div>
          </div>

          {loading && (
            <div className="loading-section">
              <div className="spinner-container">
                <div className="spinner"></div>
                <div className="spinner"></div>
              </div>
              <p className="loading-text">Processing your request...</p>
            </div>
          )}

          {stt && (
            <div className="result-card result-card-transcription">
              <h3 className="result-heading result-heading-transcription">
                📝 Transcription
              </h3>
              <p className="result-content">
                {stt}
              </p>
            </div>
          )}

          {response && (
            <div className="result-card result-card-diagnosis">
              <h3 className="result-heading result-heading-diagnosis">
                👨‍⚕️ Doctor's Diagnosis
              </h3>
              <p className="result-content">
                {response}
              </p>
            </div>
          )}

          {audioUrl && (
            <div className="result-card result-card-audio">
              <h3 className="result-heading result-heading-audio">
                🔊 Doctor's Voice Reply
              </h3>
              < audio 
              controls 
              src={audioUrl} 
              className="audio-element"
              preload="auto"
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default DoctorHome;