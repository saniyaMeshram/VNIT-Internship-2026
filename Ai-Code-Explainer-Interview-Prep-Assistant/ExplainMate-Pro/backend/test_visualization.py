from services.execution_tracker import track_execution
from services.explanation_engine import explain_execution
from services.visualization_events import build_visualization_events


code = """def binary_search(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid

        elif arr[mid] < target:
            left = mid + 1

        else:
            right = mid - 1

    return -1


arr = [10, 20, 30, 40, 50]
target = 40

result = binary_search(arr, target)

print(result)
"""


print()
print("=" * 60)
print("        EXPLAINMATE PRO VISUALIZATION TEST")
print("=" * 60)
print()


# 1. Track execution
tracked = track_execution(code)

print("TRACKER:", tracked.get("success"))


if not tracked.get("success"):
    print("ERROR:", tracked.get("error"))
    raise SystemExit


# 2. Add English explanations
explained = explain_execution(
    code,
    tracked
)

print("EXPLANATION:", explained.get("success"))


if not explained.get("success"):
    print("ERROR:", explained.get("error"))
    raise SystemExit


# 3. Create visualization events
events = build_visualization_events(
    explained
)


print("EVENTS:", len(events))
print()


# 4. Display events
for event in events:

    print("-" * 60)

    print(
        "STEP:",
        event["step"]
    )

    print(
        "LINE:",
        event["line_number"]
    )

    print(
        "CODE:",
        event["code"]
    )

    print(
        "SUMMARY:",
        event["summary"]
    )

    print(
        "LOGIC:",
        event["logic"]
    )

    print(
        "VARIABLES:",
        event["variables"]
    )

    print(
        "VISUALIZATION:",
        event["visualization"]
    )


print()
print("=" * 60)
print("VISUALIZATION PIPELINE SUCCESS")
print("=" * 60)