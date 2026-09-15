from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
import os

from services.video_service import generate_video
from services.ollama_service import explain_code

from services.execution_tracker import track_execution
from services.explanation_engine import explain_execution
from services.concept_detector import detect_concepts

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


class AnalyzeRequest(BaseModel):
    code: str
    language: str = "python"


class VideoRequest(BaseModel):
    code: str
    problem_title: str
    language: str = "python"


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

def execute_by_language(
    code: str,
    language: str
) -> dict:
    """
    Execute code using the correct language adapter.
    """

    language_id = normalize_language(language)

    # --------------------------------------------------------
    # PYTHON
    # --------------------------------------------------------

    if language_id == "python":
        return execute_python_adapter(code)

    # --------------------------------------------------------
    # C++
    # --------------------------------------------------------

    if language_id == "cpp":
        return execute_cpp_adapter(code)

    # --------------------------------------------------------
    # C
    # --------------------------------------------------------

    if language_id == "c":
        return execute_c_adapter(code)

    # --------------------------------------------------------
    # JAVA
    # --------------------------------------------------------

    if language_id == "java":
        return execute_java_adapter(code)

    # --------------------------------------------------------
    # OTHER LANGUAGES
    # --------------------------------------------------------

    return {
        "success": False,
        "output": "",
        "error": (
            f"Execution adapter for "
            f"{language} is not implemented yet."
        ),
        "return_code": -1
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

    if "[" in code and "]" in code:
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
            request.language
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

    try:

        if not request.code.strip():

            return {
                "success": False,
                "error": "Code cannot be empty."
            }

        language_id = normalize_language(
            request.language
        )

        # ====================================================
        # PYTHON
        # ====================================================

        if language_id == "python":

            execution_result = track_execution(
                request.code
            )

            explained_result = explain_execution(
                request.code,
                execution_result
            )

            concepts = detect_concepts(
                request.code
            )

            return {
                "success": True,
                "language": request.language,
                "execution": execution_result,
                "explanation": explained_result,
                "concepts": concepts
            }

        # ====================================================
        # C++
        # ====================================================

        if language_id == "cpp":

            execution_result = execute_cpp_adapter(
                request.code
            )

            concepts = detect_cpp_concepts(
                request.code
            )

            return {
                "success": True,
                "language": request.language,

                "execution": {
                    "success": execution_result.get(
                        "success",
                        False
                    ),
                    "steps": [],
                    "output": execution_result.get(
                        "output",
                        ""
                    ),
                    "error": execution_result.get(
                        "error",
                        ""
                    ),
                    "return_code": execution_result.get(
                        "return_code",
                        -1
                    )
                },

                "explanation": {
                    "success": True,
                    "steps": [],
                    "output": execution_result.get(
                        "output",
                        ""
                    ),
                    "error": execution_result.get(
                        "error",
                        ""
                    )
                },

                "concepts": concepts
            }

        # ====================================================
        # C
        # ====================================================

        if language_id == "c":

            execution_result = execute_c_adapter(
                request.code
            )

            concepts = detect_c_concepts(
                request.code
            )

            return {
                "success": True,
                "language": request.language,

                "execution": {
                    "success": execution_result.get(
                        "success",
                        False
                    ),
                    "steps": [],
                    "output": execution_result.get(
                        "output",
                        ""
                    ),
                    "error": execution_result.get(
                        "error",
                        ""
                    ),
                    "return_code": execution_result.get(
                        "return_code",
                        -1
                    )
                },

                "explanation": {
                    "success": True,
                    "steps": [],
                    "output": execution_result.get(
                        "output",
                        ""
                    ),
                    "error": execution_result.get(
                        "error",
                        ""
                    )
                },

                "concepts": concepts
            }

        # ====================================================
        # JAVA
        # ====================================================

        if language_id == "java":

            execution_result = execute_java_adapter(
                request.code
            )

            concepts = detect_java_concepts(
                request.code
            )

            return {
                "success": True,
                "language": request.language,

                "execution": {
                    "success": execution_result.get(
                        "success",
                        False
                    ),
                    "steps": [],
                    "output": execution_result.get(
                        "output",
                        ""
                    ),
                    "error": execution_result.get(
                        "error",
                        ""
                    ),
                    "return_code": execution_result.get(
                        "return_code",
                        -1
                    )
                },

                "explanation": {
                    "success": True,
                    "steps": [],
                    "output": execution_result.get(
                        "output",
                        ""
                    ),
                    "error": execution_result.get(
                        "error",
                        ""
                    )
                },

                "concepts": concepts
            }

        # ====================================================
        # OTHER LANGUAGES
        # ====================================================

        return {
            "success": False,
            "language": request.language,
            "error": (
                f"Analysis adapter for "
                f"{request.language} "
                f"is not implemented yet."
            )
        }

    except Exception as e:

        return {
            "success": False,
            "error": str(e)
        }


# ============================================================
# GENERATE AI EXPLANATION VIDEO
# ============================================================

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
            request.code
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