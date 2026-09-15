import os
import subprocess
import tempfile


LANGUAGE = {
    "id": "c",
    "name": "C",
    "extension": ".c",
    "execution": True,
    "visualization": True,
    "explanation": True,
    "concept_detection": True,
}


def get_info():
    return LANGUAGE


def execute(code: str) -> dict:
    """
    Compile and execute C code safely with a timeout.
    """

    if not code or not code.strip():
        return {
            "success": False,
            "output": "",
            "error": "Code cannot be empty.",
            "return_code": -1,
        }

    temp_dir = tempfile.mkdtemp(prefix="explainmate_c_")

    source_file = os.path.join(temp_dir, "main.c")
    executable_file = os.path.join(temp_dir, "main.exe")

    try:
        # Write source code
        with open(
            source_file,
            "w",
            encoding="utf-8"
        ) as file:
            file.write(code)

        # Compile
        compile_process = subprocess.run(
            [
                "gcc",
                source_file,
                "-o",
                executable_file,
            ],
            capture_output=True,
            text=True,
            timeout=15,
        )

        if compile_process.returncode != 0:
            return {
                "success": False,
                "output": "",
                "error": compile_process.stderr,
                "return_code": compile_process.returncode,
            }

        # Execute
        run_process = subprocess.run(
            [executable_file],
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
            "error": "GCC compiler was not found.",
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
        # Clean temporary files
        try:
            if os.path.exists(source_file):
                os.remove(source_file)

            if os.path.exists(executable_file):
                os.remove(executable_file)

            if os.path.exists(temp_dir):
                os.rmdir(temp_dir)

        except Exception:
            pass