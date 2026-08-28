from services.execution_tracker import track_execution
from services.explanation_engine import explain_execution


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
print("======================================")
print("       EXPLAINMATE PRO TEST")
print("======================================")
print()


# Run execution tracker
result = track_execution(code)

print("TRACKER SUCCESS:", result.get("success"))
print()


# Generate English explanations
explained = explain_execution(code, result)

print("EXPLANATION SUCCESS:", explained.get("success"))
print()


# Display every tracked step
for step in explained.get("steps", []):

    print("--------------------------------------")

    print("STEP:", step.get("step"))

    print("LINE:", step.get("line_number"))

    print("CODE:", step.get("code"))

    print("EXPLANATION:", step.get("explanation"))

    print("VARIABLES:", step.get("variables"))

    print()


print("--------------------------------------")

print("PROGRAM OUTPUT:")

print(explained.get("output"))

print("--------------------------------------")

print("ERROR:")

print(explained.get("error"))