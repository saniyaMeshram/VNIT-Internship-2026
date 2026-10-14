
import os
import tempfile
import uuid
import pyttsx3


def text_to_speech(text: str) -> str:
    """Convert explanation text into a WAV audio file."""

    if not text or not text.strip():
        raise ValueError("Text for speech cannot be empty.")

    output_path = os.path.join(
        tempfile.gettempdir(),
        f"explainmate_voice_{uuid.uuid4().hex}.wav"
    )

    engine = None

    try:
        engine = pyttsx3.init()
        engine.setProperty("rate", 165)
        engine.setProperty("volume", 1.0)

        voices = engine.getProperty("voices") or []

        for voice in voices:
            voice_name = getattr(voice, "name", "").lower()

            if "english" in voice_name or "zira" in voice_name:
                engine.setProperty("voice", voice.id)
                break

        engine.save_to_file(text.strip(), output_path)
        engine.runAndWait()

        if not os.path.isfile(output_path):
            raise RuntimeError("Voice audio file was not generated.")

        if os.path.getsize(output_path) == 0:
            raise RuntimeError("Generated voice audio file is empty.")

        return output_path

    except Exception:
        if os.path.exists(output_path):
            os.remove(output_path)
        raise

    finally:
        if engine is not None:
            engine.stop()
