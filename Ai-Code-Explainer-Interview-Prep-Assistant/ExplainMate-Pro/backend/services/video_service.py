import os
import re
import math
import shutil
import tempfile
import subprocess
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

try:
    import edge_tts
except ImportError:
    edge_tts = None

try:
    import pyttsx3
except ImportError:
    pyttsx3 = None


# ============================================================
# CONFIGURATION
# ============================================================

WIDTH = 1280
HEIGHT = 720
FPS = 24

BACKGROUND = (15, 23, 42)
PANEL = (30, 41, 59)
PANEL_LIGHT = (51, 65, 85)

WHITE = (248, 250, 252)
MUTED = (148, 163, 184)

GREEN = (34, 197, 94)
BLUE = (59, 130, 246)
PURPLE = (168, 85, 247)
YELLOW = (250, 204, 21)
RED = (239, 68, 68)
CYAN = (34, 211, 238)

DEFAULT_VOICE = "en-US-AriaNeural"


# ============================================================
# FONT
# ============================================================

def get_font(size, bold=False):
    """
    Find a Windows font.
    """

    if bold:
        possible_fonts = [
            "C:/Windows/Fonts/arialbd.ttf",
            "C:/Windows/Fonts/segoeuib.ttf",
            "C:/Windows/Fonts/calibrib.ttf",
        ]
    else:
        possible_fonts = [
            "C:/Windows/Fonts/arial.ttf",
            "C:/Windows/Fonts/segoeui.ttf",
            "C:/Windows/Fonts/calibri.ttf",
        ]

    for font_path in possible_fonts:
        if os.path.exists(font_path):
            return ImageFont.truetype(font_path, size)

    return ImageFont.load_default()


# ============================================================
# TEXT HELPERS
# ============================================================

def clean_text(text):
    if text is None:
        return ""

    text = str(text)

    text = text.replace("```python", "")
    text = text.replace("```", "")

    return text.strip()


def wrap_text(text, font, max_width):
    """
    Wrap text according to pixel width.
    """

    text = clean_text(text)

    if not text:
        return [""]

    words = text.split()
    lines = []
    current = ""

    dummy = Image.new("RGB", (10, 10))
    draw = ImageDraw.Draw(dummy)

    for word in words:

        test = word if not current else current + " " + word

        bbox = draw.textbbox(
            (0, 0),
            test,
            font=font
        )

        width = bbox[2] - bbox[0]

        if width <= max_width:
            current = test
        else:
            if current:
                lines.append(current)

            current = word

    if current:
        lines.append(current)

    return lines


def draw_wrapped_text(
    draw,
    text,
    x,
    y,
    font,
    fill,
    max_width,
    line_spacing=10
):
    lines = wrap_text(
        text,
        font,
        max_width
    )

    current_y = y

    for line in lines:

        draw.text(
            (x, current_y),
            line,
            font=font,
            fill=fill
        )

        bbox = draw.textbbox(
            (x, current_y),
            line,
            font=font
        )

        height = bbox[3] - bbox[1]

        current_y += height + line_spacing

    return current_y


# ============================================================
# BASIC DRAWING
# ============================================================

def create_canvas():
    return Image.new(
        "RGB",
        (WIDTH, HEIGHT),
        BACKGROUND
    )


def rounded_rectangle(
    draw,
    xy,
    radius,
    fill,
    outline=None,
    width=1
):
    draw.rounded_rectangle(
        xy,
        radius=radius,
        fill=fill,
        outline=outline,
        width=width
    )


def draw_header(
    draw,
    title,
    subtitle=""
):
    """
    Draw professional video header.
    """

    draw.text(
        (50, 35),
        "ExplainMate Pro",
        font=get_font(32, True),
        fill=WHITE
    )

    draw.text(
        (50, 78),
        title,
        font=get_font(24, True),
        fill=CYAN
    )

    if subtitle:
        draw.text(
            (50, 112),
            subtitle,
            font=get_font(18),
            fill=MUTED
        )


def draw_footer(
    draw,
    step_number,
    total_steps
):
    """
    Draw progress indicator.
    """

    y = HEIGHT - 35

    draw.text(
        (50, y),
        f"Step {step_number} / {total_steps}",
        font=get_font(16),
        fill=MUTED
    )

    bar_x = 230
    bar_y = HEIGHT - 28
    bar_width = WIDTH - 280
    bar_height = 8

    draw.rounded_rectangle(
        (
            bar_x,
            bar_y,
            bar_x + bar_width,
            bar_y + bar_height
        ),
        radius=4,
        fill=PANEL_LIGHT
    )

    if total_steps > 0:
        progress = step_number / total_steps

        draw.rounded_rectangle(
            (
                bar_x,
                bar_y,
                bar_x + int(bar_width * progress),
                bar_y + bar_height
            ),
            radius=4,
            fill=BLUE
        )


# ============================================================
# CODE PANEL
# ============================================================

def draw_code_panel(
    draw,
    code,
    current_line=None,
    x=50,
    y=160,
    width=700,
    height=430
):
    """
    Display code with current line highlighted.
    """

    rounded_rectangle(
        draw,
        (
            x,
            y,
            x + width,
            y + height
        ),
        18,
        PANEL
    )

    draw.text(
        (x + 20, y + 18),
        "CODE",
        font=get_font(18, True),
        fill=CYAN
    )

    code_font = get_font(19)

    lines = code.splitlines()

    start_y = y + 60
    line_height = 30

    for index, line in enumerate(lines, start=1):

        line_y = start_y + (index - 1) * line_height

        if line_y > y + height - 20:
            break

        if current_line == index:

            draw.rounded_rectangle(
                (
                    x + 10,
                    line_y - 4,
                    x + width - 10,
                    line_y + line_height - 4
                ),
                radius=6,
                fill=(55, 65, 81)
            )

            line_color = YELLOW

        else:
            line_color = WHITE

        draw.text(
            (x + 20, line_y),
            f"{index:>3}  {line}",
            font=code_font,
            fill=line_color
        )


