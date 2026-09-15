import os
import tempfile
import pyttsx3


def text_to_speech(text: str) -> str:
    """
    Convert explanation text into a voice audio file.

    Returns:
        Path of generated WAV audio file.
    """

    if not text or not text.strip():
        raise ValueError("Text for speech cannot be empty.")

    output_path = os.path.join(
        tempfile.gettempdir(),
        "explainmate_voice.wav"
    )

    engine = pyttsx3.init()

    # Voice speed
    engine.setProperty("rate", 165)

    # Volume
    engine.setProperty("volume", 1.0)

    # Try to select an English voice
    voices = engine.getProperty("voices")

    for voice in voices:
        voice_name = voice.name.lower()

        if "english" in voice_name or "zira" in voice_name:
            engine.setProperty("voice", voice.id)
            break

    engine.save_to_file(
        text,
        output_path
    )

    engine.runAndWait()

    if not os.path.exists(output_path):
        raise RuntimeError(
            "Voice audio file was not generated."
        )

    return output_path