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