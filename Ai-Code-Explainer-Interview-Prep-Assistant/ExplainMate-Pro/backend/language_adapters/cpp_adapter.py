"""
ExplainMate Pro - C++ Language Adapter
"""

import os
import subprocess
import tempfile
import uuid


LANGUAGE = "cpp"
DISPLAY_NAME = "C++"
EXTENSION = ".cpp"


def validate(code: str) -> dict:
    """Validate C++ source code."""

    if not code or not code.strip():
        return {
            "valid": False,
            "error": "Code cannot be empty."
        }

    return {
        "valid": True,
        "error": ""
    }


def execute(code: str) -> dict:
    """
    Compile and execute C++ code.
    """

    validation = validate(code)

    if not validation["valid"]:
        return {
            "success": False,
            "output": "",
            "error": validation["error"],
            "return_code": -1
        }

    temp_dir = tempfile.mkdtemp(
        prefix="explainmate_cpp_"
    )

    source_file = os.path.join(
        temp_dir,
        "main.cpp"
    )

    executable_file = os.path.join(
        temp_dir,
        "main.exe"
    )

    try:

        # Write source code
        with open(
            source_file,
            "w",
            encoding="utf-8"
        ) as file:
            file.write(code)

        # Compile C++
        compile_result = subprocess.run(
            [
                "g++",
                source_file,
                "-o",
                executable_file
            ],
            capture_output=True,
            text=True,
            timeout=15
        )

        # Compilation error
        if compile_result.returncode != 0:

            return {
                "success": False,
                "output": "",
                "error": compile_result.stderr,
                "return_code": compile_result.returncode
            }

        # Execute compiled program
        run_result = subprocess.run(
            [executable_file],
            capture_output=True,
            text=True,
            timeout=10
        )

        return {
            "success": run_result.returncode == 0,
            "output": run_result.stdout,
            "error": run_result.stderr,
            "return_code": run_result.returncode
        }

    except subprocess.TimeoutExpired:

        return {
            "success": False,
            "output": "",
            "error": "C++ program execution timed out.",
            "return_code": -1
        }

    except FileNotFoundError:

        return {
            "success": False,
            "output": "",
            "error": (
                "g++ compiler was not found. "
                "Please install a C++ compiler "
                "and add it to PATH."
            ),
            "return_code": -1
        }

    except Exception as e:

        return {
            "success": False,
            "output": "",
            "error": str(e),
            "return_code": -1
        }


def get_info() -> dict:
    """Return C++ adapter information."""

    return {
        "id": LANGUAGE,
        "name": DISPLAY_NAME,
        "extension": EXTENSION,
        "execution": True,
        "visualization": True,
        "explanation": True,
        "concept_detection": True
    }