# ============================================================
# EXPLANATION PANEL
# ============================================================

def draw_explanation_panel(
    draw,
    explanation,
    x=780,
    y=160,
    width=450,
    height=430
):
    """
    Beginner-friendly explanation panel.
    """

    rounded_rectangle(
        draw,
        (
            x,
            y,
            x + width,
            y + height
        ),
        18,
        PANEL
    )

    draw.text(
        (x + 25, y + 22),
        "AI TEACHER",
        font=get_font(18, True),
        fill=PURPLE
    )

    draw_wrapped_text(
        draw,
        explanation,
        x + 25,
        y + 75,
        get_font(22),
        WHITE,
        width - 50,
        line_spacing=14
    )


# ============================================================
# VISUAL ARRAY
# ============================================================

def draw_array_visualization(
    draw,
    array,
    left=None,
    right=None,
    mid=None,
    target=None
):
    """
    Draw array and Binary Search pointers.
    """

    if not isinstance(array, list):
        return

    if not array:
        return

    title_y = 145

    draw.text(
        (50, title_y),
        "VISUALIZATION",
        font=get_font(20, True),
        fill=CYAN
    )

    max_items = min(len(array), 12)

    values = array[:max_items]

    box_width = 90
    box_height = 70
    gap = 12

    total_width = (
        len(values) * box_width
        + (len(values) - 1) * gap
    )

    start_x = max(
        50,
        (WIDTH - total_width) // 2
    )

    start_y = 200

    for i, value in enumerate(values):

        x = start_x + i * (box_width + gap)

        fill = PANEL

        if target is not None and value == target:
            fill = (22, 101, 52)

        if mid == i:
            fill = (113, 63, 10)

        draw.rounded_rectangle(
            (
                x,
                start_y,
                x + box_width,
                start_y + box_height
            ),
            radius=10,
            fill=fill,
            outline=PANEL_LIGHT,
            width=2
        )

        draw.text(
            (x + 12, start_y + 15),
            str(value),
            font=get_font(23, True),
            fill=WHITE
        )

        draw.text(
            (x + 35, start_y + 45),
            str(i),
            font=get_font(14),
            fill=MUTED
        )

        if left == i:

            draw.text(
                (x + 5, start_y - 30),
                "L",
                font=get_font(18, True),
                fill=BLUE
            )

        if right == i:

            draw.text(
                (x + box_width - 20, start_y - 30),
                "R",
                font=get_font(18, True),
                fill=RED
            )

        if mid == i:

            draw.text(
                (x + 30, start_y + box_height + 10),
                "MID",
                font=get_font(16, True),
                fill=YELLOW
            )

    if target is not None:

        draw.text(
            (
                start_x,
                start_y + box_height + 55
            ),
            f"Target = {target}",
            font=get_font(20, True),
            fill=GREEN
        )


# ============================================================
# VARIABLE PANEL
# ============================================================

def draw_variables(
    draw,
    variables,
    x=50,
    y=470,
    width=700,
    height=120
):
    """
    Display current variables.
    """

    rounded_rectangle(
        draw,
        (
            x,
            y,
            x + width,
            y + height
        ),
        15,
        PANEL
    )

    draw.text(
        (x + 20, y + 15),
        "CURRENT VARIABLES",
        font=get_font(17, True),
        fill=CYAN
    )

    if not variables:
        draw.text(
            (x + 20, y + 55),
            "No variables yet.",
            font=get_font(17),
            fill=MUTED
        )

        return

    current_x = x + 20
    current_y = y + 55

    items = list(variables.items())

    for index, (name, value) in enumerate(items[:7]):

        text = f"{name} = {value}"

        draw.text(
            (current_x, current_y),
            text,
            font=get_font(16),
            fill=WHITE
        )

        current_x += 150

        if current_x > x + width - 140:

            current_x = x + 20
            current_y += 30


# ============================================================
# EXTRACT BINARY SEARCH STATE
# ============================================================

def parse_value(value):
    """
    Safely convert tracked repr values into Python values
    for visualization.
    """

    if value is None:
        return None

    if not isinstance(value, str):
        return value

    text = value.strip()

    try:
        return eval(
            text,
            {
                "__builtins__": {}
            },
            {}
        )
    except Exception:
        return value


def extract_visual_state(variables):
    """
    Extract common DSA variables.
    """

    state = {
        "array": None,
        "left": None,
        "right": None,
        "mid": None,
        "target": None
    }

    if not isinstance(variables, dict):
        return state

    for key, value in variables.items():

        parsed = parse_value(value)

        key_lower = key.lower()

        if key_lower in ("arr", "array", "nums"):
            if isinstance(parsed, list):
                state["array"] = parsed

        elif key_lower == "left":
            if isinstance(parsed, int):
                state["left"] = parsed

        elif key_lower == "right":
            if isinstance(parsed, int):
                state["right"] = parsed

        elif key_lower == "mid":
            if isinstance(parsed, int):
                state["mid"] = parsed

        elif key_lower == "target":
            state["target"] = parsed

    return state


# ============================================================
# GENERIC STEP EXPLANATION
# ============================================================

