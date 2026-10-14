from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware

from fastapi.responses import FileResponse

from pydantic import BaseModel

import os

import sqlite3



from services.video_service import generate_video

from services.ollama_service import explain_code



from services.execution_tracker import track_execution

from services.explanation_engine import explain_execution

from services.concept_detector import detect_concepts
from services.logic_graph_builder import build_logic_graph
from services.recursion_tree import trace_recursion_tree



from language_adapters.language_registry import (

    get_language,

    get_supported_languages

)



from language_adapters.python_adapter import (

    execute as execute_python_adapter

)



from language_adapters.cpp_adapter import (

    execute as execute_cpp_adapter

)



from language_adapters.c_adapter import (

    execute as execute_c_adapter

)



from language_adapters.java_adapter import (

    execute as execute_java_adapter

)

from language_adapters.javascript_adapter import (

    execute as execute_javascript_adapter

)

from language_adapters.typescript_adapter import (

    execute as execute_typescript_adapter

)



# Optional adapters. These are loaded dynamically so one missing optional

# adapter does not prevent the API from starting.

def execute_optional_adapter(module_name: str, code: str):

    try:

        module = __import__(module_name, fromlist=["execute"])

        execute_fn = getattr(module, "execute")

        return execute_fn(code)

    except Exception as exc:

        return {

            "success": False,

            "output": "",

            "error": str(exc),

            "return_code": -1,

            "steps": []

        }





def build_source_steps(code: str, language: str) -> list:

    """Create deterministic beginner-friendly steps for source/UI languages."""

    steps = []

    language = (language or "").lower()



    for line_number, line in enumerate(code.splitlines(), start=1):

        stripped = line.strip()



        if not stripped:

            continue



        if language == "html":

            lower = stripped.lower()

            if lower.startswith("<!doctype"):

                explanation = "This declares the document as HTML5."

            elif lower.startswith("<html"):

                explanation = "This starts the root HTML element containing the webpage."

            elif lower.startswith("<head"):

                explanation = "This starts the head section containing page metadata."

            elif lower.startswith("<title"):

                explanation = "This sets the title shown in the browser tab."

            elif lower.startswith("<body"):

                explanation = "This starts the visible webpage content."

            elif lower.startswith("<h1"):

                explanation = "This creates the main level-one heading."

            elif lower.startswith("<p"):

                explanation = "This creates a paragraph of text."

            elif stripped.startswith("</"):

                explanation = "This closing tag ends the current HTML element."

            elif stripped.startswith("<"):

                explanation = "This HTML tag creates or describes an element in the page."

            else:

                explanation = "This line contributes content or structure to the webpage."



        elif language == "css":

            if stripped.endswith("{"):

                explanation = f"This starts the CSS rule '{stripped[:-1].strip()}'."

            elif stripped == "}":

                explanation = "This closes the current CSS rule."

            elif ":" in stripped:

                prop = stripped.split(":", 1)[0].strip()

                explanation = f"This sets the CSS property '{prop}' for the current selector."

            else:

                explanation = "This line contributes to the stylesheet."



        elif language == "react":

            if stripped.startswith("import "):

                explanation = "This imports a module or React feature."

            elif "useState(" in stripped:

                explanation = "This creates React state that can change and trigger a re-render."

            elif stripped.startswith("function "):

                explanation = "This defines a React component function."

            elif stripped.startswith("return "):

                explanation = "This returns JSX describing the user interface."

            elif stripped.startswith("export "):

                explanation = "This exports code so another module can use it."

            elif "<" in stripped and ">" in stripped:

                explanation = "This line contains JSX describing part of the React interface."

            else:

                explanation = "This line contributes to the React component."



        elif language == "sql":

            upper = stripped.upper()

            if upper.startswith("CREATE TABLE"):

                explanation = "This creates a database table and defines its columns."

            elif upper.startswith("INSERT"):

                explanation = "This inserts records into a database table."

            elif upper.startswith("SELECT"):

                explanation = "This starts a query that retrieves data."

            elif upper.startswith("FROM"):

                explanation = "This identifies the table from which data is retrieved."

            elif upper.startswith("WHERE"):

                explanation = "This filters rows using a condition."

            elif upper.startswith("ORDER BY"):

                explanation = "This sorts the query result."

            elif upper.startswith("JOIN"):

                explanation = "This combines related data from another table."

            elif upper.startswith("UPDATE"):

                explanation = "This changes existing database records."

            elif upper.startswith("DELETE"):

                explanation = "This removes matching database records."

            else:

                explanation = "This SQL statement contributes to the database operation."



        else:

            if stripped.startswith(("def ", "function ")):

                explanation = "This defines a reusable function."

            elif stripped.startswith("class "):

                explanation = "This defines a class describing object structure and behavior."

            elif stripped.startswith("if "):

                explanation = "The program checks a condition and chooses a branch."

            elif stripped.startswith(("for ", "while ")):

                explanation = "This starts a loop that repeats instructions."

            elif stripped.startswith("return "):

                explanation = "This returns a value from the current function."

            elif "=" in stripped:

                explanation = "This assigns or calculates a value for later use."

            else:

                explanation = "This instruction contributes to the program."



        steps.append({

            "step": len(steps) + 1,

            "type": "source_analysis",

            "line_number": line_number,

            "highlight_line": line_number,

            "code": line,

            "message": explanation,

            "explanation": explanation,

            "voice": explanation,

            "variables": {}

        })



    return steps

