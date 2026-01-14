
from groq import Groq
from pydub import AudioSegment
import os
import uuid

def convert_webm_to_wav(webm_path):
    wav_path = webm_path.replace(".webm", ".wav")

    audio = AudioSegment.from_file(webm_path)
    audio = audio.set_channels(1).set_frame_rate(16000)

    if len(audio) < 500:  # less than 0.5 sec
        raise ValueError("Audio too short")

    audio.export(wav_path, format="wav")
    return wav_path



def transcribe_with_groq(audio_filepath, stt_model, GROQ_API_KEY):
    """
    Converts WEBM → WAV and sends valid audio to Groq
    """

    # ✅ Convert to WAV if needed
    if audio_filepath.endswith(".webm"):
        audio_filepath = convert_webm_to_wav(audio_filepath)

    if not os.path.exists(audio_filepath):
        raise FileNotFoundError("Audio file not found")

    client = Groq(api_key=GROQ_API_KEY)

    with open(audio_filepath, "rb") as audio_file:
        transcription = client.audio.transcriptions.create(
            model=stt_model,
            file=audio_file,
            language="en"
        )

    return transcription.text.strip()

