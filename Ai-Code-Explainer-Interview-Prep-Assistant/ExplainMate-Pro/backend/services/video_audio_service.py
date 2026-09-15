from pathlib import Path
import subprocess


BASE_DIR = Path(__file__).resolve().parent.parent


def merge_video_and_audio(
    video_path: str,
    audio_path: str,
    output_name: str = "final_lesson.mp4"
):
    """
    Combine an existing video with an MP3 narration.

    The video is copied without re-encoding.
    The audio is encoded as AAC.
    """

    video = Path(video_path)
    audio = Path(audio_path)

    output_dir = BASE_DIR / "generated_videos" / "final"
    output_dir.mkdir(parents=True, exist_ok=True)

    output_path = output_dir / output_name

    if not video.exists():
        raise FileNotFoundError(
            f"Video file not found: {video}"
        )

    if not audio.exists():
        raise FileNotFoundError(
            f"Audio file not found: {audio}"
        )

    command = [
        "ffmpeg",
        "-y",
        "-i",
        str(video),
        "-i",
        str(audio),
        "-map",
        "0:v:0",
        "-map",
        "1:a:0",
        "-c:v",
        "copy",
        "-c:a",
        "aac",
        "-b:a",
        "128k",
        "-shortest",
        str(output_path),
    ]

    result = subprocess.run(
        command,
        capture_output=True,
        text=True
    )

    if result.returncode != 0:
        raise RuntimeError(
            "FFmpeg failed to merge video and audio:\n"
            + result.stderr
        )

    return str(output_path)