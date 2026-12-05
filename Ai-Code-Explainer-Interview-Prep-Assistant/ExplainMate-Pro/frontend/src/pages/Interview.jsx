import { useState } from "react";

const questionBank = {
  Python: [
    {
      question: "What is Python?",
      answer:
        "Python is a high-level, interpreted programming language used in web development, automation, data science, and AI.",
      difficulty: "Easy",
    },
    {
      question: "What is the difference between a list and a tuple?",
      answer:
        "A list is mutable, meaning its elements can be changed. A tuple is immutable, meaning its elements cannot be changed after creation.",
      difficulty: "Easy",
    },
    {
      question: "What is a dictionary?",
      answer:
        "A dictionary stores data as key-value pairs. Example: student = {'name': 'Alex', 'age': 20}.",
      difficulty: "Easy",
    },
    {
      question: "What is a decorator?",
      answer:
        "A decorator modifies or extends a function's behavior without changing its original code.",
      difficulty: "Medium",
    },
    {
      question: "What is a generator?",
      answer:
        "A generator produces values one at a time using yield, which can help reduce memory usage.",
      difficulty: "Medium",
    },
  ],

  Java: [
    {
      question: "What is Java?",
      answer:
        "Java is a high-level, object-oriented programming language that commonly runs on the Java Virtual Machine.",
      difficulty: "Easy",
    },
    {
      question: "What is the JVM?",
      answer:
        "The Java Virtual Machine executes Java bytecode and allows Java applications to run on compatible platforms.",
      difficulty: "Easy",
    },
    {
      question: "What is inheritance?",
      answer:
        "Inheritance allows one class to acquire accessible properties and methods from another class.",
      difficulty: "Easy",
    },
    {
      question: "What is method overloading?",
      answer:
        "Method overloading allows multiple methods to share a name but have different parameter lists.",
      difficulty: "Medium",
    },
    {
      question: "What is the difference between an interface and an abstract class?",
      answer:
        "An interface defines a contract. An abstract class can also hold instance state and provide shared method implementations.",
      difficulty: "Medium",
    },
  ],

  C: [
    {
      question: "What is the C programming language?",
      answer:
        "C is a procedural programming language widely used in operating systems, embedded systems, and performance-sensitive applications.",
      difficulty: "Easy",
    },
    {
      question: "What is a pointer?",
      answer:
        "A pointer is a variable that stores the memory address of an object or function.",
      difficulty: "Easy",
    },
    {
      question: "What is the difference between malloc and calloc?",
      answer:
        "Both allocate memory dynamically. malloc leaves the allocated bytes uninitialized, while calloc initializes them to zero.",
      difficulty: "Medium",
    },
    {
      question: "What is a structure in C?",
      answer:
        "A structure groups related variables, potentially of different data types, into one user-defined type.",
      difficulty: "Easy",
    },
    {
      question: "What is recursion?",
      answer:
        "Recursion occurs when a function calls itself. A base case is needed to stop the recursive calls.",
      difficulty: "Medium",
    },
  ],

  "C++": [
    {
      question: "What is C++?",
      answer:
        "C++ is a general-purpose programming language that supports procedural, object-oriented, and generic programming.",
      difficulty: "Easy",
    },
    {
      question: "What is polymorphism?",
      answer:
        "Polymorphism allows a common interface to represent different behaviors, such as through method overriding or overloading.",
      difficulty: "Easy",
    },
    {
      question: "What is a constructor?",
      answer:
        "A constructor initializes an object when it is created.",
      difficulty: "Easy",
    },
    {
      question: "What is the STL?",
      answer:
        "The Standard Template Library provides reusable containers, algorithms, iterators, and other generic programming tools.",
      difficulty: "Medium",
    },
    {
      question: "What is the difference between a pointer and a reference?",
      answer:
        "A pointer stores an address and can generally be reassigned or be null. A reference acts as an alias for an existing object.",
      difficulty: "Medium",
    },
  ],

  JavaScript: [
    {
      question: "What is JavaScript?",
      answer:
        "JavaScript is a programming language used to create interactive websites and applications. It can also run on servers using Node.js.",
      difficulty: "Easy",
    },
    {
      question: "What is the difference between let, const, and var?",
      answer:
        "let and const are block-scoped. let allows reassignment, while const prevents reassignment. var is function-scoped.",
      difficulty: "Easy",
    },
    {
      question: "What is a closure?",
      answer:
        "A closure is a function that retains access to variables from its surrounding lexical scope.",
      difficulty: "Medium",
    },
    {
      question: "What is a Promise?",
      answer:
        "A Promise represents the eventual success or failure of an asynchronous operation.",
      difficulty: "Medium",
    },
    {
      question: "What is async/await?",
      answer:
        "async/await provides syntax for working with Promises in a more readable way.",
      difficulty: "Medium",
    },
  ],

  TypeScript: [
    {
      question: "What is TypeScript?",
      answer:
        "TypeScript extends JavaScript with static type checking and compiles to JavaScript.",
      difficulty: "Easy",
    },
    {
      question: "What is an interface?",
      answer:
        "An interface describes the expected structure of an object, including its properties and their types.",
      difficulty: "Easy",
    },
    {
      question: "What are generics?",
      answer:
        "Generics allow functions, classes, and types to work with different data types while preserving type information.",
      difficulty: "Medium",
    },
  ],

  HTML: [
    {
      question: "What is HTML?",
      answer:
        "HTML stands for HyperText Markup Language. It defines the structure and content of web pages.",
      difficulty: "Easy",
    },
    {
      question: "What are semantic HTML elements?",
      answer:
        "Semantic elements describe the meaning of their content. Examples include header, nav, main, article, and footer.",
      difficulty: "Easy",
    },
    {
      question: "What is the difference between id and class?",
      answer:
        "An id identifies a particular element and should be unique on a page. A class can be shared by multiple elements.",
      difficulty: "Easy",
    },
  ],

  CSS: [
    {
      question: "What is CSS?",
      answer:
        "CSS stands for Cascading Style Sheets. It controls the appearance and layout of web pages.",
      difficulty: "Easy",
    },
    {
      question: "What is the CSS box model?",
      answer:
        "The box model consists of content, padding, border, and margin.",
      difficulty: "Easy",
    },
    {
      question: "What is Flexbox?",
      answer:
        "Flexbox is a CSS layout system for arranging elements in a row or column and controlling their alignment.",
      difficulty: "Medium",
    },
  ],

  SQL: [
    {
      question: "What is SQL?",
      answer:
        "SQL stands for Structured Query Language. It is used to query and manage relational databases.",
      difficulty: "Easy",
    },
    {
      question: "What is a primary key?",
      answer:
        "A primary key uniquely identifies each row in a database table and cannot contain duplicate or NULL values.",
      difficulty: "Easy",
    },
    {
      question: "What is the difference between WHERE and HAVING?",
      answer:
        "WHERE filters rows before grouping. HAVING filters groups after GROUP BY.",
      difficulty: "Medium",
    },
    {
      question: "What is a JOIN?",
      answer:
        "A JOIN combines rows from multiple tables using a related column or join condition.",
      difficulty: "Easy",
    },
    {
      question: "What are ACID properties?",
      answer:
        "ACID stands for Atomicity, Consistency, Isolation, and Durability. These properties help make database transactions reliable.",
      difficulty: "Medium",
    },
  ],

  PHP: [
    {
      question: "What is PHP?",
      answer:
        "PHP is a server-side scripting language commonly used for web development.",
      difficulty: "Easy",
    },
    {
      question: "What is a PHP session?",
      answer:
        "A session maintains user-related state across multiple HTTP requests, typically using a session identifier.",
      difficulty: "Medium",
    },
  ],

  Ruby: [
    {
      question: "What is Ruby?",
      answer:
        "Ruby is a dynamic, object-oriented programming language known for its readable syntax.",
      difficulty: "Easy",
    },
    {
      question: "What is a block in Ruby?",
      answer:
        "A block is a section of code that can be passed to a method and executed by that method.",
      difficulty: "Medium",
    },
  ],

  Go: [
    {
      question: "What is Go?",
      answer:
        "Go is a statically typed programming language designed for simplicity, efficient compilation, and concurrency.",
      difficulty: "Easy",
    },
    {
      question: "What is a goroutine?",
      answer:
        "A goroutine is a lightweight concurrent function managed by the Go runtime.",
      difficulty: "Medium",
    },
  ],

  Rust: [
    {
      question: "What is Rust?",
      answer:
        "Rust is a systems programming language designed for performance and memory safety.",
      difficulty: "Easy",
    },
    {
      question: "What is ownership in Rust?",
      answer:
        "Ownership is a set of rules that determines how Rust manages memory and helps prevent memory-safety errors.",
      difficulty: "Medium",
    },
  ],

  Kotlin: [
    {
      question: "What is Kotlin?",
      answer:
        "Kotlin is a statically typed programming language widely used for Android development and interoperable with Java.",
      difficulty: "Easy",
    },
    {
      question: "What is a nullable type?",
      answer:
        "A nullable type permits a value to be null. Kotlin uses a question mark, as in String?, to declare one.",
      difficulty: "Medium",
    },
  ],

  Swift: [
    {
      question: "What is Swift?",
      answer:
        "Swift is a programming language developed by Apple for applications across its platforms.",
      difficulty: "Easy",
    },
    {
      question: "What is an optional in Swift?",
      answer:
        "An optional represents a value that may be present or absent. Swift provides safe ways to handle optional values.",
      difficulty: "Medium",
    },
  ],

  R: [
    {
      question: "What is R used for?",
      answer:
        "R is a programming language commonly used for statistical computing, data analysis, and visualization.",
      difficulty: "Easy",
    },
    {
      question: "What is a data frame?",
      answer:
        "A data frame is a two-dimensional data structure whose columns can contain different data types.",
      difficulty: "Easy",
    },
  ],

  React: [
    {
      question: "What is React?",
      answer:
        "React is a JavaScript library for building user interfaces using reusable components.",
      difficulty: "Easy",
    },
    {
      question: "What is a React hook?",
      answer:
        "A hook is a React function that lets function components use features such as state and effects.",
      difficulty: "Medium",
    },
    {
      question: "What is useState?",
      answer:
        "useState is a React hook that lets a component store and update state.",
      difficulty: "Easy",
    },
  ],

  "Node.js": [
    {
      question: "What is Node.js?",
      answer:
        "Node.js is a JavaScript runtime that allows JavaScript to execute outside a web browser.",
      difficulty: "Easy",
    },
    {
      question: "What is the event loop?",
      answer:
        "The event loop coordinates callbacks and asynchronous operations so Node.js can handle I/O efficiently.",
      difficulty: "Medium",
    },
  ],

  "Machine Learning": [
    {
      question: "What is Machine Learning?",
      answer:
        "Machine Learning enables computers to learn patterns from data to make predictions or decisions.",
      difficulty: "Easy",
    },
    {
      question: "What is overfitting?",
      answer:
        "Overfitting occurs when a model fits training data too closely and performs poorly on unseen data.",
      difficulty: "Easy",
    },
    {
      question: "What is the difference between supervised and unsupervised learning?",
      answer:
        "Supervised learning uses labeled examples. Unsupervised learning finds patterns in data without supplied target labels.",
      difficulty: "Medium",
    },
    {
      question: "What is a confusion matrix?",
      answer:
        "A confusion matrix compares actual and predicted classes to summarize classification results.",
      difficulty: "Medium",
    },
  ],

  "Deep Learning": [
    {
      question: "What is Deep Learning?",
      answer:
        "Deep Learning is a branch of machine learning that uses neural networks with multiple layers.",
      difficulty: "Easy",
    },
    {
      question: "What is an activation function?",
      answer:
        "An activation function transforms a neuron's input and helps a neural network learn nonlinear relationships.",
      difficulty: "Medium",
    },
  ],

  "Data Science": [
    {
      question: "What is Data Science?",
      answer:
        "Data Science combines programming, statistics, and domain knowledge to extract useful insights from data.",
      difficulty: "Easy",
    },
    {
      question: "What is data preprocessing?",
      answer:
        "Data preprocessing prepares raw data by handling issues such as missing values, duplicates, and inconsistent formats.",
      difficulty: "Easy",
    },
  ],

  "Data Analytics": [
    {
      question: "What is data analytics?",
      answer:
        "Data analytics involves examining data to identify patterns, answer questions, and support decisions.",
      difficulty: "Easy",
    },
    {
      question: "What is a KPI?",
      answer:
        "A Key Performance Indicator is a measurable value used to evaluate progress toward an objective.",
      difficulty: "Easy",
    },
  ],

  "Data Structures": [
    {
      question: "What is a data structure?",
      answer:
        "A data structure organizes data so it can be accessed and modified efficiently.",
      difficulty: "Easy",
    },
    {
      question: "What is a stack?",
      answer:
        "A stack follows Last In, First Out (LIFO). The last element added is the first removed.",
      difficulty: "Easy",
    },
    {
      question: "What is a queue?",
      answer:
        "A queue follows First In, First Out (FIFO). The first element added is the first removed.",
      difficulty: "Easy",
    },
    {
      question: "What is a linked list?",
      answer:
        "A linked list consists of nodes that store data and links to other nodes.",
      difficulty: "Medium",
    },
  ],

  Algorithms: [
    {
      question: "What is time complexity?",
      answer:
        "Time complexity describes how an algorithm's running time grows with input size, often using Big O notation.",
      difficulty: "Easy",
    },
    {
      question: "What is binary search?",
      answer:
        "Binary search repeatedly halves a sorted search range. Its time complexity is O(log n).",
      difficulty: "Easy",
    },
    {
      question: "What is the difference between BFS and DFS?",
      answer:
        "BFS explores level by level, commonly using a queue. DFS explores deeper paths first, commonly using a stack or recursion.",
      difficulty: "Medium",
    },
  ],

  DBMS: [
    {
      question: "What is a DBMS?",
      answer:
        "A Database Management System is software used to create, store, retrieve, and manage data.",
      difficulty: "Easy",
    },
    {
      question: "What is normalization?",
      answer:
        "Normalization organizes relational tables to reduce redundancy and prevent data anomalies.",
      difficulty: "Medium",
    },
  ],

  "Operating Systems": [
    {
      question: "What is an operating system?",
      answer:
        "An operating system manages hardware, memory, processes, files, and other computer resources.",
      difficulty: "Easy",
    },
    {
      question: "What is the difference between a process and a thread?",
      answer:
        "A process is an executing program with its own resources. Threads are execution paths within a process that generally share its memory.",
      difficulty: "Medium",
    },
  ],

  "Computer Networks": [
    {
      question: "What is an IP address?",
      answer:
        "An IP address identifies a network interface for communication using the Internet Protocol.",
      difficulty: "Easy",
    },
    {
      question: "What is the difference between TCP and UDP?",
      answer:
        "TCP provides a reliable, ordered byte stream. UDP sends datagrams without guaranteeing delivery or ordering.",
      difficulty: "Medium",
    },
  ],

  Git: [
    {
      question: "What is Git?",
      answer:
        "Git is a distributed version control system used to track changes and collaborate on code.",
      difficulty: "Easy",
    },
    {
      question: "What is the difference between git pull and git push?",
      answer:
        "git pull fetches and integrates remote changes. git push sends local commits to a remote repository.",
      difficulty: "Easy",
    },
  ],

  Linux: [
    {
      question: "What is Linux?",
      answer:
        "Linux is an open-source operating system kernel used in many operating system distributions and devices.",
      difficulty: "Easy",
    },
    {
      question: "What does chmod do?",
      answer:
        "chmod changes file or directory permissions on Unix-like systems.",
      difficulty: "Easy",
    },
  ],

  Docker: [
    {
      question: "What is Docker?",
      answer:
        "Docker is a platform for building and running applications in containers.",
      difficulty: "Easy",
    },
    {
      question: "What is the difference between an image and a container?",
      answer:
        "An image is a packaged template. A container is an instance created from an image.",
      difficulty: "Easy",
    },
  ],

  "Cloud Computing": [
    {
      question: "What is cloud computing?",
      answer:
        "Cloud computing provides computing resources such as storage, servers, and databases over a network.",
      difficulty: "Easy",
    },
    {
      question: "What are IaaS, PaaS, and SaaS?",
      answer:
        "IaaS provides infrastructure, PaaS provides a managed application platform, and SaaS provides ready-to-use software.",
      difficulty: "Medium",
    },
  ],

  FastAPI: [
    {
      question: "What is FastAPI?",
      answer:
        "FastAPI is a Python web framework used to build APIs. It supports type hints, request validation, and automatic API documentation.",
      difficulty: "Easy",
    },
    {
      question: "What is an API endpoint?",
      answer:
        "An API endpoint is a specific URL and HTTP method through which a client interacts with a service.",
      difficulty: "Easy",
    },
  ],

  "Web Development": [
    {
      question: "What is frontend development?",
      answer:
        "Frontend development builds the user-facing parts of applications, including their layout, interactions, and presentation.",
      difficulty: "Easy",
    },
    {
      question: "What is backend development?",
      answer:
        "Backend development handles server-side logic, data storage, authentication, and API operations.",
      difficulty: "Easy",
    },
    {
      question: "What is REST?",
      answer:
        "REST is an architectural style for designing networked APIs around resources and standard HTTP methods.",
      difficulty: "Medium",
    },
  ],

  "Object-Oriented Programming": [
    {
      question: "What is object-oriented programming?",
      answer:
        "Object-oriented programming organizes software around objects and classes.",
      difficulty: "Easy",
    },
    {
      question: "What is encapsulation?",
      answer:
        "Encapsulation combines data and related behavior while controlling access to an object's internal state.",
      difficulty: "Easy",
    },
    {
      question: "What is abstraction?",
      answer:
        "Abstraction exposes essential features while hiding unnecessary implementation details.",
      difficulty: "Easy",
    },
  ],

  "HR Interview": [
    {
      question: "Tell me about yourself.",
      answer:
        "Introduce your education, relevant skills, projects, strengths, and career goals. Keep your response organized and relevant to the role.",
      difficulty: "Easy",
    },
    {
      question: "What are your strengths?",
      answer:
        "Choose strengths relevant to the job and support them with a genuine example from a project, course, or experience.",
      difficulty: "Easy",
    },
    {
      question: "Why should we hire you?",
      answer:
        "Explain how your skills, willingness to learn, project experience, and teamwork can contribute to the organization.",
      difficulty: "Medium",
    },
    {
      question: "Describe a challenge you faced in a project.",
      answer:
        "Explain the situation, your responsibility, the actions you took, and the result. Describe what you learned.",
      difficulty: "Medium",
    },
    {
      question: "Where do you see yourself in five years?",
      answer:
        "Discuss your professional development goals and how you hope to grow your skills and contribute to your team.",
      difficulty: "Easy",
    },
  ],
};

function Interview() {
  const [topic, setTopic] = useState("Python");
  const [difficulty, setDifficulty] = useState("All");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [completed, setCompleted] = useState([]);
  const [notes, setNotes] = useState("");
  const [sessionFinished, setSessionFinished] = useState(false);

  const questions = questionBank[topic].filter(
    (question) =>
      difficulty === "All" || question.difficulty === difficulty
  );

  const currentQuestion = questions[questionIndex];

  const progress =
    questions.length > 0
      ? (completed.length / questions.length) * 100
      : 0;

  function changeTopic(value) {
    setTopic(value);
    resetSession();
  }

  function changeDifficulty(value) {
    setDifficulty(value);
    resetSession();
  }

  function resetSession() {
    setQuestionIndex(0);
    setShowAnswer(false);
    setCompleted([]);
    setNotes("");
    setSessionFinished(false);
  }

  function markCompleted() {
    setCompleted((previous) =>
      previous.includes(questionIndex)
        ? previous
        : [...previous, questionIndex]
    );

    setShowAnswer(false);
    setNotes("");

    if (questionIndex === questions.length - 1) {
      setSessionFinished(true);
    } else {
      setQuestionIndex((previous) => previous + 1);
    }
  }

  function goToPrevious() {
    if (questionIndex > 0) {
      setQuestionIndex((previous) => previous - 1);
      setShowAnswer(false);
      setNotes("");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-violet-400">
            ExplainMate Pro
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            🎤 Interview Practice
          </h1>

          <p className="mt-3 text-slate-400">
            Prepare for technical and HR interviews with practice questions
            and suggested answers.
          </p>
        </header>

        <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="interview-topic"
                className="mb-2 block font-semibold"
              >
                Programming Language / Topic
              </label>

              <select
                id="interview-topic"
                value={topic}
                onChange={(event) => changeTopic(event.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-violet-500"
              >
                {Object.keys(questionBank).map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="interview-difficulty"
                className="mb-2 block font-semibold"
              >
                Difficulty Level
              </label>

              <select
                id="interview-difficulty"
                value={difficulty}
                onChange={(event) =>
                  changeDifficulty(event.target.value)
                }
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-violet-500"
              >
                <option value="All">All Levels</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap justify-between gap-2 text-sm text-slate-400">
            <span>
              Completed: {completed.length} / {questions.length}
            </span>

            <span>
              {questions.length > 0
                ? `Question ${questionIndex + 1} of ${questions.length}`
                : "No questions available"}
            </span>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-violet-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>

        {sessionFinished ? (
          <section className="rounded-2xl border border-emerald-800 bg-slate-900 p-8 text-center">
            <div className="text-5xl">🎉</div>

            <h2 className="mt-4 text-2xl font-bold">
              Practice Session Completed!
            </h2>

            <p className="mt-3 text-slate-300">
              You completed {completed.length} out of {questions.length}{" "}
              questions for {topic}.
            </p>

            <button
              onClick={resetSession}
              className="mt-6 rounded-xl bg-violet-600 px-6 py-3 font-semibold hover:bg-violet-500"
            >
              Practice Again
            </button>
          </section>
        ) : !currentQuestion ? (
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
            <h2 className="text-xl font-bold">
              No questions available
            </h2>

            <p className="mt-3 text-slate-400">
              Select another topic or difficulty level.
            </p>
          </section>
        ) : (
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-lg bg-violet-500/15 px-3 py-2 text-sm font-semibold text-violet-300">
                Question {questionIndex + 1}
              </span>

              <span className="rounded-lg bg-slate-800 px-3 py-2 text-sm text-slate-300">
                {currentQuestion.difficulty}
              </span>

              <span className="text-sm text-slate-400">{topic}</span>
            </div>

            <h2 className="text-xl font-semibold leading-relaxed sm:text-2xl">
              {currentQuestion.question}
            </h2>

            <p className="mt-3 text-sm text-slate-400">
              Try answering aloud before revealing the suggested answer.
            </p>

            {showAnswer && (
              <div className="mt-6 rounded-xl border border-emerald-800 bg-emerald-950/30 p-5">
                <h3 className="font-semibold text-emerald-300">
                  Suggested Answer
                </h3>

                <p className="mt-3 leading-7 text-slate-200">
                  {currentQuestion.answer}
                </p>
              </div>
            )}

            <div className="mt-6">
              <label
                htmlFor="answer-notes"
                className="mb-2 block font-semibold"
              >
                Your Answer / Notes
              </label>

              <textarea
                id="answer-notes"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Write your answer or notes here..."
                rows={4}
                className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 text-white outline-none placeholder:text-slate-500 focus:border-violet-500"
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() =>
                  setShowAnswer((previous) => !previous)
                }
                className="rounded-xl border border-violet-500 px-5 py-3 font-semibold text-violet-300 hover:bg-violet-500/10"
              >
                {showAnswer ? "Hide Answer" : "Show Answer"}
              </button>

              <button
                onClick={goToPrevious}
                disabled={questionIndex === 0}
                className="rounded-xl border border-slate-700 px-5 py-3 font-semibold hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                onClick={markCompleted}
                className="rounded-xl bg-violet-600 px-5 py-3 font-semibold hover:bg-violet-500"
              >
                {questionIndex === questions.length - 1
                  ? "Finish Practice"
                  : "Mark Complete & Next"}
              </button>
            </div>
          </section>
        )}

        <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h3 className="font-semibold">💡 Interview Tip</h3>

          <p className="mt-2 leading-7 text-slate-400">
            Explain concepts in simple language, provide a practical example,
            and describe where the concept is used. For coding questions,
            explain your logic before writing code.
          </p>
        </section>
      </div>
    </main>
  );
}

export default Interview;