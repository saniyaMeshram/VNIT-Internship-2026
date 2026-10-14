"""
ExplainMate Pro - Python Language Adapter

Connects the universal language architecture
to the existing Python execution and tracking system.
"""

from services.execution_service import execute_python
from services.execution_tracker import track_execution
from services.explanation_engine import explain_execution
from services.concept_detector import detect_concepts


LANGUAGE = "python"
DISPLAY_NAME = "Python"
EXTENSION = ".py"


def validate(code: str) -> dict:
    """
    Basic Python code validation.
    """

    if not code or not code.strip():
        return {
            "valid": False,
            "error": "Code cannot be empty."
        }

    return {
        "valid": True,
        "error": ""
    }


def execute(code: str, input_data: str = "") -> dict:
    """
    Execute Python code using the existing
    ExplainMate Python execution service.

    input_data contains the values entered by
    the user in the ExplainMate Input box.
    """

    validation = validate(code)

    if not validation["valid"]:
        return {
            "success": False,
            "output": "",
            "error": validation["error"],
            "return_code": -1
        }

    return execute_python(code, input_data)


def track(code: str) -> dict:
    """
    Generate line-by-line execution trace.
    """

    validation = validate(code)

    if not validation["valid"]:
        return {
            "success": False,
            "steps": [],
            "output": "",
            "error": validation["error"]
        }

    return track_execution(code)


def explain(code: str, execution_result: dict) -> dict:
    """
    Generate line-by-line explanation
    using the existing explanation engine.
    """

    validation = validate(code)

    if not validation["valid"]:
        return {
            "success": False,
            "steps": [],
            "output": "",
            "error": validation["error"]
        }

    return explain_execution(
        code,
        execution_result
    )


def detect(code: str, input_data: str = "") -> list:
    """
    Detect programming concepts from Python code.
    """

    validation = validate(code)

    if not validation["valid"]:
        return []

    return detect_concepts(code)


def analyze(code: str) -> dict:
    """
    Complete Python analysis pipeline.

    Flow:

    Code
      ↓
    Execute
      ↓
    Track
      ↓
    Explain
      ↓
    Detect Concepts
    """

    validation = validate(code)

    if not validation["valid"]:
        return {
            "success": False,
            "language": LANGUAGE,
            "execution": {},
            "explanation": {},
            "concepts": [],
            "error": validation["error"]
        }

    execution_result = track(code)

    explanation_result = explain(
        code,
        execution_result
    )

    concepts = detect(code)

    return {
        "success": True,
        "language": LANGUAGE,
        "execution": execution_result,
        "explanation": explanation_result,
        "concepts": concepts
    }


def get_info() -> dict:
    """
    Return adapter information.
    """

    return {
        "id": LANGUAGE,
        "name": DISPLAY_NAME,
        "extension": EXTENSION,
        "execution": True,
        "visualization": True,
        "explanation": True,
        "concept_detection": True
    }