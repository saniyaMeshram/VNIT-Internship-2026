import os
import subprocess
import tempfile
import shutil


LANGUAGE = {
    "id": "typescript",
    "name": "TypeScript",
    "extension": ".ts",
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
        prefix="explainmate_ts_"
    )

    source_file = os.path.join(
        temp_dir,
        "main.ts"
    )

    try:

        # ----------------------------------------------------
        # SAVE TYPESCRIPT CODE
        # ----------------------------------------------------

        with open(
            source_file,
            "w",
            encoding="utf-8"
        ) as file:
            file.write(code)

        # ----------------------------------------------------
        # FIND TYPESCRIPT COMPILER
        # ----------------------------------------------------

        project_root = os.path.abspath(
            os.path.join(
                os.path.dirname(__file__),
                "..",
                ".."
            )
        )

        local_tsc = os.path.join(
            project_root,
            "frontend",
            "node_modules",
            ".bin",
            "tsc.cmd"
        )

        if os.path.exists(local_tsc):
            tsc_command = local_tsc

        else:
            tsc_command = shutil.which("tsc")

        if not tsc_command:
            return {
                "success": False,
                "output": "",
                "error": (
                    "TypeScript compiler was not found. "
                    "Please install TypeScript in the frontend "
                    "using: npm install --save-dev typescript"
                ),
                "return_code": -1,
            }

        # ----------------------------------------------------
        # COMPILE TYPESCRIPT → JAVASCRIPT
        # ----------------------------------------------------

        compile_process = subprocess.run(
            [
                tsc_command,
                source_file,
                "--target",
                "ES2020",
                "--module",
                "commonjs",
                "--outDir",
                temp_dir,
                "--skipLibCheck",
            ],
            capture_output=True,
            text=True,
            timeout=20,
        )

        if compile_process.returncode != 0:

            return {
                "success": False,
                "output": "",
                "error": (
                    compile_process.stderr
                    or compile_process.stdout
                ),
                "return_code": compile_process.returncode,
            }

        # ----------------------------------------------------
        # FIND GENERATED JAVASCRIPT
        # ----------------------------------------------------

        javascript_file = os.path.join(
            temp_dir,
            "main.js"
        )

        if not os.path.exists(javascript_file):

            return {
                "success": False,
                "output": "",
                "error": (
                    "TypeScript compilation completed, "
                    "but JavaScript output was not found."
                ),
                "return_code": -1,
            }

        # ----------------------------------------------------
        # RUN GENERATED JAVASCRIPT
        # ----------------------------------------------------

        run_process = subprocess.run(
            [
                "node",
                javascript_file
            ],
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
            "error": "TypeScript execution timed out.",
            "return_code": -1,
        }

    except FileNotFoundError:

        return {
            "success": False,
            "output": "",
            "error": (
                "Node.js or TypeScript compiler was not found."
            ),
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