
from gtts import gTTS

def text_to_speech_with_gtts_production(input_text, output_filepath):
    language = "en"

    # Convert text to speech and save as mp3
    audioobj = gTTS(text=input_text, lang=language, slow=False)
    audioobj.save(output_filepath)

    # ❌ DO NOT play audio on backend
    # Backend should only generate the file
