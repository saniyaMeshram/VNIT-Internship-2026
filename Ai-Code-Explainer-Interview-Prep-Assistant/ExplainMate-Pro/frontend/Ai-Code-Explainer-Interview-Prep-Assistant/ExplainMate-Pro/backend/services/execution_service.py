import subprocess
import tempfile
import os


def execute_python(code: str):

    file_path = None

    try:
        with tempfile.NamedTemporaryFile(
            mode="w",
            suffix=".py",
            delete=False,
            encoding="utf-8"
        ) as file:

            file.write(code)
            file_path = file.name

        result = subprocess.run(
            ["python", file_path],
            capture_output=True,
            text=True,
            timeout=5
        )

        return {
            "output": result.stdout,
            "error": result.stderr,
            "return_code": result.returncode
        }

    except subprocess.TimeoutExpired:

        return {
            "output": "",
            "error": "Program took too long to execute.",
            "return_code": -1
        }

    except Exception as e:

        return {
            "output": "",
            "error": str(e),
            "return_code": -1
        }

    finally:

        if file_path and os.path.exists(file_path):
            os.remove(file_path)