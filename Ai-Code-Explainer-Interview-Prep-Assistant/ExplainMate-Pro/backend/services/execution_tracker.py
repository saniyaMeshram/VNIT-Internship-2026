import sys
import io
import contextlib
import traceback


def track_execution(code: str):
    """
    Execute Python code and record each executed line.

    Each step contains:
    - line number
    - actual code
    - variables at that moment
    - output
    """

    lines = code.splitlines()
    execution_steps = []
    output_buffer = io.StringIO()

    def trace_function(frame, event, arg):
        # Only trace the user's code.
        if frame.f_code.co_filename != "<user_code>":
            return trace_function

        if event == "line":
            line_number = frame.f_lineno

            # Make sure line number is valid.
            if 1 <= line_number <= len(lines):

                local_variables = {}

                for name, value in frame.f_locals.items():
                    if not name.startswith("__"):
                        try:
                            # Keep values JSON-friendly/simple.
                            repr_value = repr(value)

                            if len(repr_value) > 200:
                                repr_value = repr_value[:200] + "..."

                            local_variables[name] = repr_value

                        except Exception:
                            local_variables[name] = "<unavailable>"

                execution_steps.append({
                    "step": len(execution_steps) + 1,
                    "line_number": line_number,
                    "code": lines[line_number - 1],
                    "variables": local_variables
                })

        return trace_function

    try:
        compiled_code = compile(
            code,
            "<user_code>",
            "exec"
        )

        old_trace = sys.gettrace()

        sys.settrace(trace_function)

        with contextlib.redirect_stdout(output_buffer):
            exec(compiled_code, {})

        sys.settrace(old_trace)

        return {
            "success": True,
            "steps": execution_steps,
            "output": output_buffer.getvalue(),
            "error": ""
        }

    except Exception as e:

        sys.settrace(None)

        return {
            "success": False,
            "steps": execution_steps,
            "output": output_buffer.getvalue(),
            "error": f"{type(e).__name__}: {str(e)}",
            "traceback": traceback.format_exc()
        }

    finally:
        sys.settrace(None)