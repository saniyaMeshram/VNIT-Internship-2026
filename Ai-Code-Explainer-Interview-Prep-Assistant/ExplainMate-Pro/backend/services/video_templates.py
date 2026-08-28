import os
import textwrap

import numpy as np
from PIL import Image, ImageDraw, ImageFont


# ============================================================
# VIDEO SIZE
# ============================================================

VIDEO_WIDTH = 1280
VIDEO_HEIGHT = 720


# ============================================================
# COLORS
# ============================================================

BG = (7, 12, 25)

PANEL = (15, 25, 45)

PANEL_2 = (10, 20, 37)

BORDER = (45, 65, 95)

TEXT = (235, 242, 255)

MUTED = (135, 155, 185)

BLUE = (55, 135, 255)

BLUE_DARK = (25, 70, 160)

GREEN = (50, 220, 140)

YELLOW = (255, 205, 55)

ORANGE = (255, 145, 55)

RED = (255, 90, 100)

PURPLE = (180, 100, 255)

WHITE = (255, 255, 255)

BLACK = (0, 0, 0)


# ============================================================
# FONT HELPERS
# ============================================================

def _find_font():

    possible_fonts = [

        # Windows
        r"C:\Windows\Fonts\segoeui.ttf",

        r"C:\Windows\Fonts\arial.ttf",

        # Common Linux
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",

    ]

    for path in possible_fonts:

        if os.path.exists(path):

            return path

    return None


def _find_mono_font():

    possible_fonts = [

        # Windows
        r"C:\Windows\Fonts\consola.ttf",

        r"C:\Windows\Fonts\cour.ttf",

        # Linux
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",

    ]

    for path in possible_fonts:

        if os.path.exists(path):

            return path

    return None


FONT_PATH = _find_font()

MONO_FONT_PATH = _find_mono_font()


def get_font(size=24, mono=False):

    path = (
        MONO_FONT_PATH
        if mono
        else FONT_PATH
    )

    if path:

        try:

            return ImageFont.truetype(
                path,
                size
            )

        except Exception:
            pass

    return ImageFont.load_default()


# ============================================================
# TEXT HELPERS
# ============================================================

def draw_text(
    draw,
    position,
    text,
    size=24,
    fill=TEXT,
    mono=False,
    anchor=None
):

    font = get_font(
        size,
        mono
    )

    draw.text(
        position,
        str(text),
        font=font,
        fill=fill,
        anchor=anchor
    )


def wrap_text(
    text,
    width
):

    if not text:

        return []

    return textwrap.wrap(
        str(text),
        width=width,
        break_long_words=False,
        break_on_hyphens=False
    )


# ============================================================
# ROUNDED RECTANGLE
# ============================================================

