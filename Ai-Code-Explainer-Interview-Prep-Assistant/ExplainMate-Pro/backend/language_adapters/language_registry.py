"""
ExplainMate Pro - Language Registry

Central configuration for all supported programming languages.
"""

LANGUAGES = {
    "Python": {
        "id": "python",
        "display_name": "Python",
        "extension": ".py",
        "type": "programming",
        "executable": True,
        "visual_mode": "execution",
    },

    "Java": {
        "id": "java",
        "display_name": "Java",
        "extension": ".java",
        "type": "programming",
        "executable": True,
        "visual_mode": "execution",
    },

    "C": {
        "id": "c",
        "display_name": "C",
        "extension": ".c",
        "type": "programming",
        "executable": True,
        "visual_mode": "execution",
    },

    "C++": {
        "id": "cpp",
        "display_name": "C++",
        "extension": ".cpp",
        "type": "programming",
        "executable": True,
        "visual_mode": "execution",
    },

    "JavaScript": {
        "id": "javascript",
        "display_name": "JavaScript",
        "extension": ".js",
        "type": "programming",
        "executable": True,
        "visual_mode": "execution",
    },

    "HTML": {
        "id": "html",
        "display_name": "HTML",
        "extension": ".html",
        "type": "markup",
        "executable": False,
        "visual_mode": "dom",
    },

    "CSS": {
        "id": "css",
        "display_name": "CSS",
        "extension": ".css",
        "type": "stylesheet",
        "executable": False,
        "visual_mode": "layout",
    },

    "TypeScript": {
        "id": "typescript",
        "display_name": "TypeScript",
        "extension": ".ts",
        "type": "programming",
        "executable": True,
        "visual_mode": "execution",
    },

    "React": {
        "id": "react",
        "display_name": "React / JSX",
        "extension": ".jsx",
        "type": "frontend",
        "executable": True,
        "visual_mode": "react",
    },

    "SQL": {
        "id": "sql",
        "display_name": "SQL",
        "extension": ".sql",
        "type": "database",
        "executable": False,
        "visual_mode": "database",
    },
}


def get_language(language: str):
    """
    Return language configuration.
    """

    if not language:
        return None

    language = language.strip()

    # Direct match
    if language in LANGUAGES:
        return LANGUAGES[language]

    # Match by internal ID
    for config in LANGUAGES.values():
        if config["id"].lower() == language.lower():
            return config

    # Match display name
    for config in LANGUAGES.values():
        if config["display_name"].lower() == language.lower():
            return config

    return None


def is_supported_language(language: str) -> bool:
    """
    Check whether a language is supported.
    """

    return get_language(language) is not None


def get_supported_languages():
    """
    Return all supported languages.
    """

    return list(LANGUAGES.keys())