# ============================================================

# APPLICATION

# ============================================================



app = FastAPI(

    title="ExplainMate Pro API",

    description="AI-powered code learning and DSA visualization platform",

    version="2.0.0"

)





# ============================================================

# CORS

# ============================================================



app.add_middleware(

    CORSMiddleware,

    allow_origins=[

        "http://localhost:5173",

        "http://127.0.0.1:5173"

    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],

)





# ============================================================

# REQUEST MODELS

# ============================================================



class CodeRequest(BaseModel):

    code: str

    language: str = "python"

    input_data: str = ""



class CodeGenerationRequest(BaseModel):

    prompt: str

    language: str = "python"





class AnalyzeRequest(BaseModel):

    code: str

    language: str = "python"





class VideoRequest(BaseModel):

    code: str

    problem_title: str

    language: str = "python"


class RecursionTreeRequest(BaseModel):
    code: str
    max_calls: int = 300





# ============================================================

# LANGUAGE HELPERS

# ============================================================



def normalize_language(language: str) -> str:

    """

    Convert language name or language ID

    into the internal language ID.

    """



    if not language:

        language = "python"



    language = language.strip()



    config = get_language(language)



    if not config:

        raise ValueError(

            f"Unsupported language: {language}"

        )



    return config["id"]





# ============================================================

# EXECUTION

# ============================================================

# ============================================================

# SQL EXECUTION

# ============================================================



def execute_sql_builtin(code: str) -> dict:

    """

    Execute SQL in a fresh in-memory SQLite database.



    Returns both readable output and structured columns/rows so

    the frontend can render a real database result table.

    """



    connection = None



    try:

        connection = sqlite3.connect(":memory:")

        cursor = connection.cursor()



        # Execute statements one by one. This supports common

        # CREATE, INSERT, UPDATE, DELETE and SELECT workflows.

        statements = [

            statement.strip()

            for statement in code.split(";")

            if statement.strip()

        ]



        last_columns = []

        last_rows = []

        affected_rows = 0



        for statement in statements:

            cursor.execute(statement)



            if cursor.description:

                last_columns = [

                    column[0]

                    for column in cursor.description

                ]

                last_rows = [

                    list(row)

                    for row in cursor.fetchall()

                ]

            else:

                affected_rows = cursor.rowcount



        connection.commit()



        if last_columns:

            lines = [

                " | ".join(str(column) for column in last_columns),

                "-" * max(

                    10,

                    len(" | ".join(str(column) for column in last_columns))

                )

            ]



            lines.extend(

                " | ".join(

                    "NULL" if value is None else str(value)

                    for value in row

                )

                for row in last_rows

            )



            output = "\n".join(lines)

        else:

            output = (

                f"SQL executed successfully. "

                f"{max(affected_rows, 0)} row(s) affected."

            )



        return {

            "success": True,

            "output": output,

            "columns": last_columns,

            "rows": last_rows,

            "row_count": len(last_rows),

            "error": "",

            "return_code": 0,

            "steps": []

        }



    except Exception as exc:

        return {

            "success": False,

            "output": "",

            "columns": [],

            "rows": [],

            "row_count": 0,

            "error": str(exc),

            "return_code": 1,

            "steps": []

        }



    finally:

        if connection is not None:

            connection.close()







