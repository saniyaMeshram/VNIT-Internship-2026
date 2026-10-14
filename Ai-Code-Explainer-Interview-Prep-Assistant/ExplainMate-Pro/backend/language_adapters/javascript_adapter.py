import os
import subprocess
import tempfile
import shutil


LANGUAGE = {
    "id": "javascript",
    "name": "JavaScript",
    "extension": ".js",
    "execution": True,
    "visualization": True,
    "explanation": True,
    "concept_detection": True,
}


def get_info():
    return LANGUAGE


def execute(code: str) -> dict:
    if not code or not code.strip():
        return {
            "success": False,
            "output": "",
            "error": "Code cannot be empty.",
            "return_code": -1,
        }

    temp_dir = tempfile.mkdtemp(
        prefix="explainmate_js_"
    )

    source_file = os.path.join(
        temp_dir,
        "main.js"
    )

    try:
        # Write JavaScript code
        with open(
            source_file,
            "w",
            encoding="utf-8"
        ) as file:
            file.write(code)

        # Execute using Node.js
        run_process = subprocess.run(
            ["node", source_file],
            capture_output=True,
            text=True,
            timeout=10,
        )

        return {
            "success": run_process.returncode == 0,
            "output": run_process.stdout,
            "error": run_process.stderr,
            "return_code": run_process.returncode,
        }

    except subprocess.TimeoutExpired:

        return {
            "success": False,
            "output": "",
            "error": "Program execution timed out.",
            "return_code": -1,
        }

    except FileNotFoundError:

        return {
            "success": False,
            "output": "",
            "error": "Node.js was not found.",
            "return_code": -1,
        }

    except Exception as e:

        return {
            "success": False,
            "output": "",
            "error": str(e),
            "return_code": -1,
        }

    finally:

        try:
            shutil.rmtree(
                temp_dir,
                ignore_errors=True
            )
        except Exception:
            pass