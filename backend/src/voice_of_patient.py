# import logging
# import speech_recognition as sr
# from pydub import AudioSegment
# from io import BytesIO


# logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

# def record_audio(file_path, timeout=20, phrase_time_limit=None):
#     """
#     Simplified function to record audio from the microphone and save it as an MP3 file.

#     Args:
#     file_path (str): Path to save the recorded audio file.
#     timeout (int): Maximum time to wait for a phrase to start (in seconds).
#     phrase_time_lfimit (int): Maximum time for the phrase to be recorded (in seconds).
#     """
#     recognizer = sr.Recognizer()
    
#     try:
#         with sr.Microphone() as source:
#             logging.info("Adjusting for ambient noise...")
#             recognizer.adjust_for_ambient_noise(source, duration=1)
#             logging.info("Start speaking now...")
            
#             # Record the audio
#             audio_data = recognizer.listen(source, timeout=timeout, phrase_time_limit=phrase_time_limit)
#             logging.info("Recording complete.")
            
#             # Convert the recorded audio to an MP3 file
#             wav_data = audio_data.get_wav_data()
#             audio_segment = AudioSegment.from_wav(BytesIO(wav_data))
#             audio_segment.export(file_path, format="mp3", bitrate="128k")
            
#             logging.info(f"Audio saved to {file_path}")

#     except Exception as e:
#         logging.error(f"An error occurred: {e}")

# audio_filepath="patient_voice_test_for_patient.mp3"
# # record_audio(file_path=audio_filepath)

# #Step2: Setup Speech to text–STT–model for transcription
# import os
# from groq import Groq
# from dotenv import load_dotenv
# load_dotenv()

# GROQ_API_KEY=os.environ.get("GROQ_API_KEY")
# stt_model="whisper-large-v3"
# def transcribe_with_groq(audio_filepath,stt_model,GROQ_API_KEY):
#     client=Groq(api_key=GROQ_API_KEY)
#     audio_file=open(audio_filepath, "rb")
#     transcription=client.audio.transcriptions.create(
#         model=stt_model,
#         file=audio_file,
#         language="en"
#     )

#     return transcription.text

# # text=transcribe_with_groq(audio_filepath,stt_model,GROQ_API_KEY)
# # print(text)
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