def create_step_explanation(step):
    """
    Create beginner-friendly explanation when the execution
    engine doesn't provide one.
    """

    code = clean_text(
        step.get("code", "")
    )

    line_number = step.get(
        "line_number",
        "?"
    )

    if not code:

        return (
            f"This is step {line_number} "
            "of the program."
        )

    stripped = code.strip()

    if stripped.startswith("def "):

        function_name = stripped[4:].split("(")[0]

        return (
            f"Here we define a function called "
            f"{function_name}. A function is a reusable "
            "block of code that performs a specific task."
        )

    if stripped.startswith("return "):

        return (
            "The return statement sends a value back "
            "from the function and finishes that function."
        )

    if stripped.startswith("if "):

        return (
            "The program checks a condition. "
            "Depending on whether the condition is "
            "true or false, it chooses what to do next."
        )

    if stripped.startswith("elif "):

        return (
            "The previous condition was false, so the "
            "program checks this additional condition."
        )

    if stripped.startswith("else"):

        return (
            "The earlier conditions were false, so the "
            "program executes the alternative block."
        )

    if stripped.startswith("while "):

        return (
            "This is a while loop. The program keeps "
            "repeating these instructions while the "
            "condition remains true."
        )

    if stripped.startswith("for "):

        return (
            "This is a for loop. It repeats the code "
            "for each item in a sequence."
        )

    if "=" in stripped:

        variable = stripped.split("=")[0].strip()

        return (
            f"We calculate a value and store it inside "
            f"the variable '{variable}'."
        )

    if stripped.startswith("print("):

        return (
            "The print statement displays information "
            "as output for the user."
        )

    return (
        f"We are executing line {line_number}: "
        f"{stripped}"
    )


# ============================================================
# BUILD VIDEO FRAME
# ============================================================

def create_frame(
    title,
    code,
    step,
    total_steps,
    explanation,
    variables
):
    """
    Create one professional video frame.
    """

    image = create_canvas()

    draw = ImageDraw.Draw(image)

    line_number = step.get(
        "line_number"
    )

    draw_header(
        draw,
        title,
        "Learn the algorithm step by step"
    )

    draw_code_panel(
        draw,
        code,
        current_line=line_number,
        x=40,
        y=155,
        width=710,
        height=430
    )

    draw_explanation_panel(
        draw,
        explanation,
        x=775,
        y=155,
        width=465,
        height=300
    )

    state = extract_visual_state(
        variables
    )

    draw_array_visualization(
        draw,
        state["array"],
        left=state["left"],
        right=state["right"],
        mid=state["mid"],
        target=state["target"]
    )

    draw_variables(
        draw,
        variables,
        x=40,
        y=600,
        width=1200,
        height=75
    )

    draw_footer(
        draw,
        step,
        total_steps
    )

    return image


# ============================================================
# AI VOICE
# ============================================================

async def generate_voice_async(
    text,
    output_file
):
    """
    Generate AI voice using Edge TTS.
    """

    if edge_tts is None:
        raise RuntimeError(
            "edge-tts is not installed. "
            "Run: pip install edge-tts"
        )

    communicate = edge_tts.Communicate(
        text,
        DEFAULT_VOICE
    )

    await communicate.save(
        output_file
    )


def generate_voice(
    text,
    output_file
):
    """
    Synchronous wrapper around Edge TTS.
    """

    import asyncio

    asyncio.run(
        generate_voice_async(
            text,
            output_file
        )
    )


def generate_local_voice(text, output_file):
    """Generate a WAV narration locally using Windows SAPI via pyttsx3."""
    if pyttsx3 is None:
        raise RuntimeError(
            "pyttsx3 is not installed. Activate the backend venv and run: pip install pyttsx3"
        )
    if not text or not str(text).strip():
        raise ValueError("Narration text cannot be empty.")

    engine = None
    try:
        engine = pyttsx3.init()
        engine.setProperty("rate", 165)
        engine.setProperty("volume", 1.0)

        voices = engine.getProperty("voices") or []
        for voice in voices:
            name = getattr(voice, "name", "").lower()
            if "zira" in name or "english" in name:
                engine.setProperty("voice", voice.id)
                break

        engine.save_to_file(str(text).strip(), output_file)
        engine.runAndWait()
    finally:
        if engine is not None:
            try:
                engine.stop()
            except Exception:
                pass

    if not os.path.isfile(output_file) or os.path.getsize(output_file) == 0:
        raise RuntimeError("Local TTS did not create a valid WAV file.")
    return output_file


# ============================================================
# VIDEO WRITER
# ============================================================

def write_frames_to_video(
    frames,
    output_path
):
    """
    Write PIL frames to MP4.
    """

    fourcc = cv2.VideoWriter_fourcc(
        *"mp4v"
    )

    writer = cv2.VideoWriter(
        output_path,
        fourcc,
        FPS,
        (WIDTH, HEIGHT)
    )

    if not writer.isOpened():
        raise RuntimeError(
            "Could not open video writer."
        )

    for frame in frames:

        frame_np = np.array(frame)

        frame_bgr = cv2.cvtColor(
            frame_np,
            cv2.COLOR_RGB2BGR
        )

        writer.write(
            frame_bgr
        )

    writer.release()


# ============================================================
# FFMPEG AUDIO MERGE
# ============================================================

def merge_audio(
    video_path,
    audio_path,
    output_path
):
    """
    Merge generated voice with video.
    """

    ffmpeg = shutil.which("ffmpeg")

    if ffmpeg is None:
        raise RuntimeError(
            "FFmpeg was not found. "
            "Make sure ffmpeg is installed and available "
            "in PATH."
        )

    command = [
        ffmpeg,
        "-y",
        "-i",
        video_path,
        "-i",
        audio_path,
        "-c:v",
        "libx264",
        "-preset",
        "medium",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-shortest",
        output_path
    ]

    result = subprocess.run(
        command,
        capture_output=True,
        text=True
    )

    if result.returncode != 0:

        raise RuntimeError(
            "FFmpeg audio merge failed:\n"
            + result.stderr
        )


