import ast


def analyze_code(code: str):
    """
    Analyze Python source code and extract basic
    structural information for visualization.
    """

    try:
        tree = ast.parse(code)

        functions = []
        loops = []
        conditions = []
        variables = []
        function_calls = []

        for node in ast.walk(tree):

            # Functions
            if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
                functions.append(node.name)

            # Loops
            elif isinstance(node, (ast.For, ast.While)):
                loops.append({
                    "type": "for" if isinstance(node, ast.For) else "while",
                    "line": node.lineno
                })

            # Conditions
            elif isinstance(node, ast.If):
                conditions.append({
                    "line": node.lineno
                })

            # Variables
            elif isinstance(node, ast.Assign):
                for target in node.targets:
                    if isinstance(target, ast.Name):
                        variables.append({
                            "name": target.id,
                            "line": node.lineno
                        })

            # Function calls
            elif isinstance(node, ast.Call):
                if isinstance(node.func, ast.Name):
                    function_calls.append({
                        "name": node.func.id,
                        "line": node.lineno
                    })

        return {
            "success": True,
            "functions": functions,
            "loops": loops,
            "conditions": conditions,
            "variables": variables,
            "function_calls": function_calls,
        }

    except SyntaxError as e:
        return {
            "success": False,
            "error": f"Invalid Python code: {e}"
        }

    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }