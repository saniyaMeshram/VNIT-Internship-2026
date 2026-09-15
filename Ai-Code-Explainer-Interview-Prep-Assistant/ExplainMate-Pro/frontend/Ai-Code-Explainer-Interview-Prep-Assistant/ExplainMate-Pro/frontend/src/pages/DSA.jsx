import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
];

// =====================================================
// DSA COMPONENT
// =====================================================

function DSA() {
  const navigate = useNavigate();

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
    navigate("/problem", {
      state: {
        problem,
      },
    });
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
                  className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-blue-500 transition"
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
                        onClick={() =>
                          openProblem(
                            problem
                          )
                        }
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

    </div>
  );
}

export default DSA;