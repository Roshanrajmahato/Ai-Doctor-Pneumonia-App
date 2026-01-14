from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import numpy as np
import os
import uuid
from werkzeug.utils import secure_filename
from dotenv import load_dotenv

from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import load_img, img_to_array

from src.brain_of_doctor import encode_image, analyze_image_with_query
from src.voice_of_patient import transcribe_with_groq
from src.voice_of_doctor import text_to_speech_with_gtts_production

load_dotenv()

app = Flask(__name__, static_folder="static", static_url_path="/static")


# ✅ GLOBAL CORS (important)
CORS(app, supports_credentials=True)

# ---------------- CONFIG ----------------
UPLOAD_FOLDER = "static/uploaded_images"
OUTPUT_FOLDER = "static/outputs"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(OUTPUT_FOLDER, exist_ok=True)

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["OUTPUT_FOLDER"] = OUTPUT_FOLDER

# ---------------- SYSTEM PROMPT ----------------
system_prompt = """You have to act as a professional doctor, i know you are not but this is for learning purpose.
What's in this image?. Do you find anything wrong with it medically?
If you make a differential, suggest some remedies for them.
Donot add any numbers or special characters in your response.
Your response should be in one long paragraph.
Always answer as if you are answering a real person.
Start directly, max two sentences.
"""

# ---------------- ML MODEL ----------------
MODEL_PATH = "Model/pneumonia_classification_model.keras"
model = load_model(MODEL_PATH)
CLASSES = {0: "NORMAL", 1: "PNEUMONIA"}

# =================================================
# 🔹 ML PREDICTION API
# =================================================
@app.route("/api/predict", methods=["POST", "OPTIONS"]) # Solve CORS error By This line
def predict():
    # ✅ Preflight
    if request.method == "OPTIONS": # Solve CORS error By This line
        return jsonify({"status": "ok"}), 200 # Solve CORS error By This line
    
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]
    filename = secure_filename(file.filename)
    file_path = os.path.join(UPLOAD_FOLDER, filename)
    file.save(file_path)

    img = load_img(file_path, target_size=(150, 150))
    img_array = img_to_array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)

    predictions = model.predict(img_array)
    predicted_class = np.argmax(predictions, axis=1)[0]
    predicted_label = CLASSES[predicted_class]
    confidence = float(np.max(predictions) * 100)

    return jsonify({
        "label": predicted_label,
        "confidence": round(confidence, 2),
        "image_url": f"/static/uploaded_images/{filename}"
    })

# =================================================
# 🔹 AI DOCTOR API
# =================================================
@app.route("/api/ai-doctor", methods=["POST", "OPTIONS"]) # Solve CORS error By This line
def ai_doctor():
    # ✅ Preflight
    if request.method == "OPTIONS": # Solve CORS error By This line
        return jsonify({"status": "ok"}), 200 # Solve CORS error By This line

    audio_file = request.files.get("audio")
    image_file = request.files.get("image")

    if not audio_file:
        return jsonify({"error": "Audio file missing"}), 400

    # ---------- SAVE AUDIO (FORCE VALID FORMAT) ----------
    audio_filename = f"{uuid.uuid4()}.webm"
    audio_path = os.path.join(UPLOAD_FOLDER, audio_filename)
    audio_file.save(audio_path)

    if not os.path.exists(audio_path) or os.path.getsize(audio_path) == 0:
        return jsonify({"error": "Invalid or empty audio file"}), 400

    # ---------- SAVE IMAGE ----------
    image_path = None
    if image_file:
        image_filename = secure_filename(image_file.filename)
        image_path = os.path.join(UPLOAD_FOLDER, image_filename)
        image_file.save(image_path)

    # ---------- SPEECH → TEXT ----------
    try:
        stt_output = transcribe_with_groq(
            audio_filepath=audio_path,
            stt_model="whisper-large-v3",
            GROQ_API_KEY=os.environ.get("GROQ_API_KEY")
        )
    except Exception as e:
        print("❌ STT ERROR:", e)
        return jsonify({"error": "Speech transcription failed"}), 500

    if not stt_output:
        stt_output = ""

    # ---------- IMAGE + QUERY ----------
    if image_path:
        encoded = encode_image(image_path)
        query = system_prompt + " " + stt_output

        try:
            doctor_response = analyze_image_with_query(
                query=query,
                encoded_image=encoded,
                model="meta-llama/llama-4-scout-17b-16e-instruct"
            )
        except Exception as e:
            print("❌ VISION ERROR:", e)
            doctor_response = "I could not analyze the image properly."
    else:
        doctor_response = "Please upload a medical image for accurate diagnosis."

    # ---------- TEXT → SPEECH ----------
    audio_output_name = f"{uuid.uuid4()}.mp3"
    output_audio_path = os.path.join(OUTPUT_FOLDER, audio_output_name)

    try:
        text_to_speech_with_gtts_production(
            input_text=doctor_response,
            output_filepath=output_audio_path
        )
    except Exception as e:
        print("❌ TTS ERROR:", e)
        return jsonify({"error": "Voice generation failed"}), 500

    # ---------- RESPONSE ----------
    return jsonify({
        "transcription": stt_output,
        "doctor_response": doctor_response,
        "audio_url": f"/api/audio/{audio_output_name}"
    })


# =================================================
# 🔹 SERVE AUDIO
# =================================================
@app.route("/api/audio/<filename>")
def serve_audio(filename):
    return send_from_directory(
        directory=OUTPUT_FOLDER,
        path=filename,
        mimetype="audio/mpeg",
        as_attachment=False,
        conditional=True
    )


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)