# ============================================================
# DETERMINE VIDEO DURATION
# ============================================================

def get_audio_duration(
    audio_path
):
    """
    Get audio duration using ffprobe.
    """

    ffprobe = shutil.which(
        "ffprobe"
    )

    if ffprobe is None:
        return 4.0

    command = [
        ffprobe,
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        audio_path
    ]

    result = subprocess.run(
        command,
        capture_output=True,
        text=True
    )

    try:
        return float(
            result.stdout.strip()
        )
    except Exception:
        return 4.0


# ============================================================
# CAPTION / SUBTITLE GENERATION
# ============================================================

def create_srt(
    captions,
    output_path
):
    """
    Create simple SRT captions.

    captions:
        [
            {
                "start": 0,
                "end": 4,
                "text": "..."
            }
        ]
    """

    def format_time(seconds):

        milliseconds = int(
            (seconds - int(seconds)) * 1000
        )

        total = int(seconds)

        hours = total // 3600
        minutes = (total % 3600) // 60
        secs = total % 60

        return (
            f"{hours:02d}:"
            f"{minutes:02d}:"
            f"{secs:02d},"
            f"{milliseconds:03d}"
        )

    with open(
        output_path,
        "w",
        encoding="utf-8"
    ) as file:

        for index, caption in enumerate(
            captions,
            start=1
        ):

            file.write(
                f"{index}\n"
            )

            file.write(
                f"{format_time(caption['start'])} --> "
                f"{format_time(caption['end'])}\n"
            )

            file.write(
                caption["text"]
            )

            file.write(
                "\n\n"
            )


# ============================================================
# SINGLE STEP VIDEO
# ============================================================

def generate_step_video(
    title,
    code,
    step
):
    """
    Generate one video section for a step.
    """

    explanation = step.get(
        "explanation",
        ""
    )

    if isinstance(
        explanation,
        dict
    ):

        explanation = (
            explanation.get(
                "logic"
            )
            or explanation.get(
                "summary"
            )
            or ""
        )

    if not explanation:
        explanation = create_step_explanation(
            step
        )

    variables = step.get(
        "variables",
        {}
    )

    temp_dir = tempfile.mkdtemp(
        prefix="explainmate_step_"
    )

    try:

        audio_path = os.path.join(
            temp_dir,
            "voice.mp3"
        )

        video_path = os.path.join(
            temp_dir,
            "video.mp4"
        )

        duration = 4.0

        # ----------------------------------------
        # Generate AI voice
        # ----------------------------------------

        if edge_tts is not None:

            try:

                generate_voice(
                    explanation,
                    audio_path
                )

                duration = max(
                    3.5,
                    get_audio_duration(
                        audio_path
                    )
                )

            except Exception as voice_error:

                print(
                    "Voice generation warning:",
                    voice_error
                )

        # ----------------------------------------
        # Create frames
        # ----------------------------------------

        frame_count = max(
            int(duration * FPS),
            FPS * 3
        )

        frames = []

        for _ in range(frame_count):

            frame = create_frame(
                title,
                code,
                step,
                1,
                explanation,
                variables
            )

            frames.append(
                frame
            )

        write_frames_to_video(
            frames,
            video_path
        )

        # ----------------------------------------
        # Merge audio
        # ----------------------------------------

        if os.path.exists(
            audio_path
        ):

            final_path = os.path.join(
                temp_dir,
                "final.mp4"
            )

            try:

                merge_audio(
                    video_path,
                    audio_path,
                    final_path
                )

                return final_path

            except Exception:

                return video_path

        return video_path

    except Exception:

        shutil.rmtree(
            temp_dir,
            ignore_errors=True
        )

        raise


# ============================================================
# MAIN VIDEO GENERATOR
# ============================================================