def rounded_box(
    draw,
    xy,
    radius=16,
    fill=PANEL,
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


# ============================================================
# MAIN FRAME FUNCTION
# ============================================================

def create_frame(
    algorithm,
    event,
    step_number,
    total_steps
):
    """
    Create one complete animation frame.

    The same function is used for every video step.

    The current source-code line is highlighted using:

        event["highlight_line"]

    """

    # --------------------------------------------------------
    # Create image
    # --------------------------------------------------------

    image = Image.new(
        "RGB",
        (
            VIDEO_WIDTH,
            VIDEO_HEIGHT
        ),
        BG
    )

    draw = ImageDraw.Draw(
        image
    )

    # --------------------------------------------------------
    # Safe values
    # --------------------------------------------------------

    if event is None:

        event = {}

    if total_steps is None:

        total_steps = 1

    if total_steps <= 0:

        total_steps = 1

    if step_number is None:

        step_number = 1

    if step_number <= 0:

        step_number = 1

    # --------------------------------------------------------
    # Current highlighted line
    # --------------------------------------------------------

    current_line = event.get(
        "highlight_line",
        event.get(
            "line_number",
            event.get(
                "line",
                0
            )
        )
    )

    if current_line is None:

        current_line = 0

    try:

        current_line = int(
            current_line
        )

    except Exception:

        current_line = 0

    # --------------------------------------------------------
    # Title
    # --------------------------------------------------------

    title = event.get(
        "title"
    )

    if not title:

        title = _algorithm_title(
            algorithm
        )

    draw_text(
        draw,
        (
            55,
            25
        ),
        title,
        size=34,
        fill=WHITE
    )

    # --------------------------------------------------------
    # Step
    # --------------------------------------------------------

    draw_text(
        draw,
        (
            VIDEO_WIDTH - 60,
            38
        ),
        f"STEP {step_number} / {total_steps}",
        size=18,
        fill=BLUE,
        anchor="ra"
    )

    # --------------------------------------------------------
    # Progress bar
    # --------------------------------------------------------

    progress_x1 = 55

    progress_x2 = VIDEO_WIDTH - 55

    progress_y = 75

    draw.rounded_rectangle(
        (
            progress_x1,
            progress_y,
            progress_x2,
            progress_y + 7
        ),
        radius=4,
        fill=(35, 48, 70)
    )

    progress = (
        float(step_number)
        / float(total_steps)
    )

    progress = max(
        0.0,
        min(
            progress,
            1.0
        )
    )

    progress_width = (
        progress_x2
        - progress_x1
    ) * progress

    if progress_width > 0:

        draw.rounded_rectangle(
            (
                progress_x1,
                progress_y,
                progress_x1 + progress_width,
                progress_y + 7
            ),
            radius=4,
            fill=BLUE
        )

    # ========================================================
    # MAIN PANELS
    # ========================================================

    code_x1 = 55
    code_y1 = 105
    code_x2 = 620
    code_y2 = 485

    visual_x1 = 645
    visual_y1 = 105
    visual_x2 = 1225
    visual_y2 = 485

    explanation_x1 = 55
    explanation_y1 = 505
    explanation_x2 = 1225
    explanation_y2 = 680

    # --------------------------------------------------------
    # Code panel
    # --------------------------------------------------------

    rounded_box(
        draw,
        (
            code_x1,
            code_y1,
            code_x2,
            code_y2
        ),
        radius=18,
        fill=PANEL,
        outline=BORDER,
        width=2
    )

    # --------------------------------------------------------
    # Visualization panel
    # --------------------------------------------------------

    rounded_box(
        draw,
        (
            visual_x1,
            visual_y1,
            visual_x2,
            visual_y2
        ),
        radius=18,
        fill=PANEL_2,
        outline=BORDER,
        width=2
    )

    # --------------------------------------------------------
    # Explanation panel
    # --------------------------------------------------------

    rounded_box(
        draw,
        (
            explanation_x1,
            explanation_y1,
            explanation_x2,
            explanation_y2
        ),
        radius=18,
        fill=PANEL,
        outline=BORDER,
        width=2
    )

    # ========================================================
    # PANEL TITLES
    # ========================================================

    draw_text(
        draw,
        (
            code_x1 + 25,
            code_y1 + 18
        ),
        "Python Code",
        size=25,
        fill=(130, 180, 255)
    )

    draw_text(
        draw,
        (
            visual_x1 + 25,
            visual_y1 + 18
        ),
        "Algorithm Visualization",
        size=25,
        fill=(130, 180, 255)
    )

    draw_text(
        draw,
        (
            explanation_x1 + 25,
            explanation_y1 + 18
        ),
        "AI LOGIC",
        size=24,
        fill=YELLOW
    )

    # ========================================================
    # CODE
    # ========================================================

    code = event.get(
        "full_code"
    )

    if not code:

        code = event.get(
            "code_text"
        )

    if not code:

        code = event.get(
            "source_code"
        )

    if not code:

        # We don't have the entire code in the event.
        # Display the current code line instead.
        current_code = event.get(
            "code",
            ""
        )

        code = str(
            current_code
            if current_code is not None
            else ""
        )

    code_lines = str(
        code
    ).splitlines()

    # --------------------------------------------------------
    # If only current line was supplied
    # --------------------------------------------------------

    if len(code_lines) <= 1:

        # Try to use code_lines supplied by engine

        possible_lines = event.get(
            "code_lines"
        )

        if possible_lines:

            code_lines = possible_lines

    # --------------------------------------------------------
    # Code display configuration
    # --------------------------------------------------------

    code_start_x = code_x1 + 22

    code_start_y = code_y1 + 65

    line_height = 27

    line_number_x = code_start_x

    code_text_x = code_start_x + 42

    available_lines = 13

    # --------------------------------------------------------
    # Scroll when code is long
    # --------------------------------------------------------

    if len(code_lines) > available_lines:

        half = available_lines // 2

        start_index = max(
            0,
            current_line - half - 1
        )

        max_start = max(
            0,
            len(code_lines)
            - available_lines
        )

        start_index = min(
            start_index,
            max_start
        )

    else:

        start_index = 0

    visible_lines = code_lines[
        start_index:
        start_index + available_lines
    ]

    # ========================================================
    # DRAW EVERY SOURCE LINE
    # ========================================================

    for visible_index, line in enumerate(
        visible_lines
    ):

        real_index = (
            start_index
            + visible_index
        )

        line_number = (
            real_index + 1
        )

        y = (
            code_start_y
            + visible_index
            * line_height
        )

        # ----------------------------------------------------
        # Current line?
        # ----------------------------------------------------

        is_current = (
            line_number
            == current_line
        )

        # ----------------------------------------------------
        # Highlight
        # ----------------------------------------------------

        if is_current:

            rounded_box(
                draw,
                (
                    code_x1 + 12,
                    y - 3,
                    code_x2 - 12,
                    y + line_height - 2
                ),
                radius=7,
                fill=(30, 70, 165)
            )

            # Left indicator

            draw.rounded_rectangle(
                (
                    code_x1 + 12,
                    y - 3,
                    code_x1 + 17,
                    y + line_height - 2
                ),
                radius=3,
                fill=BLUE
            )

        # ----------------------------------------------------
        # Line number
        # ----------------------------------------------------

        number_color = (
            (180, 210, 255)
            if is_current
            else (85, 105, 135)
        )

        draw_text(
            draw,
            (
                line_number_x,
                y
            ),
            f"{line_number:02d}",
            size=15,
            fill=number_color,
            mono=True
        )

        # ----------------------------------------------------
        # Code
        # ----------------------------------------------------

        code_color = (
            WHITE
            if is_current
            else (185, 195, 215)
        )

        # Prevent extremely long lines from
        # destroying the panel layout.

        display_line = line

        if len(display_line) > 48:

            display_line = (
                display_line[:45]
                + "..."
            )

        draw_text(
            draw,
            (
                code_text_x,
                y
            ),
            display_line,
            size=15,
            fill=code_color,
            mono=True
        )

    # ========================================================
    # VISUALIZATION
    # ========================================================

    _draw_visualization(
        draw,
        algorithm,
        event,
        visual_x1,
        visual_y1,
        visual_x2,
        visual_y2
    )

    # ========================================================
    # EXPLANATION
    # ========================================================

    explanation = event.get(
        "explanation"
    )

    if not explanation:

        explanation = event.get(
            "message"
        )

    if not explanation:

        explanation = (
            "The program is executing "
            "this step."
        )

    explanation = str(
        explanation
    )

    # --------------------------------------------------------
    # Current code label
    # --------------------------------------------------------

    current_code = event.get(
        "code",
        ""
    )

    if current_code:

        draw_text(
            draw,
            (
                explanation_x1 + 25,
                explanation_y1 + 60
            ),
            "Currently executing:",
            size=15,
            fill=MUTED
        )

        draw_text(
            draw,
            (
                explanation_x1 + 190,
                explanation_y1 + 60
            ),
            str(current_code).strip(),
            size=16,
            fill=BLUE,
            mono=True
        )

    # --------------------------------------------------------
    # Explanation text
    # --------------------------------------------------------

    explanation_lines = wrap_text(
        explanation,
        115
    )

    y = explanation_y1 + 92

    for line in explanation_lines[:3]:

        draw_text(
            draw,
            (
                explanation_x1 + 25,
                y
            ),
            line,
            size=18,
            fill=TEXT
        )

        y += 27

    # ========================================================
    # RETURN NUMPY FRAME
    # ========================================================

    return np.array(
        image,
        dtype=np.uint8
    )


# ============================================================
# ALGORITHM TITLE
# ============================================================

def _algorithm_title(
    algorithm
):

    titles = {

        "binary_search":
            "Binary Search",

        "bfs":
            "Breadth-First Search",

        "dfs":
            "Depth-First Search",

        "merge_sort":
            "Merge Sort",

        "n_queens":
            "N-Queens",

        "knapsack":
            "0/1 Knapsack",

        "climbing_stairs":
            "Climbing Stairs"
    }

    return titles.get(
        algorithm,
        "Code Explanation"
    )


# ============================================================
# VISUALIZATION DISPATCHER
# ============================================================

def _draw_visualization(
    draw,
    algorithm,
    event,
    x1,
    y1,
    x2,
    y2
):

    if algorithm == "binary_search":

        _draw_binary_search(
            draw,
            event,
            x1,
            y1,
            x2,
            y2
        )

        return

    if algorithm == "bfs":

        _draw_bfs(
            draw,
            event,
            x1,
            y1,
            x2,
            y2
        )

        return

    if algorithm == "dfs":

        _draw_dfs(
            draw,
            event,
            x1,
            y1,
            x2,
            y2
        )

        return

    # Generic visualization

    draw_text(
        draw,
        (
            x1 + 35,
            y1 + 110
        ),
        "Program is executing...",
        size=24,
        fill=BLUE
    )

    explanation = event.get(
        "message",
        "Understanding the current step."
    )

    wrapped = wrap_text(
        explanation,
        42
    )

    y = y1 + 160

    for line in wrapped[:6]:

        draw_text(
            draw,
            (
                x1 + 35,
                y
            ),
            line,
            size=17,
            fill=TEXT
        )

        y += 28


# ============================================================
# BINARY SEARCH VISUALIZATION
# ============================================================

def _draw_binary_search(
    draw,
    event,
    x1,
    y1,
    x2,
    y2
):

    arr = event.get(
        "array",
        [1, 2, 3, 4, 5]
    )

    if not isinstance(
        arr,
        list
    ):

        arr = [
            1,
            2,
            3,
            4,
            5
        ]

    target = event.get(
        "target",
        3
    )

    left = event.get(
        "left",
        0
    )

    right = event.get(
        "right",
        len(arr) - 1
    )

    mid = event.get(
        "mid",
        -1
    )

    # --------------------------------------------------------
    # SAFE values
    # --------------------------------------------------------

    try:
        left = int(left)
    except Exception:
        left = 0

    try:
        right = int(right)
    except Exception:
        right = len(arr) - 1

    try:
        mid = int(mid)
    except Exception:
        mid = -1

    # --------------------------------------------------------
    # Visualization title
    # --------------------------------------------------------

    draw_text(
        draw,
        (
            x1 + 30,
            y1 + 70
        ),
        "Searching the array",
        size=18,
        fill=MUTED
    )

    # --------------------------------------------------------
    # Array position
    # --------------------------------------------------------

    array_y = y1 + 145

    box_width = 78

    gap = 14

    total_width = (
        len(arr)
        * box_width
        + (len(arr) - 1)
        * gap
    )

    start_x = (
        x1 + x2
    ) / 2 - total_width / 2

    # --------------------------------------------------------
    # Draw array
    # --------------------------------------------------------

    for index, value in enumerate(arr):

        bx = (
            start_x
            + index
            * (box_width + gap)
        )

        by = array_y

        # -----------------------------------------------
        # Determine box color
        # -----------------------------------------------

        if index == mid:

            box_fill = (
                30,
                80,
                190
            )

            border = BLUE

        elif (
            index < left
            or index > right
        ):

            box_fill = (
                25,
                32,
                48
            )

            border = (
                55,
                65,
                85
            )

        else:

            box_fill = (
                20,
                32,
                55
            )

            border = BORDER

        # -----------------------------------------------
        # Box
        # -----------------------------------------------

        rounded_box(
            draw,
            (
                bx,
                by,
                bx + box_width,
                by + 72
            ),
            radius=12,
            fill=box_fill,
            outline=border,
            width=2
        )

        # -----------------------------------------------
        # Value
        # -----------------------------------------------

        draw_text(
            draw,
            (
                bx + box_width / 2,
                by + 23
            ),
            str(value),
            size=25,
            fill=WHITE,
            anchor="mm"
        )

        # -----------------------------------------------
        # Index
        # -----------------------------------------------

        draw_text(
            draw,
            (
                bx + box_width / 2,
                by + 51
            ),
            f"index {index}",
            size=11,
            fill=MUTED,
            anchor="mm"
        )

    # ========================================================
    # POINTERS
    # ========================================================

    pointer_y = array_y - 25

    # --------------------------------------------------------
    # LEFT
    # --------------------------------------------------------

    if (
        0 <= left < len(arr)
    ):

        left_x = (
            start_x
            + left
            * (box_width + gap)
            + box_width / 2
        )

        draw_text(
            draw,
            (
                left_x,
                pointer_y
            ),
            "LEFT",
            size=14,
            fill=GREEN,
            anchor="mm"
        )

    # --------------------------------------------------------
    # RIGHT
    # --------------------------------------------------------

    if (
        0 <= right < len(arr)
    ):

        right_x = (
            start_x
            + right
            * (box_width + gap)
            + box_width / 2
        )

        draw_text(
            draw,
            (
                right_x,
                pointer_y
            ),
            "RIGHT",
            size=14,
            fill=ORANGE,
            anchor="mm"
        )

    # --------------------------------------------------------
    # MID
    # --------------------------------------------------------

    if (
        0 <= mid < len(arr)
    ):

        mid_x = (
            start_x
            + mid
            * (box_width + gap)
            + box_width / 2
        )

        draw_text(
            draw,
            (
                mid_x,
                array_y + 95
            ),
            "MID",
            size=14,
            fill=BLUE,
            anchor="mm"
        )

    # ========================================================
    # TARGET CARD
    # ========================================================

    card_y = y1 + 285

    rounded_box(
        draw,
        (
            x1 + 30,
            card_y,
            x2 - 30,
            card_y + 75
        ),
        radius=12,
        fill=(20, 32, 55),
        outline=BORDER,
        width=1
    )

    draw_text(
        draw,
        (
            x1 + 50,
            card_y + 18
        ),
        f"Target = {target}",
        size=20,
        fill=YELLOW
    )

    # --------------------------------------------------------
    # Middle value
    # --------------------------------------------------------

    if (
        0 <= mid < len(arr)
    ):

        middle_value = arr[mid]

        draw_text(
            draw,
            (
                x1 + 50,
                card_y + 47
            ),
            f"arr[mid] = {middle_value}",
            size=16,
            fill=TEXT
        )

    # ========================================================
    # CURRENT ACTION
    # ========================================================

    action = event.get(
        "message",
        ""
    )

    if action:

        action_lines = wrap_text(
            action,
            48
        )

        y = y1 + 380

        for line in action_lines[:2]:

            draw_text(
                draw,
                (
                    x1 + 30,
                    y
                ),
                line,
                size=14,
                fill=MUTED
            )

            y += 22


# ============================================================
# BFS
# ============================================================

def _draw_bfs(
    draw,
    event,
    x1,
    y1,
    x2,
    y2
):

    queue = event.get(
        "queue",
        []
    )

    node = event.get(
        "node"
    )

    draw_text(
        draw,
        (
            x1 + 35,
            y1 + 90
        ),
        "Queue",
        size=22,
        fill=GREEN
    )

    if not queue:

        queue = [0]

    x = x1 + 40

    for value in queue[:6]:

        rounded_box(
            draw,
            (
                x,
                y1 + 140,
                x + 70,
                y1 + 200
            ),
            radius=10,
            fill=(25, 55, 80),
            outline=BORDER,
            width=2
        )

        draw_text(
            draw,
            (
                x + 35,
                y1 + 170
            ),
            str(value),
            size=22,
            fill=WHITE,
            anchor="mm"
        )

        x += 85

    if node is not None:

        draw_text(
            draw,
            (
                x1 + 35,
                y1 + 250
            ),
            f"Currently visiting node {node}",
            size=18,
            fill=BLUE
        )


# ============================================================
# DFS
# ============================================================

def _draw_dfs(
    draw,
    event,
    x1,
    y1,
    x2,
    y2
):

    node = event.get(
        "node",
        0
    )

    draw_text(
        draw,
        (
            x1 + 35,
            y1 + 100
        ),
        "Depth First Search",
        size=23,
        fill=PURPLE
    )

    draw_text(
        draw,
        (
            x1 + 35,
            y1 + 160
        ),
        f"Current node: {node}",
        size=22,
        fill=WHITE
    )

    draw_text(
        draw,
        (
            x1 + 35,
            y1 + 220
        ),
        "Go deeper before backtracking.",
        size=18,
        fill=MUTED
    )