from pathlib import Path
from gtts import gTTS


BASE_DIR = Path(__file__).resolve().parent.parent

VOICE_DIR = BASE_DIR / "generated_videos" / "voice"

VOICE_DIR.mkdir(parents=True, exist_ok=True)


def generate_english_voice(
    text: str,
    output_name: str = "narration.mp3"
):
    """
    Generate English narration for ExplainMate.
    """

    if not text or not text.strip():
        raise ValueError("Narration text cannot be empty.")

    output_path = VOICE_DIR / output_name

    tts = gTTS(
        text=text.strip(),
        lang="en",
        slow=False
    )

    tts.save(str(output_path))

    return str(output_path)