def generate_video(
    problem_title,
    code
):
    """
    Main video generation function.

    Creates a beginner-friendly DSA explanation video.
    """

    problem_title = (
        problem_title
        or "Code Explanation"
    )

    code = clean_text(
        code
    )

    if not code:
        raise ValueError(
            "Code cannot be empty."
        )

    output_dir = Path(
        "generated_videos"
    )

    output_dir.mkdir(
        parents=True,
        exist_ok=True
    )

    safe_title = re.sub(
        r"[^a-zA-Z0-9_-]+",
        "_",
        problem_title.lower()
    ).strip("_")

    if not safe_title:
        safe_title = "code_explanation"

    final_output = (
        output_dir
        / f"{safe_title}_explanation.mp4"
    )

    temp_dir = tempfile.mkdtemp(
        prefix="explainmate_"
    )

    try:

        # ----------------------------------------------------
        # Import execution services here to avoid circular
        # imports during application startup.
        # ----------------------------------------------------

        try:

            from services.execution_tracker import (
                track_execution
            )

            from services.explanation_engine import (
                explain_execution
            )

        except Exception as import_error:

            raise RuntimeError(
                "Could not load execution services: "
                + str(import_error)
            )

        # ----------------------------------------------------
        # Track actual code execution
        # ----------------------------------------------------

        execution_result = track_execution(
            code
        )

        if not execution_result.get(
            "success"
        ):

            raise RuntimeError(
                execution_result.get(
                    "error",
                    "Code execution failed."
                )
            )

        # ----------------------------------------------------
        # Generate explanations
        # ----------------------------------------------------

        explained_result = explain_execution(
            code,
            execution_result
        )

        steps = explained_result.get(
            "steps",
            []
        )

        # ----------------------------------------------------
        # Fallback if explanation engine doesn't return steps
        # ----------------------------------------------------

        if not steps:

            steps = []

            for step in execution_result.get(
                "steps",
                []
            ):

                steps.append(
                    {
                        **step,
                        "explanation":
                            create_step_explanation(
                                step
                            )
                    }
                )

        if not steps:

            raise RuntimeError(
                "No execution steps were generated."
            )

        # ----------------------------------------------------
        # Create combined video frames
        # ----------------------------------------------------

        all_frames = []

        captions = []

        current_time = 0.0

        total_steps = len(
            steps
        )

        for step_index, step in enumerate(
            steps,
            start=1
        ):

            explanation = step.get(
                "explanation",
                ""
            )

            if isinstance(
                explanation,
                dict
            ):

                explanation = (
                    explanation.get(
                        "logic"
                    )
                    or explanation.get(
                        "summary"
                    )
                    or ""
                )

            if not explanation:

                explanation = (
                    create_step_explanation(
                        step
                    )
                )

            variables = step.get(
                "variables",
                {}
            )

            # --------------------------------------------
            # Generate voice for current step
            # --------------------------------------------

            audio_path = os.path.join(
                temp_dir,
                f"step_{step_index}.mp3"
            )

            duration = 4.0

            if edge_tts is not None:

                try:

                    generate_voice(
                        explanation,
                        audio_path
                    )

                    duration = max(
                        3.0,
                        get_audio_duration(
                            audio_path
                        )
                    )

                except Exception as voice_error:

                    print(
                        f"Voice warning step "
                        f"{step_index}:",
                        voice_error
                    )

            # --------------------------------------------
            # Generate visual frames
            # --------------------------------------------

            frame_count = max(
                int(duration * FPS),
                FPS * 3
            )

            for _ in range(
                frame_count
            ):

                frame = create_canvas()

                draw = ImageDraw.Draw(
                    frame
                )

                draw_header(
                    draw,
                    problem_title,
                    "AI-powered line-by-line DSA explanation"
                )

                draw_code_panel(
                    draw,
                    code,
                    current_line=step.get(
                        "line_number"
                    ),
                    x=40,
                    y=155,
                    width=710,
                    height=420
                )

                draw_explanation_panel(
                    draw,
                    explanation,
                    x=775,
                    y=155,
                    width=465,
                    height=260
                )

                state = extract_visual_state(
                    variables
                )

                # ----------------------------------------
                # Show DSA visualization if available
                # ----------------------------------------

                if state["array"]:

                    draw_array_visualization(
                        draw,
                        state["array"],
                        left=state["left"],
                        right=state["right"],
                        mid=state["mid"],
                        target=state["target"]
                    )

                draw_variables(
                    draw,
                    variables,
                    x=40,
                    y=600,
                    width=1200,
                    height=75
                )

                draw_footer(
                    draw,
                    step_index,
                    total_steps
                )

                all_frames.append(
                    frame
                )

            # --------------------------------------------
            # Caption timing
            # --------------------------------------------

            captions.append(
                {
                    "start": current_time,
                    "end": current_time + duration,
                    "text": explanation
                }
            )

            current_time += duration

        # ----------------------------------------------------
        # Write temporary video
        # ----------------------------------------------------

        silent_video = os.path.join(
            temp_dir,
            "silent_video.mp4"
        )

        write_frames_to_video(
            all_frames,
            silent_video
        )

        # ----------------------------------------------------
        # Combine all audio files
        # ----------------------------------------------------

        audio_files = []

        for step_index in range(
            1,
            total_steps + 1
        ):

            audio_path = os.path.join(
                temp_dir,
                f"step_{step_index}.mp3"
            )

            if os.path.exists(
                audio_path
            ):

                audio_files.append(
                    audio_path
                )

        final_video = str(
            final_output
        )

        # ----------------------------------------------------
        # If voice exists, concatenate audio
        # ----------------------------------------------------

        if audio_files:

            ffmpeg = shutil.which(
                "ffmpeg"
            )

            if ffmpeg is None:

                shutil.copy2(
                    silent_video,
                    final_video
                )

            else:

                audio_list = os.path.join(
                    temp_dir,
                    "audio_list.txt"
                )

                with open(
                    audio_list,
                    "w",
                    encoding="utf-8"
                ) as file:

                    for audio_file in audio_files:

                        normalized = (
                            str(
                                Path(
                                    audio_file
                                ).resolve()
                            )
                            .replace(
                                "\\",
                                "/"
                            )
                            .replace(
                                "'",
                                "'\\''"
                            )
                        )

                        file.write(
                            f"file '{normalized}'\n"
                        )

                combined_audio = os.path.join(
                    temp_dir,
                    "combined_audio.mp3"
                )

                combine_command = [
                    ffmpeg,
                    "-y",
                    "-f",
                    "concat",
                    "-safe",
                    "0",
                    "-i",
                    audio_list,
                    "-c",
                    "copy",
                    combined_audio
                ]

                combine_result = subprocess.run(
                    combine_command,
                    capture_output=True,
                    text=True
                )

                if (
                    combine_result.returncode == 0
                    and os.path.exists(
                        combined_audio
                    )
                ):

                    merge_audio(
                        silent_video,
                        combined_audio,
                        final_video
                    )

                else:

                    shutil.copy2(
                        silent_video,
                        final_video
                    )

        else:

            shutil.copy2(
                silent_video,
                final_video
            )

        # ----------------------------------------------------
        # Create SRT captions
        # ----------------------------------------------------

        subtitle_path = (
            output_dir
            / f"{safe_title}_captions.srt"
        )

        create_srt(
            captions,
            str(subtitle_path)
        )

        # ----------------------------------------------------
        # Verify final video
        # ----------------------------------------------------

        if not final_output.exists():

            raise RuntimeError(
                "Video generation completed but "
                "the output file was not created."
            )

        return str(
            final_output.resolve()
        )

    finally:

        shutil.rmtree(
            temp_dir,
            ignore_errors=True
        )
        # ============================================================
