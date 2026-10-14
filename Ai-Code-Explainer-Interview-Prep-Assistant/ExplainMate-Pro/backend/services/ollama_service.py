import requests


OLLAMA_URL = "http://localhost:11434/api/generate"

MODEL = "qwen2.5-coder:3b"


def explain_code(code: str):

    prompt = f"""
You are an expert programming tutor.

Explain the following code in simple and easy language.

Code:
{code}

Give the answer in this format:

1. What the code does
2. Step-by-step explanation
3. Example
4. Time Complexity
5. Space Complexity
6. Optimization Tips
7. Interview Questions

Keep the explanation clear and useful for a student preparing for coding interviews.
"""

    response = requests.post(
        OLLAMA_URL,
        json={
            "model": MODEL,
            "prompt": prompt,
            "stream": False,
            "options": {
                "temperature": 0.2,
                "num_predict": 1000
            }
        },
        timeout=180
    )

    response.raise_for_status()

    data = response.json()

    return data.get(
        "response",
        "No response received from Ollama."
    )


def generate_code(prompt: str, language: str):

    generation_prompt = f"""
You are an expert programming code generator.

USER REQUIREMENT:
{prompt}

TARGET PROGRAMMING LANGUAGE:
{language}

Generate code that follows the user's requirement exactly.

Rules:
1. Use ONLY the requested programming language.
2. Follow the user's requirement exactly.
3. Generate complete runnable code.
4. The generated code MUST be syntactically valid.
5. The generated code MUST use correct indentation and formatting.
6. For Python, use exactly 4 spaces for indentation. NEVER use tabs.
7. Check that every if, else, elif, for, while, function, class, and try/except block has correct indentation.
8. Make sure all brackets, parentheses, quotes, and code blocks are properly closed.
9. Do not leave incomplete statements.
10. Do not include Markdown code fences.
11. Do not include explanations, comments about the generation process, or extra text outside the code.
12. Return ONLY the final programming code.
13. Before returning the code, mentally verify that it can compile or run.
"""

    response = requests.post(
        OLLAMA_URL,
        json={
            "model": MODEL,
            "prompt": generation_prompt,
            "stream": False,
            "options": {
                "temperature": 0.1,
                "num_predict": 800
            }
        },
        timeout=60
    )

    response.raise_for_status()

    data = response.json()

    return data.get(
        "response",
        ""
    ).strip()