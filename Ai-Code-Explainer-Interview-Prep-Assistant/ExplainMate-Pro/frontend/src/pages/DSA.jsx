import { useState } from "react";

import {

  Code2,

  Search,

  ChevronRight,

} from "lucide-react";



const categories = [

  "Arrays",

  "Strings",

  "Searching",

  "Sorting",

  "Linked List",

  "Stack & Queue",

  "Hashing",

  "Recursion",

  "Backtracking",

  "Trees",

  "Graphs",

  "Greedy",

  "Dynamic Programming",

  "Heap",

  "Bit Manipulation",

];



const problems = [

  // =====================================================

  // ARRAYS

  // =====================================================



  {

    id: 1,

    title: "Two Sum",

    category: "Arrays",

    difficulty: "Easy",

    description:

      "Given an array of integers and a target value, find two numbers whose sum equals the target.",

    starterCode:

      'def two_sum(nums, target):\n    # Write your solution here\n    pass\n\nprint(two_sum([2, 7, 11, 15], 9))',

  },



  {

    id: 2,

    title: "Maximum Subarray",

    category: "Arrays",

    difficulty: "Medium",

    description:

      "Find the contiguous subarray with the largest sum.",

    starterCode:

      "def max_subarray(nums):\n    # Write your solution here\n    pass\n\nprint(max_subarray([-2,1,-3,4,-1,2,1,-5,4]))",

  },



  // =====================================================

  // STRINGS

  // =====================================================



  {

    id: 3,

    title: "Reverse a String",

    category: "Strings",

    difficulty: "Easy",

    description:

      "Reverse the given string without changing the characters.",

    starterCode:

      'def reverse_string(s):\n    # Write your solution here\n    pass\n\nprint(reverse_string("hello"))',

  },



  // =====================================================

  // SEARCHING

  // =====================================================



  {

    id: 4,

    title: "Binary Search",

    category: "Searching",

    difficulty: "Easy",

    description:

      "Search for a target value in a sorted array using binary search.",

    starterCode:

      "def binary_search(nums, target):\n    # Write your solution here\n    pass\n\nprint(binary_search([1,2,3,4,5], 4))",

  },



  // =====================================================

  // SORTING

  // =====================================================



  {

    id: 5,

    title: "Merge Sort",

    category: "Sorting",

    difficulty: "Medium",

    description:

      "Sort an array using the merge sort divide-and-conquer algorithm.",

    starterCode:

      "def merge_sort(nums):\n    # Write your solution here\n    pass\n\nprint(merge_sort([5,2,8,1,3]))",

  },



  // =====================================================

  // LINKED LIST

  // =====================================================



  {

    id: 6,

    title: "Reverse Linked List",

    category: "Linked List",

    difficulty: "Easy",

    description:

      "Reverse a singly linked list.",

    starterCode:

      "# Define your linked list solution here\n\n# Write your solution",

  },



  // =====================================================

  // STACK & QUEUE

  // =====================================================



  {

    id: 7,

    title: "Valid Parentheses",

    category: "Stack & Queue",

    difficulty: "Easy",

    description:

      "Determine whether a string containing brackets has valid matching pairs.",

    starterCode:

      'def is_valid(s):\n    # Write your solution here\n    pass\n\nprint(is_valid("()[]{}"))',

  },



  // =====================================================

  // HASHING

  // =====================================================



  {

    id: 8,

    title: "Frequency Counter",

    category: "Hashing",

    difficulty: "Easy",

    description:

      "Count the frequency of each element in an array.",

    starterCode:

      "def frequency_counter(nums):\n    # Write your solution here\n    pass\n\nprint(frequency_counter([1,2,2,3,3,3]))",

  },



  // =====================================================

  // RECURSION

  // =====================================================



  {

    id: 9,

    title: "Factorial",

    category: "Recursion",

    difficulty: "Easy",



    description:

      "Write a recursive function to calculate the factorial of a number n.",



    starterCode:

      "def factorial(n):\n    # Write your recursive solution here\n    pass\n\nprint(factorial(5))",



    testCases: [

      {

        input: "0",

        expected: "1",

        code: "print(factorial(0))",

      },

      {

        input: "1",

        expected: "1",

        code: "print(factorial(1))",

      },

      {

        input: "5",

        expected: "120",

        code: "print(factorial(5))",

      },

      {

        input: "6",

        expected: "720",

        code: "print(factorial(6))",

      },

    ],

  },



  // =====================================================

  // FIBONACCI

  // =====================================================



  {

    id: 10,

    title: "Fibonacci Number",

    category: "Recursion",

    difficulty: "Easy",



    description:

      "Calculate the nth Fibonacci number using recursion.",



    starterCode:

      "def fibonacci(n):\n    # Write your recursive solution here\n    pass\n\nprint(fibonacci(6))",



    testCases: [

      {

        input: "0",

        expected: "0",

        code: "print(fibonacci(0))",

      },

      {

        input: "1",

        expected: "1",

        code: "print(fibonacci(1))",

      },

      {

        input: "5",

        expected: "5",

        code: "print(fibonacci(5))",

      },

      {

        input: "6",

        expected: "8",

        code: "print(fibonacci(6))",

      },

    ],

  },



  // =====================================================

  // SUM OF N NUMBERS

  // =====================================================



  {

    id: 11,

    title: "Sum of N Numbers",

    category: "Recursion",

    difficulty: "Easy",



    description:

      "Write a recursive function to calculate the sum of numbers from 1 to n.",



    starterCode:

      "def sum_n(n):\n    if n == 0:\n        return 0\n    return n + sum_n(n - 1)\n\nprint(sum_n(5))",



    testCases: [

      {

        input: "0",

        expected: "0",

        code: "print(sum_n(0))",

      },

      {

        input: "1",

        expected: "1",

        code: "print(sum_n(1))",

      },

      {

        input: "5",

        expected: "15",

        code: "print(sum_n(5))",

      },

      {

        input: "10",

        expected: "55",

        code: "print(sum_n(10))",

      },

    ],

  },



  // =====================================================

  // REVERSE STRING RECURSIVELY

  // =====================================================



  {

    id: 12,

    title: "Reverse a String Recursively",

    category: "Recursion",

    difficulty: "Easy",



    description:

      "Write a recursive function to reverse a string.",



    starterCode:

      'def reverse_string(s):\n    if len(s) <= 1:\n        return s\n    return reverse_string(s[1:]) + s[0]\n\nprint(reverse_string("hello"))',



    testCases: [

      {

        input: "hello",

        expected: "olleh",

        code: 'print(reverse_string("hello"))',

      },

      {

        input: "abc",

        expected: "cba",

        code: 'print(reverse_string("abc"))',

      },

      {

        input: "python",

        expected: "nohtyp",

        code: 'print(reverse_string("python"))',

      },

      {

        input: "racecar",

        expected: "racecar",

        code: 'print(reverse_string("racecar"))',

      },

    ],

  },



  // =====================================================

  // PALINDROME

  // =====================================================



  {

    id: 13,

    title: "Palindrome Check",

    category: "Recursion",

    difficulty: "Easy",



    description:

      "Write a recursive function to check whether a string is a palindrome.",



    starterCode:

      'def is_palindrome(s):\n    if len(s) <= 1:\n        return True\n    if s[0] != s[-1]:\n        return False\n    return is_palindrome(s[1:-1])\n\nprint(is_palindrome("madam"))',



    testCases: [

      {

        input: "madam",

        expected: "True",

        code: 'print(is_palindrome("madam"))',

      },

      {

        input: "hello",

        expected: "False",

        code: 'print(is_palindrome("hello"))',

      },

      {

        input: "racecar",

        expected: "True",

        code: 'print(is_palindrome("racecar"))',

      },

      {

        input: "python",

        expected: "False",

        code: 'print(is_palindrome("python"))',

      },

    ],

  },



  // =====================================================

  // TOWER OF HANOI

  // =====================================================



  {

    id: 14,

    title: "Tower of Hanoi",

    category: "Recursion",

    difficulty: "Medium",



    description:

      "Solve the Tower of Hanoi problem recursively. Move all disks from the source rod to the destination rod using an auxiliary rod. Only one disk can be moved at a time, and a larger disk cannot be placed on a smaller disk.",



    starterCode:

      `def tower_of_hanoi(n, source, auxiliary, destination):

    if n == 1:

        print(f"Move disk 1 from {source} to {destination}")

        return



    tower_of_hanoi(n - 1, source, destination, auxiliary)



    print(f"Move disk {n} from {source} to {destination}")



    tower_of_hanoi(n - 1, auxiliary, source, destination)



tower_of_hanoi(3, "A", "B", "C")`,



    testCases: [

      {

        input: "1",

        expected:

          "Move disk 1 from A to C",

        code:

          'tower_of_hanoi(1, "A", "B", "C")',

      },



      {

        input: "2",

        expected:

          "Move disk 1 from A to B\n" +

          "Move disk 2 from A to C\n" +

          "Move disk 1 from B to C",



        code:

          'tower_of_hanoi(2, "A", "B", "C")',

      },



      {

        input: "3",

        expected:

          "Move disk 1 from A to C\n" +

          "Move disk 2 from A to B\n" +

          "Move disk 1 from C to B\n" +

          "Move disk 3 from A to C\n" +

          "Move disk 1 from B to A\n" +

          "Move disk 2 from B to C\n" +

          "Move disk 1 from A to C",



        code:

          'tower_of_hanoi(3, "A", "B", "C")',

      },



      {

        input: "4",

        expected:

          "Move disk 1 from A to B\n" +

          "Move disk 2 from A to C\n" +

          "Move disk 1 from B to C\n" +

          "Move disk 3 from A to B\n" +

          "Move disk 1 from C to A\n" +

          "Move disk 2 from C to B\n" +

          "Move disk 1 from A to B\n" +

          "Move disk 4 from A to C\n" +

          "Move disk 1 from B to C\n" +

          "Move disk 2 from B to A\n" +

          "Move disk 1 from C to A\n" +

          "Move disk 3 from B to C\n" +

          "Move disk 1 from A to B\n" +

          "Move disk 2 from A to C\n" +

          "Move disk 1 from B to C",



        code:

          'tower_of_hanoi(4, "A", "B", "C")',

      },

    ],

  },



  // =====================================================

  // GENERATE SUBSEQUENCES

  // =====================================================



  {

    id: 15,

    title: "Generate Subsequences",

    category: "Recursion",

    difficulty: "Medium",



    description:

      "Generate all subsequences of a given string using recursion.",



    starterCode:

      `def subsequences(s, index=0, current=""):

    if index == len(s):

        if current:

            print(current)

        return



    subsequences(

        s,

        index + 1,

        current

    )



    subsequences(

        s,

        index + 1,

        current + s[index]

    )



subsequences("abc")`,



    testCases: [

      {

        input: "abc",

        expected:

          "c\n" +

          "b\n" +

          "bc\n" +

          "a\n" +

          "ac\n" +

          "ab\n" +

          "abc",



        code:

          'subsequences("abc")',

      },



      {

        input: "ab",

        expected:

          "b\n" +

          "a\n" +

          "ab",



        code:

          'subsequences("ab")',

      },



      {

        input: "a",

        expected: "a",



        code:

          'subsequences("a")',

      },



      {

        input: "",

        expected: "",



        code:

          'subsequences("")',

      },

    ],

  },



  // =====================================================

  // GENERATE SUBSETS

  // =====================================================



  {

  id: 16,

  title: "Generate Subsets",

  category: "Recursion",

  difficulty: "Medium",



  description:

    "Generate all possible subsets of an array using recursion.",



  starterCode: `def generate_subsets(nums, index=0, current=[]):

    if index == len(nums):

        print(current)

        return



    generate_subsets(

        nums,

        index + 1,

        current

    )



    generate_subsets(

        nums,

        index + 1,

        current + [nums[index]]

    )`,



  testCases: [

    {

      input: "1,2",

      expected:

        "[]\n" +

        "[2]\n" +

        "[1]\n" +

        "[1, 2]",



      code: "generate_subsets([1, 2])",

    },



    {

      input: "1,2,3",

      expected:

        "[]\n" +

        "[3]\n" +

        "[2]\n" +

        "[2, 3]\n" +

        "[1]\n" +

        "[1, 3]\n" +

        "[1, 2]\n" +

        "[1, 2, 3]",



      code: "generate_subsets([1, 2, 3])",

    },



    {

      input: "5",

      expected:

        "[]\n" +

        "[5]",



      code: "generate_subsets([5])",

    },



    {

      input: "",

      expected: "[]",

      code: "generate_subsets([])",

    },

  ],

},



  // =====================================================

  // GENERATE PERMUTATIONS

  // =====================================================



  {

  id: 17,

  title: "Generate Permutations",

  category: "Recursion",

  difficulty: "Medium",



  description:

    "Generate all permutations of a given string.",



  starterCode: `def generate_permutations(s, index=0):

    if index == len(s):

        print(s)

        return



    for i in range(index, len(s)):

        chars = list(s)



        chars[index], chars[i] = chars[i], chars[index]



        generate_permutations(

            "".join(chars),

            index + 1

        )`,



  testCases: [

    {

      input: "abc",

      expected:

        "abc\n" +

        "acb\n" +

        "bac\n" +

        "bca\n" +

        "cba\n" +

        "cab",



      code: 'generate_permutations("abc")',

    },



    {

      input: "ab",

      expected:

        "ab\n" +

        "ba",



      code: 'generate_permutations("ab")',

    },



    {

      input: "a",

      expected: "a",



      code: 'generate_permutations("a")',

    },



    {

      input: "",

      expected: "",



      code: 'generate_permutations("")',

    },

  ],

},



  // =====================================================

  // BACKTRACKING

  // =====================================================



  {

    id: 19,

    title: "Rat in a Maze",

    category: "Backtracking",

    difficulty: "Medium",



    description:

      "Find a path for a rat from the starting cell to the destination using backtracking.",



    starterCode:

      "# Write your Rat in a Maze solution here\n\npass",

  },



  {

    id: 20,

    title: "N-Queens",

    category: "Backtracking",

    difficulty: "Hard",



    description:

      "Place N queens on an N×N chessboard so that no two queens attack each other.",



    starterCode:

      "def solve_n_queens(n):\n    # Write your solution here\n    pass\n\nprint(solve_n_queens(4))",

  },



  {

    id: 21,

    title: "Sudoku Solver",

    category: "Backtracking",

    difficulty: "Hard",



    description:

      "Solve a Sudoku board using backtracking.",



    starterCode:

      "# Write your Sudoku solver here\n\npass",

  },



  // =====================================================

  // TREES

  // =====================================================



  {

    id: 22,

    title: "Binary Tree Traversal",

    category: "Trees",

    difficulty: "Easy",



    description:

      "Traverse a binary tree using preorder, inorder, or postorder traversal.",



    starterCode:

      "# Define your binary tree and traversal here\n\npass",

  },



  {

    id: 23,

    title: "Maximum Depth of Binary Tree",

    category: "Trees",

    difficulty: "Easy",



    description:

      "Find the maximum depth of a binary tree using recursion.",



    starterCode:

      "def max_depth(root):\n    # Write your solution here\n    pass",

  },



  // =====================================================

  // GRAPHS

  // =====================================================



  {

    id: 24,

    title: "BFS Traversal",

    category: "Graphs",

    difficulty: "Easy",



    description:

      "Traverse a graph using Breadth-First Search.",



    starterCode:

      "def bfs(graph, start):\n    # Write your solution here\n    pass",

  },



  {

    id: 25,

    title: "DFS Traversal",

    category: "Graphs",

    difficulty: "Easy",



    description:

      "Traverse a graph using Depth-First Search.",



    starterCode:

      "def dfs(graph, node, visited):\n    # Write your solution here\n    pass",

  },



  // =====================================================

  // DYNAMIC PROGRAMMING

  // =====================================================



  {

    id: 26,

    title: "Climbing Stairs",

    category: "Dynamic Programming",

    difficulty: "Easy",



    description:

      "Find the number of distinct ways to climb n stairs when you can climb one or two steps at a time.",



    starterCode:

      "def climb_stairs(n):\n    # Write your solution here\n    pass\n\nprint(climb_stairs(5))",

  },



  {

    id: 27,

    title: "0/1 Knapsack",

    category: "Dynamic Programming",

    difficulty: "Medium",



    description:

      "Solve the classic 0/1 Knapsack optimization problem.",



    starterCode:

      "def knapsack(weights, values, capacity):\n    # Write your solution here\n    pass",

  },


  // Additional ready-to-study examples
  {
    id: 28,
    title: "Second Largest Element",
    category: "Arrays",
    difficulty: "Easy",
    description: "Find the second-largest distinct number in an array.",
    starterCode: `def second_largest(nums):
    unique = sorted(set(nums), reverse=True)
    return unique[1] if len(unique) >= 2 else None

print(second_largest([10, 5, 8, 10, 3]))`,
  },
  {
    id: 29,
    title: "Rotate Array",
    category: "Arrays",
    difficulty: "Easy",
    description: "Rotate an array to the right by k positions.",
    starterCode: `def rotate_array(nums, k):
    if not nums:
        return nums
    k %= len(nums)
    return nums[-k:] + nums[:-k] if k else nums

print(rotate_array([1, 2, 3, 4, 5], 2))`,
  },
  {
    id: 30,
    title: "Palindrome String",
    category: "Strings",
    difficulty: "Easy",
    description: "Check whether a string reads the same forward and backward.",
    starterCode: `def is_palindrome(s):
    s = s.lower()
    return s == s[::-1]

print(is_palindrome("madam"))`,
  },
  {
    id: 31,
    title: "Anagram Check",
    category: "Strings",
    difficulty: "Easy",
    description: "Check whether two strings contain the same characters.",
    starterCode: `def are_anagrams(a, b):
    return sorted(a.lower()) == sorted(b.lower())

print(are_anagrams("listen", "silent"))`,
  },
  {
    id: 32,
    title: "Linear Search",
    category: "Searching",
    difficulty: "Easy",
    description: "Find a target value by checking each element.",
    starterCode: `def linear_search(nums, target):
    for i, value in enumerate(nums):
        if value == target:
            return i
    return -1

print(linear_search([4, 7, 2, 9], 2))`,
  },
  {
    id: 33,
    title: "Bubble Sort",
    category: "Sorting",
    difficulty: "Easy",
    description: "Sort numbers by repeatedly swapping adjacent elements.",
    starterCode: `def bubble_sort(nums):
    nums = nums[:]
    for i in range(len(nums)):
        for j in range(len(nums) - i - 1):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
    return nums

print(bubble_sort([5, 1, 4, 2, 8]))`,
  },
  {
    id: 34,
    title: "Queue Using a List",
    category: "Stack & Queue",
    difficulty: "Easy",
    description: "Demonstrate first-in, first-out queue behavior.",
    starterCode: `from collections import deque

queue = deque()
queue.append("A")
queue.append("B")
queue.append("C")

print("Removed:", queue.popleft())
print("Remaining:", list(queue))`,
  },
  {
    id: 35,
    title: "First Non-Repeating Character",
    category: "Hashing",
    difficulty: "Easy",
    description: "Find the first character that appears only once.",
    starterCode: `from collections import Counter

def first_unique(s):
    counts = Counter(s)
    for ch in s:
        if counts[ch] == 1:
            return ch
    return None

print(first_unique("swiss"))`,
  },
  {
    id: 36,
    title: "Factorial with a Loop",
    category: "Recursion",
    difficulty: "Easy",
    description: "Compare an iterative factorial with the recursive version.",
    starterCode: `def factorial_iterative(n):
    result = 1
    for value in range(2, n + 1):
        result *= value
    return result

print(factorial_iterative(5))`,
  },
  {
    id: 37,
    title: "Generate Permutations",
    category: "Backtracking",
    difficulty: "Medium",
    description: "Generate every ordering of the given characters.",
    starterCode: `from itertools import permutations

def generate_permutations(s):
    return ["".join(p) for p in permutations(s)]

print(generate_permutations("abc"))`,
  },
  {
    id: 38,
    title: "Tree Preorder Traversal",
    category: "Trees",
    difficulty: "Easy",
    description: "Visit the root before its child nodes using preorder traversal.",
    starterCode: `tree = {
    1: [2, 3],
    2: [4, 5],
    3: [],
    4: [],
    5: []
}

def preorder(node):
    print(node, end=" ")
    for child in tree[node]:
        preorder(child)

preorder(1)
print()`,
  },
  {
    id: 39,
    title: "Depth-First Search",
    category: "Graphs",
    difficulty: "Easy",
    description: "Visit graph nodes using depth-first search.",
    starterCode: `graph = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["E"],
    "D": [],
    "E": []
}

def dfs(node, visited=None):
    if visited is None:
        visited = set()
    if node in visited:
        return
    visited.add(node)
    print(node, end=" ")
    for neighbor in graph[node]:
        dfs(neighbor, visited)

dfs("A")
print()`,
  },
  {
    id: 40,
    title: "Activity Selection",
    category: "Greedy",
    difficulty: "Medium",
    description: "Select the maximum number of non-overlapping activities.",
    starterCode: `def activity_selection(activities):
    activities = sorted(activities, key=lambda item: item[1])
    selected = []
    last_end = float("-inf")
    for start, end in activities:
        if start >= last_end:
            selected.append((start, end))
            last_end = end
    return selected

print(activity_selection([(1, 3), (2, 4), (3, 5), (5, 7)]))`,
  },
  {
    id: 41,
    title: "Climbing Stairs",
    category: "Dynamic Programming",
    difficulty: "Easy",
    description: "Count ways to climb n stairs taking one or two steps at a time.",
    starterCode: `def climb_stairs(n):
    if n <= 2:
        return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b

print(climb_stairs(5))`,
  },
  {
    id: 42,
    title: "Kth Largest Element",
    category: "Heap",
    difficulty: "Medium",
    description: "Find the kth-largest distinct value in a list.",
    starterCode: `def kth_largest(nums, k):
    unique = sorted(set(nums), reverse=True)
    if k < 1 or k > len(unique):
        return None
    return unique[k - 1]

print(kth_largest([3, 2, 1, 5, 6, 4], 2))`,
  },
  {
    id: 43,
    title: "Count Set Bits",
    category: "Bit Manipulation",
    difficulty: "Easy",
    description: "Count the number of 1 bits in a positive integer.",
    starterCode: `def count_set_bits(n):
    count = 0
    while n:
        count += n & 1
        n >>= 1
    return count

print(count_set_bits(13))`,
  },

];