def execute_by_language(

    code: str,

    language: str,

    input_data: str = ""

) -> dict:

    """

    Universal language dispatcher.



    Runtime languages use their real adapters.

    HTML/CSS/React are source/UI languages and therefore return

    a structured source timeline instead of being sent to a compiler.

    SQL uses an adapter when one is available.

    """



    language_id = normalize_language(language)



    if language_id == "python":

        return execute_python_adapter(code)



    if language_id == "cpp":

        return execute_cpp_adapter(code)



    if language_id == "c":

        return execute_c_adapter(code)



    if language_id == "java":

        return execute_java_adapter(code)



    if language_id == "javascript":

        return execute_javascript_adapter(code)



    if language_id == "typescript":

        return execute_typescript_adapter(code)



    if language_id == "sql":

        result = execute_sql_builtin(code)



        if not result.get("steps"):

            result["steps"] = build_source_steps(code, "sql")



        return result



    if language_id in ("html", "css", "react"):

        return {

            "success": True,

            "output": (

                f"{language_id.upper()} source analyzed successfully."

            ),

            "error": "",

            "return_code": 0,

            "steps": build_source_steps(code, language_id)

        }



    return {

        "success": False,

        "output": "",

        "error": f"Unsupported language: {language}",

        "return_code": -1,

        "steps": []

    }





# ============================================================

# C++ CONCEPT DETECTOR

# ============================================================



def detect_cpp_concepts(code: str) -> list:

    """

    Detect basic C++ concepts without using

    the Python AST-based concept detector.

    """



    concepts = []



    code_lower = code.lower()



    # --------------------------------------------------------

    # HEADER FILES

    # --------------------------------------------------------



    if "#include" in code_lower:

        concepts.append("header files")



    # --------------------------------------------------------

    # MAIN FUNCTION

    # --------------------------------------------------------



    if "int main" in code_lower:

        concepts.append("main function")



    # --------------------------------------------------------

    # VARIABLES

    # --------------------------------------------------------



    variable_types = [

        "int ",

        "float ",

        "double ",

        "char ",

        "bool ",

        "string "

    ]



    if any(item in code_lower for item in variable_types):

        concepts.append("variables")



    # --------------------------------------------------------

    # INPUT

    # --------------------------------------------------------



    if "cin" in code_lower:

        concepts.append("input")



    # --------------------------------------------------------

    # OUTPUT

    # --------------------------------------------------------



    if "cout" in code_lower:

        concepts.append("output")



    # --------------------------------------------------------

    # IF CONDITION

    # --------------------------------------------------------



    if "if (" in code_lower or "if(" in code_lower:

        concepts.append("conditional statement")



    # --------------------------------------------------------

    # ELSE

    # --------------------------------------------------------



    if "else" in code_lower:

        concepts.append("else statement")



    # --------------------------------------------------------

    # FOR LOOP

    # --------------------------------------------------------



    if "for (" in code_lower or "for(" in code_lower:

        concepts.append("for loop")



    # --------------------------------------------------------

    # WHILE LOOP

    # --------------------------------------------------------



    if "while (" in code_lower or "while(" in code_lower:

        concepts.append("while loop")



    # --------------------------------------------------------

    # FUNCTIONS / SCOPE

    # --------------------------------------------------------



    if "::" in code:

        concepts.append("scope resolution")



    # --------------------------------------------------------

    # ARRAYS

    # --------------------------------------------------------



    if "[" in code and "]" in code:

        concepts.append("arrays")



    # --------------------------------------------------------

    # VECTORS

    # --------------------------------------------------------



    if "vector<" in code_lower:

        concepts.append("vectors")



    # --------------------------------------------------------

    # RETURN

    # --------------------------------------------------------



    if "return " in code_lower:

        concepts.append("return statement")



    # --------------------------------------------------------

    # CLASSES

    # --------------------------------------------------------



    if "class " in code_lower:

        concepts.append("classes")



    # --------------------------------------------------------

    # OBJECTS / DYNAMIC MEMORY

    # --------------------------------------------------------



    if "new " in code_lower:

        concepts.append("dynamic memory")



    # --------------------------------------------------------

    # POINTERS

    # --------------------------------------------------------



    if "*" in code and "&" in code:

        concepts.append("pointers and references")



    # --------------------------------------------------------

    # REMOVE DUPLICATES

    # --------------------------------------------------------



    return list(dict.fromkeys(concepts))