# MAIN VIDEO GENERATOR - FAST INDUSTRY VERSION
# ============================================================

def execute_code_for_video(code, language="python"):
    """Execute code using the selected language adapter and create
    generic line-by-line teaching steps for languages that do not
    expose Python-style runtime tracing."""

    language_id = (language or "python").strip().lower()

    if language_id in ("python", "py"):
        from services.execution_tracker import track_execution
        result = track_execution(code)
        if result.get("success"):
            return result
        return result

    adapter_map = {
        "typescript": ("language_adapters.typescript_adapter", "execute"),
        "javascript": ("language_adapters.javascript_adapter", "execute"),
        "cpp": ("language_adapters.cpp_adapter", "execute"),
        "c++": ("language_adapters.cpp_adapter", "execute"),
        "c": ("language_adapters.c_adapter", "execute"),
        "java": ("language_adapters.java_adapter", "execute"),
    }

    if language_id not in adapter_map:
        raise RuntimeError(
            f"Video execution adapter for '{language}' is not implemented."
        )

    module_name, function_name = adapter_map[language_id]
    module = __import__(module_name, fromlist=[function_name])
    execute_adapter = getattr(module, function_name)
    result = execute_adapter(code)

    if not result.get("success", False):
        return result

    steps = []
    for line_number, line in enumerate(code.splitlines(), start=1):
        if not line.strip():
            continue

        stripped = line.strip()
        if stripped.startswith(("let ", "const ", "var ")):
            explanation = (
                "This line creates or updates a variable. "
                "The value is stored for later use."
            )
        elif stripped.startswith("console.log"):
            explanation = (
                "This line prints the calculated value to the console."
            )
        elif stripped.startswith("function "):
            explanation = (
                "This line defines a reusable function."
            )
        elif stripped.startswith("return "):
            explanation = (
                "This return statement sends a value back from the function."
            )
        elif "=" in stripped:
            explanation = (
                "This line calculates or assigns a value to a variable."
            )
        else:
            explanation = (
                f"The program is executing line {line_number}: {stripped}"
            )

        steps.append({
            "step": len(steps) + 1,
            "type": "execution",
            "line_number": line_number,
            "highlight_line": line_number,
            "code": line,
            "message": explanation,
            "explanation": explanation,
            "voice": explanation,
            "variables": {}
        })

    result["steps"] = steps
    return result


