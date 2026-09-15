from services.video_service import generate_video


CODE = """
def binary_search(arr, target):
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


print("=" * 60)
print("        EXPLAINMATE PRO VIDEO TEST")
print("=" * 60)

try:

    video_path = generate_video(
        problem_title="Binary Search",
        code=CODE
    )

    print()
    print("VIDEO GENERATION SUCCESS")
    print()
    print("VIDEO PATH:")
    print(video_path)
    print()

except Exception as error:

    print()
    print("VIDEO GENERATION FAILED")
    print()
    print(type(error).__name__)
    print(error)