# ============================================================

# C CONCEPT DETECTOR

# ============================================================



def detect_c_concepts(code: str) -> list:

    """

    Detect basic C programming concepts.

    """



    concepts = []



    code_lower = code.lower()



    # --------------------------------------------------------

    # HEADER FILES

    # --------------------------------------------------------



    if "#include" in code_lower:

        concepts.append("header files")



    # --------------------------------------------------------

    # MAIN FUNCTION

    # --------------------------------------------------------



    if "main(" in code_lower or "main (" in code_lower:

        concepts.append("main function")



    # --------------------------------------------------------

    # VARIABLES

    # --------------------------------------------------------



    variable_types = [

        "int ",

        "float ",

        "double ",

        "char ",

        "long ",

        "short "

    ]



    if any(item in code_lower for item in variable_types):

        concepts.append("variables")



    # --------------------------------------------------------

    # INPUT

    # --------------------------------------------------------



    if "scanf" in code_lower:

        concepts.append("input")



    # --------------------------------------------------------

    # OUTPUT

    # --------------------------------------------------------



    if "printf" in code_lower:

        concepts.append("output")



    # --------------------------------------------------------

    # IF CONDITION

    # --------------------------------------------------------



    if "if (" in code_lower or "if(" in code_lower:

        concepts.append("conditional statement")



    # --------------------------------------------------------

    # ELSE

    # --------------------------------------------------------



    if "else" in code_lower:

        concepts.append("else statement")



    # --------------------------------------------------------

    # FOR LOOP

    # --------------------------------------------------------



    if "for (" in code_lower or "for(" in code_lower:

        concepts.append("for loop")



    # --------------------------------------------------------

    # WHILE LOOP

    # --------------------------------------------------------



    if "while (" in code_lower or "while(" in code_lower:

        concepts.append("while loop")



    # --------------------------------------------------------

    # DO WHILE

    # --------------------------------------------------------



    if "do {" in code_lower or "do{" in code_lower:

        concepts.append("do while loop")



    # --------------------------------------------------------

    # ARRAYS

    # --------------------------------------------------------



    import re



    if re.search(

        r'\b(int|float|double|char|boolean|long|short|byte|String)\s+**\s*\[\s*\]\s+\w+',

        code

):

        concepts.append("arrays")

    # --------------------------------------------------------

    # POINTERS

    # --------------------------------------------------------



    if "*" in code:

        concepts.append("pointers")



    # --------------------------------------------------------

    # FUNCTIONS

    # --------------------------------------------------------



    if "return " in code_lower:

        concepts.append("return statement")



    # --------------------------------------------------------

    # STRUCTURES

    # --------------------------------------------------------



    if "struct " in code_lower:

        concepts.append("structures")



    # --------------------------------------------------------

    # REMOVE DUPLICATES

    # --------------------------------------------------------



    return list(dict.fromkeys(concepts))





# ============================================================

# JAVA CONCEPT DETECTOR

# ============================================================



