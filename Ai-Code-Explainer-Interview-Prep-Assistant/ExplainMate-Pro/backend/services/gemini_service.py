import requests

OLLAMA_URL = "http://localhost:11434/api/generate"

def explain_code(code):
    prompt = f"""
You are an expert programming tutor.

Explain this code in simple language.

Code:
{code}

Also provide:
1. Step-by-step explanation
2. Time Complexity
3. Space Complexity
4. Optimization Tips
"""

    response = requests.post(
        OLLAMA_URL,
        json={
            "model": "qwen2.5-coder:7b",
            "prompt": prompt,
            "stream": False
        }
    )

    result = response.json()
    return result["response"]