// =====================================================

// DSA COMPONENT

// =====================================================



function DSA() {

  const [selectedProblem, setSelectedProblem] = useState(null);
  const [showStudyHint, setShowStudyHint] = useState(false);

  const conceptByCategory = {
    "Arrays": "Work with ordered collections, indexes, and efficient ways to scan or update values.",
    "Strings": "Work with text as a sequence of characters; consider case, indexes, and repeated characters.",
    "Searching": "Find a target value. Check whether the data is sorted before choosing a search method.",
    "Sorting": "Put values in order and compare the number of comparisons and swaps.",
    "Linked List": "Understand nodes and links. Pay attention to how pointers/references change.",
    "Stack & Queue": "A stack is last-in, first-out; a queue is first-in, first-out.",
    "Hashing": "Use sets or dictionaries to look up values and count frequencies efficiently.",
    "Recursion": "A function solves a smaller version of the same problem and must have a base case.",
    "Backtracking": "Explore a choice, undo it when needed, and search for valid combinations.",
    "Trees": "Understand parent-child relationships and how traversal order changes what is visited first.",
    "Graphs": "Represent connections between nodes and track visited nodes to avoid repeated work.",
    "Greedy": "Choose the best-looking available option at each step; check why that choice is valid.",
    "Dynamic Programming": "Reuse results of smaller subproblems instead of recalculating them.",
    "Heap": "Maintain access to the smallest or largest item using a priority-based structure.",
    "Bit Manipulation": "Use binary representation and bitwise operators such as AND, OR, and shifts."
  };

  const complexityGuide = {
    "Arrays": "Try to count how many times the array is scanned. One scan is often O(n); nested scans may be O(n²).",
    "Strings": "Count how many characters are visited. Sorting characters usually costs O(n log n).",
    "Searching": "Linear search is O(n); binary search on sorted data is O(log n).",
    "Sorting": "Simple comparison sorts are often O(n²); efficient comparison sorts are often O(n log n).",
    "Linked List": "A traversal is O(n); insertion can be O(1) when the required node position is already known.",
    "Stack & Queue": "Push, pop, enqueue, and dequeue are usually O(1) with a suitable structure.",
    "Hashing": "Dictionary/set operations are usually O(1) on average, but worst cases can be slower.",
    "Recursion": "Count the number of calls and the maximum call depth; recursive calls use stack space.",
    "Backtracking": "The number of possibilities can grow exponentially, depending on the problem.",
    "Trees": "A traversal visits each node once, usually O(n).",
    "Graphs": "With adjacency lists, BFS/DFS are usually O(V + E).",
    "Greedy": "Sorting often dominates the cost, commonly O(n log n).",
    "Dynamic Programming": "Estimate the number of states multiplied by the work per state.",
    "Heap": "Reading the top is O(1); adding or removing an item is usually O(log n).",
    "Bit Manipulation": "A fixed number of bit operations is O(1); loops over bits depend on the number of bits processed."
  };

  const [selectedCategory, setSelectedCategory] =

    useState("Recursion");



  const [search, setSearch] = useState("");



  // ===================================================

  // FILTER PROBLEMS

  // ===================================================



  const filteredProblems = problems.filter(

    (problem) => {

      const categoryMatch =

        selectedCategory === "All" ||

        problem.category === selectedCategory;



      const searchMatch =

        problem.title

          .toLowerCase()

          .includes(

            search.toLowerCase()

          );



      return (

        categoryMatch &&

        searchMatch

      );

    }

  );



  // ===================================================

  // OPEN PROBLEM

  // ===================================================



  const openProblem = (problem) => {
    setSelectedProblem(problem);
  };



  // ===================================================

  // UI

  // ===================================================



  return (

    <div className="min-h-[calc(100vh-70px)] bg-slate-950 text-white p-6">



      {/* =================================================

          HEADER

      ================================================= */}



      <div className="mb-8">



        <div className="flex items-center gap-3 mb-2">



          <Code2

            className="text-blue-400"

            size={34}

          />



          <h1 className="text-3xl font-bold">

            DSA Problems

          </h1>



        </div>



        <p className="text-slate-400">

          Practice coding problems and prepare for

          technical interviews.

        </p>



      </div>



      {/* =================================================

          SEARCH

      ================================================= */}



      <div className="relative mb-6 max-w-xl">



        <Search

          className="absolute left-3 top-3 text-slate-400"

          size={20}

        />



        <input

          type="text"

          placeholder="Search problems..."

          value={search}

          onChange={(e) =>

            setSearch(e.target.value)

          }

          className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white outline-none focus:border-blue-500"

        />



      </div>



      {/* =================================================

          MAIN GRID

      ================================================= */}



      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">



        {/* =================================================

            CATEGORIES

        ================================================= */}



        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">



          <h2 className="text-lg font-semibold mb-4">

            Categories

          </h2>



          {/* ALL */}



          <button

            onClick={() =>

              setSelectedCategory("All")

            }

            className={`w-full text-left px-4 py-3 rounded-lg mb-2 ${

              selectedCategory === "All"

                ? "bg-blue-600 text-white"

                : "hover:bg-slate-800 text-slate-300"

            }`}

          >

            All Problems

          </button>



          {/* CATEGORY LIST */}



          {categories.map(

            (category) => (



              <button

                key={category}

                onClick={() =>

                  setSelectedCategory(

                    category

                  )

                }

                className={`w-full text-left px-4 py-3 rounded-lg mb-1 transition ${

                  selectedCategory ===

                  category

                    ? "bg-blue-600 text-white"

                    : "hover:bg-slate-800 text-slate-300"

                }`}

              >



                {category}



                {category ===

                  "Recursion" && (

                  <span className="ml-2">

                    ⭐

                  </span>

                )}



              </button>

            )

          )}



        </div>



        {/* =================================================

            PROBLEMS

        ================================================= */}



        <div className="lg:col-span-3">



          <div className="flex justify-between items-center mb-4">



            <h2 className="text-xl font-semibold">

              {selectedCategory}

            </h2>



            <span className="text-slate-400">

              {filteredProblems.length}{" "}

              problems

            </span>



          </div>



          <div className="space-y-3">



            {filteredProblems.map(

              (problem) => (



                <div
                  key={problem.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openProblem(problem)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openProblem(problem);
                    }
                  }}
                  className="cursor-pointer bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-blue-500 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
                >



                  <div className="flex items-center justify-between">



                    {/* PROBLEM INFO */}



                    <div className="flex items-center gap-4">



                      <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center">



                        <Code2

                          size={20}

                          className="text-blue-400"

                        />



                      </div>



                      <div>



                        <h3 className="font-semibold text-lg">

                          {problem.title}

                        </h3>



                        <p className="text-sm text-slate-500">

                          {problem.category}

                        </p>



                      </div>



                    </div>



                    {/* DIFFICULTY + OPEN */}



                    <div className="flex items-center gap-4">



                      <span

                        className={`px-3 py-1 rounded-full text-sm ${

                          problem.difficulty ===

                          "Easy"

                            ? "bg-green-500/20 text-green-400"

                            : problem.difficulty ===

                              "Medium"

                            ? "bg-yellow-500/20 text-yellow-400"

                            : "bg-red-500/20 text-red-400"

                        }`}

                      >

                        {problem.difficulty}

                      </span>



                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          openProblem(problem);
                        }}

                        className="bg-blue-600 hover:bg-blue-700 p-2 rounded-lg transition"

                        title="Solve Problem"

                      >



                        <ChevronRight

                          size={20}

                        />



                      </button>



                    </div>



                  </div>



                </div>

              )

            )}



          </div>



          {/* =================================================

              NO RESULTS

          ================================================= */}



          {filteredProblems.length ===

            0 && (



            <div className="text-center py-20 text-slate-500">



              <Code2

                size={40}

                className="mx-auto mb-3 opacity-50"

              />



              <p>

                No problems found.

              </p>



            </div>

          )}



        </div>



      </div>

      {selectedProblem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true" aria-labelledby="problem-detail-title" onClick={() => { setSelectedProblem(null); setShowStudyHint(false); }}>
          <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-5 sm:p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="mb-1 text-sm text-blue-400">{selectedProblem.category} · {selectedProblem.difficulty}</p>
                <h2 id="problem-detail-title" className="text-2xl font-bold">{selectedProblem.title}</h2>
              </div>
              <button type="button" onClick={() => { setSelectedProblem(null); setShowStudyHint(false); }} className="shrink-0 rounded-lg bg-slate-800 px-3 py-2 text-slate-200 hover:bg-slate-700" aria-label="Close problem details">Close ✕</button>
            </div>

            <section className="mb-4 rounded-xl border border-slate-800 bg-slate-950 p-4">
              <h3 className="mb-2 font-semibold text-white">Problem</h3>
              <p className="leading-7 text-slate-300">{selectedProblem.description || "Study the code below and trace how it works. Use the practice steps to understand the approach."}</p>
            </section>

            <section className="mb-4 rounded-xl border border-blue-900/70 bg-blue-950/30 p-4">
              <h3 className="mb-2 font-semibold text-blue-200">Concept you will learn</h3>
              <p className="text-sm leading-6 text-slate-300">{conceptByCategory[selectedProblem.category] || "Break the problem into smaller steps, test an example, and check edge cases."}</p>
            </section>

            <section className="mb-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold">Python example</h3>
                <button type="button" onClick={() => navigator.clipboard?.writeText(selectedProblem.starterCode || "")} className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm hover:bg-slate-800">Copy Python code</button>
              </div>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-black p-4 text-sm leading-6 text-emerald-300">{selectedProblem.starterCode || "No code example is available for this problem yet."}</pre>
              {/(^|\n)\s*pass\s*(#.*)?($|\n)|Write your solution here/.test(selectedProblem.starterCode || "") && (
                <p className="mt-2 rounded-lg border border-amber-700/50 bg-amber-950/30 p-3 text-sm text-amber-200">This is a starter template, not a complete solution yet. Replace the <code>pass</code> line with your solution before running it.</p>
              )}
            </section>

            <section className="mb-4 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <h3 className="mb-2 font-semibold">How to solve it</h3>
              <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">
                <li>Read the question and identify the input and expected result.</li>
                <li>Try a small example by hand before writing code.</li>
                <li>Trace each line and write down how important variables change.</li>
                <li>Test an edge case, such as an empty input, one item, or repeated values where relevant.</li>
              </ol>
            </section>

            <section className="mb-4 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <h3 className="mb-2 font-semibold">Time and space complexity guide</h3>
              <p className="text-sm leading-6 text-slate-300">{complexityGuide[selectedProblem.category] || "Count the operations and extra memory used. The exact complexity depends on your final solution."}</p>
              <p className="mt-2 text-xs text-slate-500">This is a general guide for the category, not a verified complexity claim for every possible solution.</p>
            </section>

            <section className="mb-5 rounded-xl border border-indigo-900/70 bg-indigo-950/30 p-4">
              <h3 className="mb-2 font-semibold text-indigo-200">Practice check</h3>
              <p className="text-sm leading-6 text-slate-300">Before running the code, predict the result. Then change the sample input and explain why the output changes.</p>
              <button type="button" onClick={() => setShowStudyHint((visible) => !visible)} className="mt-3 rounded-lg border border-indigo-700 px-3 py-2 text-sm hover:bg-indigo-900/50">{showStudyHint ? "Hide study hint" : "Show study hint"}</button>
              {showStudyHint && <p className="mt-3 text-sm leading-6 text-slate-300">Hint: Explain the purpose of each variable, identify the main operation, and check what happens at the beginning and end of the algorithm. If the code contains <code>pass</code>, it still needs a solution.</p>}
            </section>

            <div className="flex flex-wrap justify-end gap-3">
              <button type="button" onClick={() => { setSelectedProblem(null); setShowStudyHint(false); }} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-700">Back to problems</button>
            </div>
          </div>
        </div>
      )}

    </div>

  );
}

export default DSA;