def detect_java_concepts(code: str) -> list:

    """

    Detect basic Java programming concepts.

    """



    concepts = []



    code_lower = code.lower()



    # --------------------------------------------------------

    # CLASS

    # --------------------------------------------------------



    if "class " in code_lower:

        concepts.append("class")



    # --------------------------------------------------------

    # MAIN METHOD

    # --------------------------------------------------------



    if "public static void main" in code_lower:

        concepts.append("main method")



    # --------------------------------------------------------

    # VARIABLES

    # --------------------------------------------------------



    variable_types = [

        "int ",

        "float ",

        "double ",

        "char ",

        "boolean ",

        "string ",

        "long ",

        "short "

    ]



    if any(item in code_lower for item in variable_types):

        concepts.append("variables")



    # --------------------------------------------------------

    # INPUT

    # --------------------------------------------------------



    if "scanner" in code_lower:

        concepts.append("input")



    # --------------------------------------------------------

    # OUTPUT

    # --------------------------------------------------------



    if "system.out.print" in code_lower:

        concepts.append("output")



    # --------------------------------------------------------

    # IF CONDITION

    # --------------------------------------------------------



    if "if (" in code_lower or "if(" in code_lower:

        concepts.append("conditional statement")



    # --------------------------------------------------------

    # ELSE

    # --------------------------------------------------------



    if "else" in code_lower:

        concepts.append("else statement")



    # --------------------------------------------------------

    # FOR LOOP

    # --------------------------------------------------------



    if "for (" in code_lower or "for(" in code_lower:

        concepts.append("for loop")



    # --------------------------------------------------------

    # WHILE LOOP

    # --------------------------------------------------------



    if "while (" in code_lower or "while(" in code_lower:

        concepts.append("while loop")



    # --------------------------------------------------------

    # ARRAYS

    # --------------------------------------------------------



    if "[" in code and "]" in code:

        concepts.append("arrays")



    # --------------------------------------------------------

    # OBJECT CREATION

    # --------------------------------------------------------



    if "new " in code_lower:

        concepts.append("object creation")



    # --------------------------------------------------------

    # INHERITANCE

    # --------------------------------------------------------



    if "extends " in code_lower:

        concepts.append("inheritance")



    # --------------------------------------------------------

    # INTERFACE

    # --------------------------------------------------------



    if "interface " in code_lower:

        concepts.append("interface")



    # --------------------------------------------------------

    # EXCEPTION HANDLING

    # --------------------------------------------------------



    if "try" in code_lower:

        concepts.append("exception handling")



    # --------------------------------------------------------

    # RETURN

    # --------------------------------------------------------



    if "return " in code_lower:

        concepts.append("return statement")



    # --------------------------------------------------------

    # REMOVE DUPLICATES

    # --------------------------------------------------------



    return list(dict.fromkeys(concepts))





# ============================================================

# HOME

# ============================================================



@app.get("/")

def home():



    return {

        "success": True,

        "message": "ExplainMate Pro Backend Running 🚀",

        "version": "2.0.0",

        "supported_languages": get_supported_languages()

    }





# ============================================================

# HEALTH

# ============================================================



@app.get("/health")

def health():



    return {

        "success": True,

        "status": "healthy"

    }





# ============================================================

# LANGUAGES

# ============================================================



@app.get("/languages")

def languages():



    return {

        "success": True,

        "languages": get_supported_languages()

    }

# ============================================================

# AI CODE GENERATOR

# ============================================================



@app.post("/generate-code")

def generate_code_endpoint(

    request: CodeGenerationRequest

):



    try:



        if not request.prompt.strip():

            return {

                "success": False,

                "error": "Prompt cannot be empty."

            }



        language_id = normalize_language(

            request.language

        )



        from services.ollama_service import generate_code



        generated_code = generate_code(

            request.prompt,

            language_id

        )



        if not generated_code:

            return {

                "success": False,

                "error": "AI did not generate any code."

            }



        return {

            "success": True,

            "language": request.language,

            "code": generated_code

        }



    except Exception as e:



        return {

            "success": False,

            "error": str(e)

        }



# ============================================================

# AI EXPLANATION

# ============================================================



@app.post("/explain")

def explain(request: CodeRequest):



    try:



        if not request.code.strip():



            return {

                "success": False,

                "error": "Code cannot be empty."

            }



        result = explain_code(

            request.code

        )



        return {

            "success": True,

            "language": request.language,

            "explanation": result

        }



    except Exception as e:



        return {

            "success": False,

            "error": str(e)

        }





# ============================================================

# EXECUTE CODE

# ============================================================



@app.post("/execute")

def execute(request: CodeRequest):



    try:



        if not request.code.strip():



            return {

                "success": False,

                "output": "",

                "error": "Code cannot be empty.",

                "return_code": -1

            }



        result = execute_by_language(

            request.code,

            request.language,

            request.input_data

        )



        return result



    except Exception as e:



        return {

            "success": False,

            "output": "",

            "error": str(e),

            "return_code": -1

        }





# ============================================================

# COMPLETE ANALYSIS

# ============================================================