def generate_video(
    problem_title,
    code,
    language="python"
):
    """
    Fast and scalable video generator.

    Pipeline:

        Code
          ↓
        Execute once
          ↓
        Explain once
          ↓
        Limit/optimize visual steps
          ↓
        Generate English narration
          ↓
        Generate visual scenes
          ↓
        FFmpeg
          ↓
        Final MP4 + SRT

    Important:
    - Does NOT generate voice for every execution step.
    - Does NOT generate hundreds of duplicate frames.
    - Works with long execution traces much faster.
    """

    problem_title = (
        problem_title
        or "Code Explanation"
    )

    code = clean_text(code)

    if not code:
        raise ValueError(
            "Code cannot be empty."
        )

    # --------------------------------------------------------
    # OUTPUT DIRECTORY
    # --------------------------------------------------------

    output_dir = Path(
        "generated_videos"
    )

    output_dir.mkdir(
        parents=True,
        exist_ok=True
    )

    # --------------------------------------------------------
    # SAFE FILE NAME
    # --------------------------------------------------------

    safe_title = re.sub(
        r"[^a-zA-Z0-9_-]+",
        "_",
        problem_title.lower()
    ).strip("_")

    if not safe_title:
        safe_title = "code_explanation"

    final_output = (
        output_dir
        / f"{safe_title}_explanation.mp4"
    )

    temp_dir = tempfile.mkdtemp(
        prefix="explainmate_fast_"
    )

    try:

        # ====================================================
        # IMPORT SERVICES
        # ====================================================

        try:

            from services.execution_tracker import (
                track_execution
            )

            from services.explanation_engine import (
                explain_execution
            )

        except Exception as import_error:

            raise RuntimeError(
                "Could not load execution services: "
                + str(import_error)
            )

        # ====================================================
        # 1. EXECUTE CODE ONLY ONCE
        # ====================================================

        print(
            "========================================"
        )

        print(
            "EXPLAINMATE VIDEO GENERATION"
        )

        print(
            "========================================"
        )

        print(
            "1/6 Executing code..."
        )

        execution_result = execute_code_for_video(
            code,
            language
        )

        if not execution_result.get(
            "success"
        ):

            raise RuntimeError(
                execution_result.get(
                    "error",
                    "Code execution failed."
                )
            )

        original_steps = execution_result.get(
            "steps",
            []
        )

        if not original_steps:

            raise RuntimeError(
                "Code executed successfully but "
                "no execution steps were generated."
            )

        print(
            f"Execution steps: "
            f"{len(original_steps)}"
        )

        # ====================================================
        # 2. CREATE EXPLANATIONS ONLY ONCE
        # ====================================================

        print(
            "2/6 Creating explanations..."
        )

        explained_result = explain_execution(
            code,
            execution_result
        )

        steps = explained_result.get(
            "steps",
            []
        )

        # ----------------------------------------------------
        # FALLBACK
        # ----------------------------------------------------

        if not steps:

            steps = []

            for step in original_steps:

                steps.append(
                    {
                        **step,
                        "explanation":
                            create_step_explanation(
                                step
                            )
                    }
                )

        if not steps:

            raise RuntimeError(
                "No explanation steps were generated."
            )

        # ====================================================
        # 3. OPTIMIZE LONG EXECUTION TRACE
        # ====================================================

        original_step_count = len(
            steps
        )

        # Maximum visual scenes.
        #
        # Example:
        #
        # 39 steps  → 39 scenes
        # 100 steps → 100 scenes
        # 500 steps → around 120 scenes
        # 5000 steps → around 120 scenes
        #
        MAX_VISUAL_STEPS = 120

        if len(steps) > MAX_VISUAL_STEPS:

            print(
                f"Large execution trace detected: "
                f"{len(steps)} steps."
            )

            first_count = 40
            last_count = 40

            middle_count = (
                MAX_VISUAL_STEPS
                - first_count
                - last_count
            )

            first_steps = steps[
                :first_count
            ]

            last_steps = steps[
                -last_count:
            ]

            middle_source = steps[
                first_count:
                len(steps) - last_count
            ]

            middle_steps = []

            if (
                middle_count > 0
                and middle_source
            ):

                interval = max(
                    1,
                    math.ceil(
                        len(middle_source)
                        / middle_count
                    )
                )

                middle_steps = (
                    middle_source[
                        ::interval
                    ][
                        :middle_count
                    ]
                )

            steps = (
                first_steps
                + middle_steps
                + last_steps
            )

            print(
                f"Visual timeline reduced to "
                f"{len(steps)} scenes."
            )

        total_steps = len(
            steps
        )

        # ====================================================
        # 4. PREPARE EXPLANATIONS
        # ====================================================

        explanations = []

        for step in steps:

            explanation = step.get(
                "explanation",
                ""
            )

            if isinstance(
                explanation,
                dict
            ):

                explanation = (
                    explanation.get(
                        "logic"
                    )
                    or explanation.get(
                        "summary"
                    )
                    or ""
                )

            if not explanation:

                explanation = (
                    create_step_explanation(
                        step
                    )
                )

            explanation = clean_text(
                explanation
            )

            if not explanation:

                explanation = (
                    "The program is "
                    "executing this step."
                )

            explanations.append(
                explanation
            )

        # ====================================================
        # 5. GENERATE ONE ENGLISH NARRATION
        # ====================================================

        print(
            "3/6 Generating English narration..."
        )

        # Use MP3 for Edge TTS, then fall back to local WAV if the
        # online service is unavailable or returns an error.
        audio_path = os.path.join(
            temp_dir,
            "narration.mp3"
        )

        narration_parts = []
        for index, explanation in enumerate(explanations, start=1):
            narration_parts.append(f"Step {index}. {explanation}")
        narration_text = " ".join(narration_parts)
        audio_created = False

        if edge_tts is not None:
            try:
                generate_voice(narration_text, audio_path)
                if os.path.isfile(audio_path) and os.path.getsize(audio_path) > 0:
                    audio_created = True
                    print("English AI narration created using Edge TTS.")
            except Exception as voice_error:
                print("Edge TTS failed; trying local narration:", voice_error)

        if not audio_created:
            local_audio_path = os.path.join(temp_dir, "narration.wav")
            try:
                generate_local_voice(narration_text, local_audio_path)
                audio_path = local_audio_path
                audio_created = True
                print("English narration created locally using pyttsx3.")
            except Exception as voice_error:
                print("Local TTS failed:", voice_error)
                print("WARNING: both speech methods failed; video will be silent.")

        # ====================================================
        # 6. CALCULATE TIMELINE
        # ====================================================

        print(
            "4/6 Preparing synchronized timeline..."
        )

        if audio_created:

            total_audio_duration = (
                get_audio_duration(
                    audio_path
                )
            )

            # Safety check
            if (
                total_audio_duration <= 0
                or math.isnan(
                    total_audio_duration
                )
            ):

                total_audio_duration = (
                    total_steps * 2.5
                )

        else:

            total_audio_duration = (
                total_steps * 2.5
            )

        # ----------------------------------------------------
        # Duration based on explanation length
        # ----------------------------------------------------

        text_lengths = []

        for explanation in explanations:

            text_lengths.append(
                max(
                    25,
                    len(explanation)
                )
            )

        total_text_length = sum(
            text_lengths
        )

        durations = []

        for text_length in text_lengths:

            duration = (
                total_audio_duration
                * text_length
                / total_text_length
            )

            # Minimum scene duration
            duration = max(
                1.5,
                duration
            )

            durations.append(
                duration
            )

        # ----------------------------------------------------
        # Normalize duration
        # ----------------------------------------------------

        duration_sum = sum(
            durations
        )

        if duration_sum > 0:

            scale = (
                total_audio_duration
                / duration_sum
            )

            durations = [
                duration * scale
                for duration in durations
            ]

        # ====================================================
        # 7. CREATE ONLY ONE IMAGE PER STEP
        # ====================================================

        print(
            "5/6 Creating visual scenes..."
        )

        image_paths = []

        captions = []

        current_time = 0.0

        for step_index, step in enumerate(
            steps,
            start=1
        ):

            explanation = explanations[
                step_index - 1
            ]

            variables = step.get(
                "variables",
                {}
            )

            # ------------------------------------------------
            # Create ONE image.
            #
            # Old system:
            #
            # 4 seconds × 24 FPS = 96 frames
            #
            # New system:
            #
            # 1 PNG image
            #
            # FFmpeg controls how long it stays.
            # ------------------------------------------------

            frame = create_canvas()

            draw = ImageDraw.Draw(
                frame
            )

            draw_header(
                draw,
                problem_title,
                "AI-powered line-by-line explanation"
            )

            draw_code_panel(
                draw,
                code,
                current_line=step.get(
                    "line_number"
                ),
                x=40,
                y=155,
                width=710,
                height=430
            )

            draw_explanation_panel(
                draw,
                explanation,
                x=775,
                y=155,
                width=465,
                height=300
            )

            # ------------------------------------------------
            # Visual state
            # ------------------------------------------------

            state = extract_visual_state(
                variables
            )

            if state.get(
                "array"
            ):

                draw_array_visualization(
                    draw,
                    state["array"],
                    left=state["left"],
                    right=state["right"],
                    mid=state["mid"],
                    target=state["target"]
                )

            # ------------------------------------------------
            # Variables
            # ------------------------------------------------

            draw_variables(
                draw,
                variables,
                x=40,
                y=600,
                width=1200,
                height=75
            )

            # ------------------------------------------------
            # Progress
            # ------------------------------------------------

            draw_footer(
                draw,
                step_index,
                total_steps
            )

            # ------------------------------------------------
            # Save image
            # ------------------------------------------------

            image_path = os.path.join(
                temp_dir,
                f"scene_{step_index:04d}.png"
            )

            frame.save(
                image_path
            )

            image_paths.append(
                image_path
            )

            # ------------------------------------------------
            # Caption
            # ------------------------------------------------

            scene_duration = durations[
                step_index - 1
            ]

            captions.append(
                {
                    "start": current_time,
                    "end":
                        current_time
                        + scene_duration,
                    "text": explanation
                }
            )

            current_time += (
                scene_duration
            )

        # ====================================================
        # 8. CREATE FFMPEG CONCAT FILE
        # ====================================================

        concat_file = os.path.join(
            temp_dir,
            "scenes.txt"
        )

        with open(
            concat_file,
            "w",
            encoding="utf-8"
        ) as file:

            for index, image_path in enumerate(
                image_paths
            ):

                normalized = (
                    str(
                        Path(
                            image_path
                        ).resolve()
                    )
                    .replace(
                        "\\",
                        "/"
                    )
                    .replace(
                        "'",
                        "'\\''"
                    )
                )

                file.write(
                    f"file '{normalized}'\n"
                )

                file.write(
                    f"duration "
                    f"{durations[index]:.3f}\n"
                )

            # FFmpeg concat requires the last
            # image to be repeated.

            if image_paths:

                normalized = (
                    str(
                        Path(
                            image_paths[-1]
                        ).resolve()
                    )
                    .replace(
                        "\\",
                        "/"
                    )
                    .replace(
                        "'",
                        "'\\''"
                    )
                )

                file.write(
                    f"file '{normalized}'\n"
                )

        # ====================================================
        # 9. CREATE VIDEO WITH FFMPEG
        # ====================================================

        ffmpeg = shutil.which(
            "ffmpeg"
        )

        if ffmpeg is None:

            raise RuntimeError(
                "FFmpeg was not found in PATH."
            )

        silent_video = os.path.join(
            temp_dir,
            "visual_video.mp4"
        )

        video_command = [
            ffmpeg,
            "-y",

            "-f",
            "concat",

            "-safe",
            "0",

            "-i",
            concat_file,

            "-r",
            str(FPS),

            "-c:v",
            "libx264",

            # Faster encoding
            "-preset",
            "veryfast",

            "-crf",
            "23",

            "-pix_fmt",
            "yuv420p",

            silent_video
        ]

        video_result = subprocess.run(
            video_command,
            capture_output=True,
            text=True
        )

        if video_result.returncode != 0:

            raise RuntimeError(
                "FFmpeg video generation failed:\n"
                + video_result.stderr
            )

        # ====================================================
        # 10. ADD ENGLISH VOICE
        # ====================================================

        if audio_created:

            print(
                "6/6 Merging English narration..."
            )

            merge_audio(
                silent_video,
                audio_path,
                str(final_output)
            )

        else:

            print(
                "6/6 Finalizing silent video..."
            )

            shutil.copy2(
                silent_video,
                final_output
            )

        # ====================================================
        # 11. CREATE CAPTIONS
        # ====================================================

        subtitle_path = (
            output_dir
            / f"{safe_title}_captions.srt"
        )

        create_srt(
            captions,
            str(subtitle_path)
        )

        # ====================================================
        # 12. VERIFY
        # ====================================================

        if not final_output.exists():

            raise RuntimeError(
                "Video file was not created."
            )

        file_size = (
            final_output.stat().st_size
        )

        print(
            "========================================"
        )

        print(
            "VIDEO GENERATION COMPLETE"
        )

        print(
            f"Original execution steps: "
            f"{original_step_count}"
        )

        print(
            f"Visual scenes: "
            f"{total_steps}"
        )

        print(
            f"Audio: "
            f"{'English AI Voice' if audio_created else 'Silent'}"
        )

        print(
            f"Video size: "
            f"{file_size / (1024 * 1024):.2f} MB"
        )

        print(
            f"Output: "
            f"{final_output}"
        )

        print(
            "========================================"
        )

        return str(
            final_output.resolve()
        )

    finally:

        shutil.rmtree(
            temp_dir,
            ignore_errors=True
        )