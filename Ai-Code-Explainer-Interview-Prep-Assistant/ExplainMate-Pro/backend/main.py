from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
import os

from services.video_service import generate_video
from services.ollama_service import explain_code
from services.execution_service import execute_python

from services.execution_tracker import track_execution
from services.explanation_engine import explain_execution
from services.concept_detector import detect_concepts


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


class AnalyzeRequest(BaseModel):
    code: str
    language: str = "python"


class VideoRequest(BaseModel):
    code: str
    problem_title: str


# ============================================================
# HOME
# ============================================================

@app.get("/")
def home():

    return {
        "success": True,
        "message": "ExplainMate Pro Backend Running 🚀",
        "version": "2.0.0"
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

        return execute_python(
            request.code
        )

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

        if request.language.lower() != "python":

            return {
                "success": False,
                "error": (
                    "Currently Python execution is supported."
                )
            }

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

        video_path = generate_video(
            request.problem_title,
            request.code
        )

        if not os.path.exists(video_path):

            return {
                "success": False,
                "error": "Video was not created."
            }

        return {
            "success": True,
            "message": "AI video generated successfully.",
            "video_path": video_path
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