@app.post("/analyze")
def analyze(request: AnalyzeRequest):
    """Analyze code and add graph data without removing existing fields."""
    try:
        if not request.code.strip():
            return {"success": False, "error": "Code cannot be empty."}

        language_id = normalize_language(request.language)

        # Python retains the detailed runtime tracker and explanation engine.
        if language_id == "python":
            execution_result = track_execution(request.code)
            explained_result = explain_execution(
                request.code,
                execution_result
            )
            concepts = detect_concepts(request.code)
            logic_graph = build_logic_graph(
                request.code,
                explained_result
            )

            return {
                "success": True,
                "language": request.language,
                "execution": execution_result,
                "explanation": explained_result,
                "concepts": concepts,
                "logic_graph": logic_graph
            }

        # Keep the universal dispatcher for all other supported languages.
        execution_result = execute_by_language(
            request.code,
            language_id
        )

        if not execution_result.get("success", False):
            error = execution_result.get("error", "")
            empty_graph = {
                "version": 1,
                "nodes": [],
                "edges": [],
                "metadata": {
                    "node_count": 0,
                    "edge_count": 0,
                    "execution_success": False,
                    "execution_error": error
                }
            }
            return {
                "success": False,
                "language": request.language,
                "execution": execution_result,
                "explanation": {
                    "success": False,
                    "steps": [],
                    "output": execution_result.get("output", ""),
                    "error": error
                },
                "concepts": [],
                "logic_graph": empty_graph
            }

        steps = execution_result.get("steps") or []
        if not steps:
            steps = build_source_steps(request.code, language_id)

        concepts = []
        try:
            detector_name = f"detect_{language_id}_concepts"
            detector = globals().get(detector_name)
            if detector:
                concepts = detector(request.code)
        except Exception:
            concepts = []

        output = execution_result.get("output", "")
        error = execution_result.get("error", "")
        graph_input = {
            "success": True,
            "steps": steps,
            "output": output,
            "error": error
        }
        logic_graph = build_logic_graph(request.code, graph_input)

        return {
            "success": True,
            "language": request.language,
            "execution": {
                "success": True,
                "steps": steps,
                "output": output,
                "error": error,
                "return_code": execution_result.get("return_code", 0),
                "columns": execution_result.get("columns", []),
                "rows": execution_result.get("rows", []),
                "row_count": execution_result.get("row_count", 0)
            },
            "explanation": {
                "success": True,
                "steps": steps,
                "output": output,
                "error": error,
                "columns": execution_result.get("columns", []),
                "rows": execution_result.get("rows", []),
                "row_count": execution_result.get("row_count", 0)
            },
            "concepts": concepts,
            "logic_graph": logic_graph
        }

    except Exception as e:
        return {
            "success": False,
            "language": request.language,
            "error": str(e)
        }


@app.post("/generate-video")

def generate_video_endpoint(

    request: VideoRequest

):



    try:



        if not request.code.strip():



            return {

                "success": False,

                "error": "Code cannot be empty."

            }



        if not request.problem_title.strip():



            return {

                "success": False,

                "error": "Problem title cannot be empty."

            }

        # ----------------------------------------------------

        # IMPORTANT

        # ----------------------------------------------------

        #

        # The current video_service.generate_video()

        # accepts:

        #

        #     problem_title

        #     code

        #

        # We keep this call unchanged for compatibility.

        #

        # Language-aware video generation will be connected

        # after the universal visual/video adapter is added.

        # ----------------------------------------------------



        video_path = generate_video(

            request.problem_title,

            request.code,

            request.language

        )



        if not video_path:



            return {

                "success": False,

                "error": "Video generation returned no path."

            }



        if not os.path.exists(video_path):



            return {

                "success": False,

                "error": "Video was not created."

            }



        return {

            "success": True,

            "message": "AI video generated successfully.",

            "video_path": video_path,

            "language": request.language

        }



    except Exception as e:



        return {

            "success": False,

            "error": str(e)

        }





# ============================================================

# STREAM VIDEO

# ============================================================



@app.get("/video")

def get_video(path: str):



    try:



        if not path:



            return {

                "success": False,

                "error": "Video path is required."

            }



        if not os.path.exists(path):



            return {

                "success": False,

                "error": "Video file not found."

            }



        return FileResponse(

            path,

            media_type="video/mp4",

            filename="explanation.mp4"

        )



    except Exception as e:



        return {

            "success": False,

            "error": str(e)

        }


# ============================================================
# RECURSION TREE VISUALIZATION
# ============================================================

@app.post("/recursion-tree")
def create_recursion_tree(request: RecursionTreeRequest):
    if not request.code.strip():
        return {
            "success": False,
            "error": "Python code cannot be empty.",
            "nodes": [],
            "roots": [],
        }

    if not 1 <= request.max_calls <= 2000:
        return {
            "success": False,
            "error": "max_calls must be between 1 and 2000.",
            "nodes": [],
            "roots": [],
        }

    return trace_recursion_tree(
        code=request.code,
        max_calls=request.max_calls,
    )
