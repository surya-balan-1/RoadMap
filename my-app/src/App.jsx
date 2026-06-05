import { useState, useEffect, useMemo, useCallback } from "react";

// ─── ROADMAP DATA ────────────────────────────────────────────────────────────
const ROADMAP = [
  {
    id: "prog-fundamentals",
    title: "Programming Fundamentals",
    icon: "⚙️",
    color: "#6366f1",
    topics: [
      {
        id: "pf-basics",
        title: "Core Concepts",
        items: [
          { id: "pf-1", title: "Variables & Data Types", level: "Beginner", whyLearn: "Foundation of all programming — every program stores and manipulates data.", whatToLearn: "Primitive types (int, float, bool, char, string), reference types, type conversion, mutability vs immutability.", whereToLearn: "CS50, freeCodeCamp, Python/Java official docs", handsOnTasks: "Build a unit converter; write a temperature conversion program; create a simple calculator.", achievements: "Can declare, assign, and convert between all primitive types confidently.", interviewQuestions: "What is the difference between stack and heap memory? Explain pass-by-value vs pass-by-reference.", prerequisites: "None" },
          { id: "pf-2", title: "Control Flow (if/else, switch)", level: "Beginner", whyLearn: "Programs need to make decisions — control flow is how logic branches.", whatToLearn: "if/else chains, switch-case, ternary operator, short-circuit evaluation, guard clauses.", whereToLearn: "Any introductory programming course", handsOnTasks: "Build a grade calculator; implement a simple menu-driven CLI app.", achievements: "Write clean conditional logic without deeply nested if-else chains.", interviewQuestions: "When do you use switch vs if-else? What is a guard clause?", prerequisites: "Variables & Data Types" },
          { id: "pf-3", title: "Loops (for, while, do-while)", level: "Beginner", whyLearn: "Repetition is the core of automation — loops make computers do work at scale.", whatToLearn: "for, while, do-while, for-each, break, continue, loop invariants, infinite loop prevention.", whereToLearn: "Introduction to CS courses, LeetCode easy problems", handsOnTasks: "Print multiplication tables; find prime numbers up to N; reverse a string using loops.", achievements: "Choose the right loop construct for any scenario.", interviewQuestions: "Difference between for and while? When do you use do-while?", prerequisites: "Control Flow" },
          { id: "pf-4", title: "Functions & Scope", level: "Beginner", whyLearn: "Functions enable code reuse, abstraction, and modularity — the backbone of clean code.", whatToLearn: "Function declaration vs expression, parameters vs arguments, return values, lexical scope, closures, pure functions, side effects.", whereToLearn: "SICP, Clean Code book, any beginner course", handsOnTasks: "Implement a function library (math utils); refactor spaghetti code into functions.", achievements: "Write single-responsibility pure functions and understand closure behavior.", interviewQuestions: "What is a closure? What is scope chain? Explain hoisting.", prerequisites: "Loops" },
          { id: "pf-5", title: "Recursion", level: "Intermediate", whyLearn: "Many algorithms are naturally recursive — trees, graphs, divide-and-conquer all depend on it.", whatToLearn: "Base case, recursive case, call stack, tail recursion, memoization vs recursion, when not to recurse.", whereToLearn: "SICP Chapter 1, LeetCode tree problems, Stanford CS161", handsOnTasks: "Implement factorial, Fibonacci, binary search, tree traversal recursively.", achievements: "Convert recursive solutions to iterative and understand stack overflow risks.", interviewQuestions: "Explain recursion with an example. How do you avoid stack overflow?", prerequisites: "Functions & Scope" },
          { id: "pf-6", title: "Error Handling & Exceptions", level: "Intermediate", whyLearn: "Production code must handle failures gracefully — unhandled errors crash applications.", whatToLearn: "try-catch-finally, custom exceptions, error propagation, fail-fast principle, checked vs unchecked exceptions.", whereToLearn: "Language-specific documentation, Effective Java", handsOnTasks: "Build a file parser that handles all edge cases; wrap external API calls with retry logic.", achievements: "Design exception hierarchies and implement proper error propagation.", interviewQuestions: "When to use checked vs unchecked exceptions? What is the fail-fast principle?", prerequisites: "Functions & Scope" },
          { id: "pf-7", title: "I/O Operations", level: "Beginner", whyLearn: "Every real program reads input and writes output — files, console, network.", whatToLearn: "Standard I/O, file reading/writing, buffered I/O, streams, serialization basics.", whereToLearn: "Language official docs, Java I/O tutorial", handsOnTasks: "Build a CSV parser; implement a file-based todo list app.", achievements: "Read and write files, handle I/O exceptions, use buffered streams efficiently.", interviewQuestions: "What is buffered I/O? Why use streams instead of reading entire files?", prerequisites: "Error Handling" },
          { id: "pf-8", title: "Memory Management Basics", level: "Intermediate", whyLearn: "Understanding memory prevents leaks, enables optimization, and helps debug hard problems.", whatToLearn: "Stack vs heap, garbage collection, reference counting, memory leaks, object lifecycle.", whereToLearn: "Computer Systems: A Programmer's Perspective, JVM internals docs", handsOnTasks: "Profile a Java app for memory leaks; implement an object pool.", achievements: "Identify and fix memory leaks; understand GC pressure.", interviewQuestions: "How does garbage collection work? What causes memory leaks in Java?", prerequisites: "Variables & Data Types" },
        ]
      },
      {
        id: "pf-advanced",
        title: "Advanced Fundamentals",
        items: [
          { id: "pf-9", title: "Bitwise Operations", level: "Advanced", whyLearn: "Systems programming, cryptography, and performance-critical code use bitwise ops heavily.", whatToLearn: "AND, OR, XOR, NOT, left/right shift, bit masks, flags, two's complement.", whereToLearn: "Computer Systems: A Programmer's Perspective, Hacker's Delight book", handsOnTasks: "Implement an integer set using bitmask; write RGB color manipulation using bitwise ops.", achievements: "Use bitmasks for efficient flag storage and bit manipulation tricks.", interviewQuestions: "How do you check if a number is a power of 2? Swap two integers without temp variable.", prerequisites: "Variables & Data Types" },
          { id: "pf-10", title: "Regular Expressions", level: "Intermediate", whyLearn: "Text parsing, validation, and search are universal needs — regex is the universal tool.", whatToLearn: "Character classes, quantifiers, groups, lookahead/lookbehind, greedy vs lazy matching, common patterns.", whereToLearn: "regex101.com, regular-expressions.info", handsOnTasks: "Validate email addresses; extract data from logs; build a simple tokenizer.", achievements: "Write and debug regex patterns confidently without a reference.", interviewQuestions: "When is regex not the right tool? What is catastrophic backtracking?", prerequisites: "Strings" },
          { id: "pf-11", title: "Concurrency Fundamentals", level: "Advanced", whyLearn: "Modern applications are concurrent — understanding threads prevents race conditions and deadlocks.", whatToLearn: "Threads vs processes, race conditions, mutual exclusion, deadlock, livelock, thread pools, async basics.", whereToLearn: "Java Concurrency in Practice, OSTEP", handsOnTasks: "Implement a producer-consumer queue; reproduce and fix a race condition.", achievements: "Identify concurrency bugs and apply correct synchronization primitives.", interviewQuestions: "What is a race condition? Explain deadlock with an example.", prerequisites: "Memory Management" },
        ]
      },
      {
        id: "pf-projects",
        title: "Projects",
        items: [
          { id: "pf-proj-1", title: "Beginner: CLI Calculator App", level: "Beginner", whyLearn: "Applies variables, control flow, functions, and I/O in one cohesive project.", whatToLearn: "Program structure, input validation, error handling, test cases.", whereToLearn: "Build it yourself", handsOnTasks: "Implement +, -, *, /, modulo, exponentiation with full error handling and a REPL loop.", achievements: "Complete, tested CLI application with clean code.", interviewQuestions: "Walk me through how you structured this app and why.", prerequisites: "All pf basics" },
          { id: "pf-proj-2", title: "Intermediate: File-Based Task Manager", level: "Intermediate", whyLearn: "Combines I/O, data structures, persistence, and error handling.", whatToLearn: "File serialization, CRUD operations, input validation, graceful degradation.", whereToLearn: "Build it yourself", handsOnTasks: "CLI app: add/remove/complete tasks, persist to JSON file, filter and sort.", achievements: "Working persistent CLI app with full test coverage.", interviewQuestions: "How would you make this concurrent-safe?", prerequisites: "I/O, Error Handling, Functions" },
          { id: "pf-proj-3", title: "Production: Concurrent Log Processor", level: "Expert", whyLearn: "Real-world log processing requires concurrency, performance, and robustness.", whatToLearn: "Thread pools, concurrent queues, file streaming, regex parsing, metrics.", whereToLearn: "Build it yourself, reference Apache log4j internals", handsOnTasks: "Process millions of log lines concurrently, extract metrics, write to output files with configurable thread count.", achievements: "Production-grade tool handling 1M+ lines/sec with proper error handling.", interviewQuestions: "How did you handle backpressure? What are the bottlenecks?", prerequisites: "All fundamentals" },
        ]
      }
    ]
  },
  {
    id: "java-core",
    title: "Java Core",
    icon: "☕",
    color: "#f59e0b",
    topics: [
      {
        id: "jc-basics",
        title: "Java Language Essentials",
        items: [
          { id: "jc-1", title: "JVM Architecture", level: "Intermediate", whyLearn: "Understanding the JVM lets you optimize performance, diagnose issues, and write better Java.", whatToLearn: "Class loader subsystem, runtime data areas (heap, stack, metaspace), execution engine, JIT compilation, bytecode.", whereToLearn: "JVM Spec, 'Inside the Java Virtual Machine' book, Alexey Shipilev talks", handsOnTasks: "Profile a Java app with VisualVM; trigger and analyze GC logs; decompile .class files with javap.", achievements: "Explain bytecode execution, GC behavior, and JIT optimization to a junior engineer.", interviewQuestions: "What happens when you run a Java program? Explain JIT compilation. What are different heap regions?", prerequisites: "Java basics" },
          { id: "jc-2", title: "Generics & Type System", level: "Intermediate", whyLearn: "Generics provide type safety and reuse without casting — essential for writing library-quality code.", whatToLearn: "Generic classes/methods, bounded wildcards (? extends, ? super), type erasure, raw types, PECS principle.", whereToLearn: "Effective Java Chapter 5, Java Generics and Collections book", handsOnTasks: "Build a generic Stack; implement a type-safe event bus; write a generic pair class.", achievements: "Write generic APIs and understand when to use wildcards vs type parameters.", interviewQuestions: "What is type erasure? Explain PECS. Why can't you create a generic array?", prerequisites: "JVM Architecture" },
          { id: "jc-3", title: "Collections Framework Deep Dive", level: "Intermediate", whyLearn: "Java collections are used in every application — deep knowledge enables better data structure choices.", whatToLearn: "ArrayList vs LinkedList, HashMap internals (buckets, load factor, rehashing), TreeMap, LinkedHashMap, HashSet, PriorityQueue, Deque, ConcurrentHashMap.", whereToLearn: "Java source code, Effective Java, OpenJDK wiki", handsOnTasks: "Implement a custom HashMap from scratch; benchmark ArrayList vs LinkedList for insertions.", achievements: "Choose the right collection for every scenario and explain the tradeoffs.", interviewQuestions: "How does HashMap handle collisions? What is the default load factor? HashMap vs ConcurrentHashMap?", prerequisites: "Generics" },
          { id: "jc-4", title: "Java Streams & Functional Programming", level: "Intermediate", whyLearn: "Stream API enables declarative, composable data processing — modern Java is written this way.", whatToLearn: "Stream pipeline (source, intermediate, terminal), map/filter/reduce, flatMap, collectors, Optional, method references, lambda expressions.", whereToLearn: "Java 8 in Action, modern Java tutorials on Baeldung", handsOnTasks: "Rewrite a complex for-loop with streams; implement a word count using groupingBy; process a CSV with streams.", achievements: "Write readable stream pipelines and understand lazy evaluation.", interviewQuestions: "What is the difference between map and flatMap? How are streams lazy? When not to use streams?", prerequisites: "Collections Framework" },
          { id: "jc-5", title: "Concurrency & Multithreading", level: "Advanced", whyLearn: "Java concurrency is tested in every senior interview and is critical for backend performance.", whatToLearn: "Thread lifecycle, synchronized, volatile, ReentrantLock, semaphores, CountDownLatch, CyclicBarrier, ExecutorService, Fork/Join, CompletableFuture, happens-before.", whereToLearn: "Java Concurrency in Practice (JCIP), Doug Lea's writings", handsOnTasks: "Implement a thread pool from scratch; build a concurrent cache with ConcurrentHashMap; fix race conditions in provided code.", achievements: "Write correct concurrent code and identify concurrency bugs in code review.", interviewQuestions: "What is the Java Memory Model? Explain volatile. What is the difference between synchronized and ReentrantLock?", prerequisites: "JVM Architecture" },
          { id: "jc-6", title: "Garbage Collection Deep Dive", level: "Advanced", whyLearn: "GC tuning is the most impactful lever for Java application performance at scale.", whatToLearn: "GC algorithms (Serial, Parallel, CMS, G1, ZGC, Shenandoah), GC roots, generational hypothesis, Minor/Major/Full GC, GC tuning flags, GC logs analysis.", whereToLearn: "Oracle GC Tuning Guide, GC handbook, Plumbr blog", handsOnTasks: "Analyze GC logs from a production-like workload; tune G1GC for low latency; simulate and diagnose GC pressure.", achievements: "Select and tune GC algorithm for a given workload's requirements.", interviewQuestions: "Explain generational GC. What is GC pause? Difference between G1GC and ZGC?", prerequisites: "JVM Architecture" },
          { id: "jc-7", title: "Java Memory Model (JMM)", level: "Advanced", whyLearn: "JMM defines visibility and ordering guarantees — misunderstanding it causes subtle, hard-to-reproduce bugs.", whatToLearn: "Happens-before relationships, memory visibility, instruction reordering, volatile semantics, final field semantics, safe publication.", whereToLearn: "JCIP Chapter 16, JLS Chapter 17, Shipilev's JMM posts", handsOnTasks: "Write a program that demonstrates visibility bugs; fix it using volatile and synchronized.", achievements: "Reason about memory visibility in concurrent programs using happens-before.", interviewQuestions: "What guarantees does volatile provide? What is safe publication?", prerequisites: "Concurrency" },
          { id: "jc-8", title: "Reflection & Annotations", level: "Advanced", whyLearn: "Frameworks like Spring use reflection heavily — understanding it helps you write and debug framework code.", whatToLearn: "Class object, getDeclaredMethods/Fields, invoke, setAccessible, annotation processing, retention policies, custom annotations.", whereToLearn: "Java Reflection docs, Spring Framework source code", handsOnTasks: "Build a simple dependency injection container using reflection; implement a custom annotation processor.", achievements: "Write a mini-framework using reflection and understand the performance implications.", interviewQuestions: "What are the performance costs of reflection? How does Spring use annotations?", prerequisites: "Generics" },
          { id: "jc-9", title: "Java I/O & NIO", level: "Intermediate", whyLearn: "Efficient I/O is critical for backend services — NIO enables non-blocking operations.", whatToLearn: "InputStream/OutputStream hierarchy, Reader/Writer, BufferedIO, Java NIO (Channels, Buffers, Selectors), Files API (Java 7+), Path API, memory-mapped files.", whereToLearn: "Java NIO book by Ron Hitchens, official Java docs", handsOnTasks: "Build a file copy utility comparing IO vs NIO performance; implement a simple NIO TCP server.", achievements: "Choose between IO and NIO appropriately and implement efficient file operations.", interviewQuestions: "What is the difference between Java IO and NIO? What is a channel? Explain non-blocking IO.", prerequisites: "JVM Architecture" },
          { id: "jc-10", title: "Java 8-21 Modern Features", level: "Intermediate", whyLearn: "Modern Java features dramatically improve code quality, performance, and developer productivity.", whatToLearn: "Records (Java 14+), Sealed classes, Pattern matching instanceof, Switch expressions, Text blocks, Virtual threads (Java 21), Structured concurrency.", whereToLearn: "JEP docs, Inside Java podcast, JDK release notes", handsOnTasks: "Refactor legacy code using records and sealed classes; build a concurrent server using virtual threads.", achievements: "Use modern Java idioms and explain the motivation behind each feature.", interviewQuestions: "What are virtual threads? How do records differ from Lombok @Value? What is structured concurrency?", prerequisites: "Java Streams" },
        ]
      },
      {
        id: "jc-projects",
        title: "Projects",
        items: [
          { id: "jc-proj-1", title: "Beginner: Collection Showcase App", level: "Beginner", whyLearn: "Solidifies collections, generics, and streams knowledge.", whatToLearn: "Generic data structures, stream operations, comparators.", whereToLearn: "Build it yourself", handsOnTasks: "Inventory management system: add/remove/search products using maps, sort by multiple fields using streams.", achievements: "Clean Java code using modern idioms.", interviewQuestions: "Why did you choose HashMap over TreeMap here?", prerequisites: "Collections, Streams" },
          { id: "jc-proj-2", title: "Intermediate: Concurrent Task Executor", level: "Intermediate", whyLearn: "Real-world concurrent programming using Java primitives.", whatToLearn: "ExecutorService, CompletableFuture, thread safety, cancellation.", whereToLearn: "Build it yourself", handsOnTasks: "Build a task executor supporting parallel execution, timeouts, cancellation, and results aggregation.", achievements: "Working concurrent application with proper resource management.", interviewQuestions: "How did you handle thread pool sizing? How does cancellation work?", prerequisites: "Concurrency, JMM" },
          { id: "jc-proj-3", title: "Production: JVM-Tuned Data Processing Pipeline", level: "Expert", whyLearn: "Combines GC tuning, concurrency, and NIO for production-grade performance.", whatToLearn: "Off-heap memory, GC tuning, NIO file processing, metrics instrumentation.", whereToLearn: "Build it yourself", handsOnTasks: "Process 10GB CSV file in parallel using NIO, tune GC for minimal pauses, instrument with Micrometer.", achievements: "Sub-second GC pauses on multi-GB workload with full observability.", interviewQuestions: "What GC algorithm did you choose and why? How did you profile and eliminate bottlenecks?", prerequisites: "All Java core" },
        ]
      }
    ]
  },
  {
    id: "oop",
    title: "OOP",
    icon: "🔷",
    color: "#8b5cf6",
    topics: [
      {
        id: "oop-pillars",
        title: "Four Pillars",
        items: [
          { id: "oop-1", title: "Encapsulation", level: "Beginner", whyLearn: "Protects internal state and exposes clean interfaces — the foundation of maintainable code.", whatToLearn: "Access modifiers (public, private, protected), getters/setters, data hiding, immutability, defensive copying.", whereToLearn: "Effective Java, Clean Code", handsOnTasks: "Refactor a class with public fields to use proper encapsulation; implement an immutable value object.", achievements: "Design classes where internal representation can change without breaking callers.", interviewQuestions: "Why is immutability preferred? What is defensive copying?", prerequisites: "Java basics" },
          { id: "oop-2", title: "Inheritance", level: "Beginner", whyLearn: "Models IS-A relationships and enables code reuse — but must be used judiciously.", whatToLearn: "Extends keyword, method overriding, super keyword, abstract classes, inheritance hierarchy, Liskov Substitution Principle basics.", whereToLearn: "Effective Java Chapter 4, Head First OOA&D", handsOnTasks: "Model an animal hierarchy; implement a shape hierarchy with area calculation.", achievements: "Know when to use inheritance vs composition and understand its pitfalls.", interviewQuestions: "Favor composition over inheritance — explain when and why.", prerequisites: "Encapsulation" },
          { id: "oop-3", title: "Polymorphism", level: "Intermediate", whyLearn: "Polymorphism enables extensible designs where new types can be added without modifying existing code.", whatToLearn: "Method overloading vs overriding, dynamic dispatch, covariant return types, operator overloading (where applicable).", whereToLearn: "SOLID principles resources, Effective Java", handsOnTasks: "Implement a payment processor that handles multiple payment types polymorphically.", achievements: "Design systems where adding new behaviors requires only new classes, not modifying existing ones.", interviewQuestions: "What is dynamic dispatch? How does Java resolve method calls at runtime?", prerequisites: "Inheritance" },
          { id: "oop-4", title: "Abstraction", level: "Intermediate", whyLearn: "Abstraction hides complexity and exposes essential behavior — interfaces and abstract classes are its tools.", whatToLearn: "Abstract classes vs interfaces, programming to interfaces, dependency inversion, abstract factory.", whereToLearn: "Design Patterns GoF book, Clean Architecture", handsOnTasks: "Design a notification system with pluggable notification channels using interfaces.", achievements: "Design systems that depend on abstractions rather than concrete implementations.", interviewQuestions: "When do you use an abstract class vs interface in Java 8+?", prerequisites: "Polymorphism" },
        ]
      },
      {
        id: "oop-solid",
        title: "SOLID Principles",
        items: [
          { id: "oop-5", title: "Single Responsibility Principle", level: "Intermediate", whyLearn: "SRP classes are easier to test, understand, and change — the most impactful principle.", whatToLearn: "Cohesion vs coupling, identifying responsibilities, when to split a class, actor-based SRP definition.", whereToLearn: "Clean Architecture, Uncle Bob's talks", handsOnTasks: "Split a god-class into single-responsibility classes; justify each split.", achievements: "Immediately identify SRP violations in code review.", interviewQuestions: "What exactly is a 'responsibility'? Can you over-apply SRP?", prerequisites: "OOP basics" },
          { id: "oop-6", title: "Open/Closed Principle", level: "Intermediate", whyLearn: "OCP enables adding features without risking regressions — critical for stable libraries.", whatToLearn: "Extension via inheritance/composition, strategy pattern as OCP implementation, plugin architectures.", whereToLearn: "GoF Design Patterns, SOLID principles videos", handsOnTasks: "Implement a discount calculator that supports new discount types without modifying existing code.", achievements: "Design extension points proactively rather than modifying existing code.", interviewQuestions: "How do you balance OCP with YAGNI?", prerequisites: "Polymorphism, Abstraction" },
          { id: "oop-7", title: "Liskov Substitution Principle", level: "Advanced", whyLearn: "LSP violations cause subtle runtime bugs — understanding it prevents inheritance misuse.", whatToLearn: "Behavioral subtyping, contract strengthening/weakening, preconditions/postconditions, the classic Rectangle/Square problem.", whereToLearn: "Barbara Liskov's original paper, Uncle Bob's articles", handsOnTasks: "Find and fix LSP violations in a provided class hierarchy; write contract tests.", achievements: "Evaluate class hierarchies for LSP compliance and redesign violations.", interviewQuestions: "Explain the Rectangle/Square LSP violation. How do you test for LSP?", prerequisites: "Inheritance, Polymorphism" },
          { id: "oop-8", title: "Interface Segregation Principle", level: "Intermediate", whyLearn: "Fat interfaces force unnecessary dependencies — ISP keeps interfaces clean and focused.", whatToLearn: "Client-specific interfaces, interface pollution, role interfaces, the camera ISP classic example.", whereToLearn: "Clean Code, SOLID principles resources", handsOnTasks: "Split a monolithic interface into role-specific interfaces; refactor a class that implements only part of an interface.", achievements: "Design minimal, cohesive interfaces that clients actually need.", interviewQuestions: "What is interface pollution? How does ISP relate to SRP?", prerequisites: "Abstraction" },
          { id: "oop-9", title: "Dependency Inversion Principle", level: "Advanced", whyLearn: "DIP enables testability and flexibility — it is the core of dependency injection.", whatToLearn: "Abstractions over concretions, inversion of control, dependency injection (constructor, setter, interface), DI containers.", whereToLearn: "Clean Architecture, Spring DI docs", handsOnTasks: "Refactor a tightly-coupled system to use DI; implement manual DI without a framework.", achievements: "Design loosely coupled systems and understand how Spring implements DI.", interviewQuestions: "What is inversion of control? How does Spring implement dependency injection?", prerequisites: "All SOLID principles" },
        ]
      },
      {
        id: "oop-projects",
        title: "Projects",
        items: [
          { id: "oop-proj-1", title: "Beginner: Shape Drawing System", level: "Beginner", whyLearn: "Classic OOP exercise covering all four pillars.", whatToLearn: "Encapsulation, inheritance, polymorphism, abstraction.", whereToLearn: "Build it yourself", handsOnTasks: "Abstract Shape class with Circle, Rectangle, Triangle; calculate area/perimeter polymorphically.", achievements: "Clean OOP design with proper use of all four pillars.", interviewQuestions: "How would you add a new shape without changing existing code?", prerequisites: "OOP basics" },
          { id: "oop-proj-2", title: "Intermediate: E-Commerce Domain Model", level: "Intermediate", whyLearn: "Applies SOLID principles to a real-world domain.", whatToLearn: "Domain modeling, SOLID principles in practice, unit testing.", whereToLearn: "Build it yourself", handsOnTasks: "Model orders, products, discounts, payments using SOLID. Include 100% unit test coverage.", achievements: "SOLID-compliant domain model with comprehensive tests.", interviewQuestions: "Walk me through a SOLID violation you avoided and how.", prerequisites: "All SOLID" },
          { id: "oop-proj-3", title: "Production: Plugin-Based Reporting Engine", level: "Expert", whyLearn: "Real plugin architectures require mastery of OCP, DIP, and design patterns.", whatToLearn: "Plugin architecture, SPI, dynamic class loading, extension points.", whereToLearn: "Build it yourself", handsOnTasks: "Build a reporting engine where report types, exporters, and data sources are discovered via plugins at runtime.", achievements: "Production plugin architecture supporting third-party extensions.", interviewQuestions: "How does your plugin system handle versioning and compatibility?", prerequisites: "All OOP" },
        ]
      }
    ]
  },
  {
    id: "design-patterns",
    title: "Design Patterns",
    icon: "🧩",
    color: "#ec4899",
    topics: [
      {
        id: "dp-creational",
        title: "Creational Patterns",
        items: [
          { id: "dp-1", title: "Singleton", level: "Beginner", whyLearn: "Ensures a class has one instance — used for shared resources like connection pools.", whatToLearn: "Lazy vs eager initialization, thread-safe singleton (double-checked locking), enum singleton, problems with singletons in testing.", whereToLearn: "GoF Design Patterns, Effective Java Item 3", handsOnTasks: "Implement all singleton variants; write a unit test that demonstrates testability problems with singleton.", achievements: "Implement thread-safe singleton and explain when not to use it.", interviewQuestions: "Why is singleton considered an anti-pattern by some? How do you test code using singletons?", prerequisites: "OOP basics" },
          { id: "dp-2", title: "Factory Method", level: "Intermediate", whyLearn: "Decouples object creation from usage — subclasses decide which class to instantiate.", whatToLearn: "Factory method vs abstract factory, creator/product roles, when to use vs constructor, factory method in Java (Calendar.getInstance).", whereToLearn: "GoF Design Patterns Chapter 3, Refactoring Guru", handsOnTasks: "Implement a document editor that creates different document types via factory method.", achievements: "Replace complex conditional object creation with factory methods.", interviewQuestions: "Difference between Factory Method and Abstract Factory? When would you use a static factory?", prerequisites: "OOP, Polymorphism" },
          { id: "dp-3", title: "Builder", level: "Intermediate", whyLearn: "Solves the telescoping constructor problem — essential for objects with many optional parameters.", whatToLearn: "Builder pattern (GoF vs Joshua Bloch), fluent interface, immutable objects, director role.", whereToLearn: "Effective Java Item 2, Refactoring Guru", handsOnTasks: "Implement a query builder; use builder for a complex HTTP request object.", achievements: "Design builders for complex objects and understand when to prefer them over constructors.", interviewQuestions: "Builder vs constructor with many params? How does Lombok @Builder work?", prerequisites: "Encapsulation" },
          { id: "dp-4", title: "Prototype", level: "Intermediate", whyLearn: "Efficient object copying when construction is expensive — used in cloning and deep copy scenarios.", whatToLearn: "Shallow vs deep copy, Cloneable interface, copy constructors, serialization-based clone.", whereToLearn: "GoF Chapter 3, Java Object clone() docs", handsOnTasks: "Implement prototype registry; demonstrate shallow vs deep copy bugs.", achievements: "Implement correct deep copy and understand when to use prototype.", interviewQuestions: "What is the difference between shallow and deep copy? Problems with Java's Cloneable?", prerequisites: "Java Generics" },
        ]
      },
      {
        id: "dp-structural",
        title: "Structural Patterns",
        items: [
          { id: "dp-5", title: "Adapter", level: "Intermediate", whyLearn: "Integrates incompatible interfaces — essential when working with third-party libraries.", whatToLearn: "Object vs class adapter, adaptee/target/adapter roles, two-way adapters, in Java frameworks (InputStreamReader).", whereToLearn: "GoF Design Patterns, Refactoring Guru", handsOnTasks: "Adapt a legacy payment API to a modern interface; wrap a third-party logger to match your logging abstraction.", achievements: "Identify when to use adapter vs facade vs wrapper.", interviewQuestions: "Adapter vs Facade? When would you use a two-way adapter?", prerequisites: "Interfaces" },
          { id: "dp-6", title: "Decorator", level: "Intermediate", whyLearn: "Adds behavior without inheritance — Java I/O streams use this pattern throughout.", whatToLearn: "Component/decorator roles, dynamic behavior addition, stacking decorators, Java IO streams as example.", whereToLearn: "Head First Design Patterns Chapter 3, Java IO source code", handsOnTasks: "Implement a coffee shop order system with decorators; build a logging decorator for any service.", achievements: "Apply decorator to add cross-cutting concerns without modifying base classes.", interviewQuestions: "Decorator vs inheritance? How does BufferedInputStream use decorator pattern?", prerequisites: "Polymorphism, Abstraction" },
          { id: "dp-7", title: "Proxy", level: "Advanced", whyLearn: "Enables lazy loading, access control, caching, and AOP — Spring uses dynamic proxies heavily.", whatToLearn: "Virtual proxy, protection proxy, remote proxy, dynamic proxy (Java Proxy API), CGLIB proxy, AOP proxy chains.", whereToLearn: "GoF Design Patterns, Spring AOP docs", handsOnTasks: "Implement a caching proxy; build a logging proxy using Java dynamic proxy; understand Spring @Transactional proxy.", achievements: "Implement both static and dynamic proxies and understand Spring's AOP mechanism.", interviewQuestions: "How does Spring @Transactional work under the hood? JDK proxy vs CGLIB?", prerequisites: "Reflection" },
          { id: "dp-8", title: "Facade", level: "Intermediate", whyLearn: "Simplifies complex subsystems behind a clean interface — improves usability and hides complexity.", whatToLearn: "Facade vs adapter, system boundary design, reducing client coupling, when to add vs avoid a facade.", whereToLearn: "GoF Chapter 4, Clean Architecture", handsOnTasks: "Wrap a complex video encoding library behind a simple facade; refactor a complex API into a simplified facade.", achievements: "Design facades that simplify complex subsystems without unnecessarily hiding useful functionality.", interviewQuestions: "Facade vs adapter? Can facade make testing harder?", prerequisites: "OOP basics" },
        ]
      },
      {
        id: "dp-behavioral",
        title: "Behavioral Patterns",
        items: [
          { id: "dp-9", title: "Observer", level: "Intermediate", whyLearn: "The foundation of event-driven programming, reactive systems, and MVC architecture.", whatToLearn: "Subject/observer roles, push vs pull model, event listeners, Java Observable (deprecated), PropertyChangeSupport, weak references in observers.", whereToLearn: "GoF Chapter 5, Head First Design Patterns", handsOnTasks: "Implement a stock price alert system; build a simple event bus using observer pattern.", achievements: "Implement observer with proper memory management (avoiding listener leaks).", interviewQuestions: "What is the observer memory leak problem? How do you avoid it? Observer vs Publish-Subscribe?", prerequisites: "Interfaces, Collections" },
          { id: "dp-10", title: "Strategy", level: "Intermediate", whyLearn: "Eliminates conditional logic by encapsulating algorithms — enables runtime algorithm switching.", whatToLearn: "Strategy/context/concrete strategy roles, function objects as strategies (Java 8+), eliminating switch statements.", whereToLearn: "GoF Chapter 5, Refactoring Guru", handsOnTasks: "Implement a sorting system with pluggable sort algorithms; replace if-else chains with strategy pattern.", achievements: "Use strategy to replace complex conditionals and enable open/closed design.", interviewQuestions: "Strategy vs Template Method? How does Java 8 simplify strategy implementation?", prerequisites: "OOP, Polymorphism" },
          { id: "dp-11", title: "Command", level: "Intermediate", whyLearn: "Encapsulates operations as objects — enables undo/redo, queuing, and logging of operations.", whatToLearn: "Command/receiver/invoker/client roles, undo/redo stacks, macro commands, transactional commands.", whereToLearn: "GoF Chapter 5, Head First Design Patterns Chapter 6", handsOnTasks: "Build a text editor with undo/redo; implement a remote control with command pattern.", achievements: "Implement undo/redo and command queuing in a real application.", interviewQuestions: "How would you implement undo/redo? What is the difference between command and strategy?", prerequisites: "OOP basics" },
          { id: "dp-12", title: "Template Method", level: "Intermediate", whyLearn: "Defines algorithm skeleton in base class, lets subclasses override specific steps.", whatToLearn: "Template method vs strategy, hook methods, Hollywood principle (don't call us, we'll call you), abstract methods vs hooks.", whereToLearn: "GoF Chapter 5, Effective Java", handsOnTasks: "Build a data mining framework with pluggable data sources; implement a game loop with template method.", achievements: "Design template method hierarchies with appropriate hooks.", interviewQuestions: "Template Method vs Strategy? What is the Hollywood principle?", prerequisites: "Inheritance, Abstract classes" },
          { id: "dp-13", title: "Chain of Responsibility", level: "Advanced", whyLearn: "Decouples request senders from handlers — used in middleware pipelines and filter chains.", whatToLearn: "Handler chain, request passing, termination conditions, Java servlet filter chain, Spring interceptors.", whereToLearn: "GoF Chapter 5, Java Servlet API docs", handsOnTasks: "Build an authentication/authorization middleware pipeline; implement a logging chain.", achievements: "Design configurable handler chains with proper termination.", interviewQuestions: "How does Spring's filter chain implement chain of responsibility? What if no handler processes the request?", prerequisites: "OOP, Collections" },
        ]
      },
      {
        id: "dp-projects",
        title: "Projects",
        items: [
          { id: "dp-proj-1", title: "Beginner: Design Pattern Catalog App", level: "Beginner", whyLearn: "Implement 5 patterns in one cohesive app.", whatToLearn: "Singleton, Factory, Observer, Strategy, Decorator.", whereToLearn: "Build it yourself", handsOnTasks: "Build a notification system using all five patterns. Document pattern usage in README.", achievements: "Working app demonstrating multiple patterns interacting.", interviewQuestions: "Why did you choose these patterns? What alternatives did you consider?", prerequisites: "OOP basics" },
          { id: "dp-proj-2", title: "Intermediate: Plugin-Based Text Editor", level: "Intermediate", whyLearn: "Complex patterns in a real application context.", whatToLearn: "Command (undo/redo), Observer (events), Strategy (formatting), Decorator (text effects).", whereToLearn: "Build it yourself", handsOnTasks: "Text editor with undo/redo history, pluggable syntax highlighters, event hooks, and formatting decorators.", achievements: "Production-quality pattern usage with full test coverage.", interviewQuestions: "How did you prevent pattern overuse? Where did patterns hurt readability?", prerequisites: "All design patterns" },
          { id: "dp-proj-3", title: "Production: Reactive Event Processing System", level: "Expert", whyLearn: "Enterprise-level pattern application in a distributed context.", whatToLearn: "Command, Chain of Responsibility, Observer, Proxy, Decorator in combination.", whereToLearn: "Build it yourself", handsOnTasks: "Event processing pipeline: ingest → transform → route → persist → notify, using patterns for each stage. Thread-safe with full observability.", achievements: "Production event processor handling 10K events/sec with pluggable stages.", interviewQuestions: "How did you ensure thread safety across pattern boundaries?", prerequisites: "All patterns, concurrency" },
        ]
      }
    ]
  },
  {
    id: "data-structures",
    title: "Data Structures",
    icon: "📊",
    color: "#10b981",
    topics: [
      {
        id: "ds-linear",
        title: "Linear Data Structures",
        items: [
          { id: "ds-1", title: "Arrays & Dynamic Arrays", level: "Beginner", whyLearn: "Arrays are the most fundamental data structure — everything else builds on random-access indexing.", whatToLearn: "Memory layout, random access O(1), insertion/deletion O(n), resizing strategy (doubling), amortized analysis.", whereToLearn: "CLRS Chapter 2, Elements of Programming Interviews", handsOnTasks: "Implement ArrayList from scratch with dynamic resizing; solve 10 LeetCode array problems.", achievements: "Implement dynamic array and analyze amortized time complexity of operations.", interviewQuestions: "Why does ArrayList resize by doubling? What is amortized O(1) insertion?", prerequisites: "Programming fundamentals" },
          { id: "ds-2", title: "Linked Lists (Singly & Doubly)", level: "Beginner", whyLearn: "Linked lists underpin many complex structures and test pointer manipulation skills — common in interviews.", whatToLearn: "Node structure, pointer manipulation, singly vs doubly linked, cycle detection (Floyd's), reversal, merge sorted lists.", whereToLearn: "CLRS, LeetCode linked list problems, Neetcode.io", handsOnTasks: "Implement LinkedList with all operations; detect and remove cycles; reverse in k-groups.", achievements: "Solve any linked list problem involving reversal, cycle detection, or merging.", interviewQuestions: "Find the middle of a linked list in one pass. Detect a cycle. Reverse in k-groups.", prerequisites: "Arrays" },
          { id: "ds-3", title: "Stacks", level: "Beginner", whyLearn: "Stacks model LIFO access — used in parsing, undo systems, DFS, and expression evaluation.", whatToLearn: "Array vs linked list implementation, call stack analogy, parenthesis matching, monotonic stack, min stack.", whereToLearn: "LeetCode stack problems, Neetcode stack playlist", handsOnTasks: "Valid parentheses; largest rectangle in histogram; implement min stack; daily temperatures using monotonic stack.", achievements: "Recognize when to use monotonic stack for range problems.", interviewQuestions: "When would you use a monotonic stack? Implement a stack supporting getMin() in O(1).", prerequisites: "Arrays, Linked Lists" },
          { id: "ds-4", title: "Queues & Deques", level: "Beginner", whyLearn: "Queues model FIFO — used in BFS, task scheduling, sliding window problems.", whatToLearn: "Array-based circular queue, linked list queue, priority queue vs FIFO queue, deque operations, BFS template.", whereToLearn: "LeetCode queue problems, Neetcode BFS playlist", handsOnTasks: "BFS shortest path; sliding window maximum using deque; implement circular queue.", achievements: "Implement BFS using queue and solve sliding window problems with deque.", interviewQuestions: "Array vs linked-list backed queue tradeoffs? When do you use deque over queue?", prerequisites: "Arrays, Linked Lists" },
        ]
      },
      {
        id: "ds-trees",
        title: "Trees & Heaps",
        items: [
          { id: "ds-5", title: "Binary Trees & BST", level: "Intermediate", whyLearn: "Trees underpin databases, file systems, and compilers — the most interview-critical non-linear structure.", whatToLearn: "Tree terminology, in/pre/post-order traversal, BFS/DFS on trees, BST insertion/deletion/search, balance condition, height.", whereToLearn: "CLRS Chapter 12, LeetCode tree problems, Neetcode tree playlist", handsOnTasks: "Implement BST with all operations; validate BST; lowest common ancestor; serialize/deserialize tree.", achievements: "Solve any binary tree problem involving traversal, modification, or validation.", interviewQuestions: "Inorder traversal of BST gives sorted output — why? How to delete a node with two children?", prerequisites: "Recursion" },
          { id: "ds-6", title: "Heaps & Priority Queues", level: "Intermediate", whyLearn: "Heaps solve 'top-k' and scheduling problems efficiently — O(log n) insertion/extraction.", whatToLearn: "Max-heap/min-heap property, heapify, heap sort, priority queue API, k-th largest element, merge k sorted lists.", whereToLearn: "CLRS Chapter 6, LeetCode heap problems", handsOnTasks: "Implement min-heap from scratch; find k-th largest in stream; merge k sorted arrays.", achievements: "Identify when a heap is the right structure and implement it correctly.", interviewQuestions: "How does heapify work? What is the time complexity of building a heap? Top-K using heap.", prerequisites: "Arrays" },
          { id: "ds-7", title: "AVL & Red-Black Trees", level: "Advanced", whyLearn: "Self-balancing trees power databases and sorted collections — understanding them explains B-tree concepts.", whatToLearn: "Height-balance property, rotations (single/double), AVL vs Red-Black tradeoffs, where each is used (AVL: search-heavy, RB: balanced insert/delete).", whereToLearn: "CLRS Chapters 13-14, MIT 6.006 lectures", handsOnTasks: "Implement AVL tree with all rotations; trace Red-Black tree insertions.", achievements: "Explain why self-balancing trees are O(log n) and perform rotations on paper.", interviewQuestions: "When would you prefer AVL over Red-Black? How many rotations does insertion require?", prerequisites: "BST" },
          { id: "ds-8", title: "Tries (Prefix Trees)", level: "Intermediate", whyLearn: "Tries enable O(m) prefix search where m is the word length — used in autocomplete and IP routing.", whatToLearn: "Trie node structure, insert/search/startsWith, compressed trie, suffix trie, applications.", whereToLearn: "LeetCode trie problems, Neetcode trie playlist", handsOnTasks: "Implement Trie; word search in grid using Trie; implement autocomplete.", achievements: "Implement Trie and know when it outperforms HashMap for string operations.", interviewQuestions: "Trie vs HashMap for prefix search? What is a compressed trie?", prerequisites: "Trees" },
        ]
      },
      {
        id: "ds-graphs",
        title: "Graphs & Advanced",
        items: [
          { id: "ds-9", title: "Graph Representations", level: "Intermediate", whyLearn: "Choosing the right graph representation affects algorithm efficiency by orders of magnitude.", whatToLearn: "Adjacency matrix, adjacency list, edge list, directed vs undirected, weighted vs unweighted, sparse vs dense graphs.", whereToLearn: "CLRS Chapter 22, LeetCode graph problems", handsOnTasks: "Implement all three representations; benchmark for sparse vs dense graphs.", achievements: "Choose optimal graph representation for any problem constraints.", interviewQuestions: "When is adjacency matrix better than adjacency list? Memory complexity of each?", prerequisites: "Arrays, HashMaps" },
          { id: "ds-10", title: "Hash Tables (Internals)", level: "Intermediate", whyLearn: "Hash tables are O(1) average — the most used structure in real systems. Deep knowledge prevents pitfalls.", whatToLearn: "Hash functions, collision resolution (chaining vs open addressing), load factor, rehashing, consistent hashing preview.", whereToLearn: "CLRS Chapter 11, Java HashMap source code", handsOnTasks: "Implement HashMap from scratch with chaining; benchmark different load factors.", achievements: "Implement correct hash table and explain Java HashMap's treeification optimization.", interviewQuestions: "HashMap vs HashTable? Why does HashMap use powers of 2? What is treeification?", prerequisites: "Arrays, Linked Lists" },
          { id: "ds-11", title: "Disjoint Sets (Union-Find)", level: "Advanced", whyLearn: "Union-Find solves connected components problems near-linearly — used in network connectivity and Kruskal's MST.", whatToLearn: "Quick-find, quick-union, weighted union, path compression, union by rank, inverse Ackermann complexity.", whereToLearn: "CLRS Chapter 21, Sedgewick Algorithms Part II", handsOnTasks: "Implement Union-Find with optimizations; solve number of islands using Union-Find; Kruskal's MST.", achievements: "Implement optimized Union-Find and explain why it's near-O(1) amortized.", interviewQuestions: "Explain path compression. What is the time complexity with union by rank and path compression?", prerequisites: "Trees" },
          { id: "ds-12", title: "Segment Trees & BITs", level: "Expert", whyLearn: "Range query problems with updates — used in competitive programming and database query engines.", whatToLearn: "Segment tree build/query/update, lazy propagation, Binary Indexed Tree (Fenwick), when to use each.", whereToLearn: "CP-algorithms.com, Codeforces tutorials, CSES Problem Set", handsOnTasks: "Implement range sum query with point updates using BIT; range min query with segment tree.", achievements: "Implement both structures and know when each is appropriate.", interviewQuestions: "Segment tree vs Binary Indexed Tree? How does lazy propagation work?", prerequisites: "Trees, Arrays" },
        ]
      },
      {
        id: "ds-projects",
        title: "Projects",
        items: [
          { id: "ds-proj-1", title: "Beginner: Data Structure Library", level: "Beginner", whyLearn: "Implement core structures from scratch for deep understanding.", whatToLearn: "Array, LinkedList, Stack, Queue, HashMap implementations.", whereToLearn: "Build it yourself", handsOnTasks: "Generic library with all basic structures, O(n) notation documented, unit tested.", achievements: "Complete data structure library with benchmarks.", interviewQuestions: "Why did you implement X this way vs the standard library approach?", prerequisites: "All linear structures" },
          { id: "ds-proj-2", title: "Intermediate: In-Memory Search Engine", level: "Intermediate", whyLearn: "Applies Trie, HashMap, and sorting in a real search context.", whatToLearn: "Inverted index, prefix search, ranking, data structure selection.", whereToLearn: "Build it yourself", handsOnTasks: "Index a corpus, support full-text and prefix search with TF-IDF ranking.", achievements: "Sub-millisecond search over 1M documents.", interviewQuestions: "How did you choose data structures for index vs search? How would you handle updates?", prerequisites: "All structures" },
          { id: "ds-proj-3", title: "Production: Time-Series Data Store", level: "Expert", whyLearn: "Real-time series storage requires advanced structure selection and optimization.", whatToLearn: "Segment tree for range queries, BIT for running totals, compression, index design.", whereToLearn: "Build it yourself, reference InfluxDB design docs", handsOnTasks: "Append-only time-series store with range aggregation queries in O(log n), compression, and retention policies.", achievements: "Production time-series engine with 1M writes/sec and sub-ms range queries.", interviewQuestions: "How did you achieve the query performance? What are your consistency guarantees?", prerequisites: "All data structures" },
        ]
      }
    ]
  },
  {
    id: "algorithms",
    title: "Algorithms",
    icon: "🔢",
    color: "#f97316",
    topics: [
      {
        id: "alg-sorting",
        title: "Sorting & Searching",
        items: [
          { id: "alg-1", title: "Comparison Sorting Algorithms", level: "Intermediate", whyLearn: "Sorting is the most fundamental algorithmic problem — deep knowledge builds intuition for complexity analysis.", whatToLearn: "Bubble, selection, insertion, merge sort, quicksort, heapsort; stability; in-place vs out-of-place; average/worst case analysis.", whereToLearn: "CLRS Part II, Visualgo.net, LeetCode sorting problems", handsOnTasks: "Implement all six sorts; benchmark on random, sorted, and reverse-sorted inputs; explain when each wins.", achievements: "Implement quicksort with correct pivot selection and explain O(n log n) proof.", interviewQuestions: "Why does Java use TimSort? When is insertion sort better than merge sort?", prerequisites: "Arrays, Big-O notation" },
          { id: "alg-2", title: "Non-Comparison Sorting", level: "Advanced", whyLearn: "Breaking the O(n log n) comparison barrier — radix and counting sort achieve O(n) in specific cases.", whatToLearn: "Counting sort (O(n+k)), radix sort (LSD/MSD), bucket sort; when constraints enable linear sorting.", whereToLearn: "CLRS Chapter 8, LeetCode hard sorting problems", handsOnTasks: "Sort 1 million integers using radix sort; benchmark vs TimSort.", achievements: "Know when non-comparison sorts are applicable and implement them correctly.", interviewQuestions: "Why can't comparison sorting be faster than O(n log n)? When would you use radix sort?", prerequisites: "Comparison Sorting" },
          { id: "alg-3", title: "Binary Search & Variants", level: "Intermediate", whyLearn: "Binary search applies to any monotonic decision function — the most versatile algorithm after sorting.", whatToLearn: "Classic binary search, first/last occurrence, search in rotated array, binary search on answer (minimize maximum), floating point binary search.", whereToLearn: "LeetCode binary search problems, Neetcode binary search playlist", handsOnTasks: "Find first bad version; search in rotated sorted array; koko eating bananas; minimum capacity ships.", achievements: "Recognize when a problem has a monotonic decision function and apply binary search on the answer.", interviewQuestions: "Explain binary search on the answer with an example. How do you avoid off-by-one errors?", prerequisites: "Arrays, Sorting" },
        ]
      },
      {
        id: "alg-dp",
        title: "Dynamic Programming",
        items: [
          { id: "alg-4", title: "DP Fundamentals (Memoization & Tabulation)", level: "Intermediate", whyLearn: "DP solves optimal substructure problems in polynomial time — the most tested algorithm type.", whatToLearn: "Overlapping subproblems, optimal substructure, top-down memoization, bottom-up tabulation, state definition.", whereToLearn: "Dynamic Programming for Coding Interviews book, Neetcode DP playlist, LC patterns", handsOnTasks: "Fibonacci (all 4 approaches); climbing stairs; coin change; longest common subsequence.", achievements: "Identify DP problems, define state, write recurrence, implement both approaches.", interviewQuestions: "How do you identify if DP is applicable? How do you define the DP state?", prerequisites: "Recursion, Arrays" },
          { id: "alg-5", title: "Knapsack Patterns", level: "Advanced", whyLearn: "0/1 and unbounded knapsack patterns cover dozens of DP interview problems.", whatToLearn: "0/1 knapsack, unbounded knapsack, subset sum, partition equal subset, coin change variants, space optimization.", whereToLearn: "LeetCode DP problems, Aditya Verma DP playlist on YouTube", handsOnTasks: "0/1 Knapsack; subset sum; target sum; coin change; partition equal subset sum.", achievements: "Recognize knapsack patterns in disguised problems and optimize space to O(n).", interviewQuestions: "How do you optimize 0/1 knapsack to O(n) space? What makes this a 0/1 vs unbounded problem?", prerequisites: "DP Fundamentals" },
          { id: "alg-6", title: "LCS / LIS Patterns", level: "Advanced", whyLearn: "Sequence DP patterns — LCS and LIS appear in DNA sequencing, version control, and scheduling.", whatToLearn: "Longest Common Subsequence (O(n²) and O(n log n) LIS), edit distance, longest palindromic subsequence.", whereToLearn: "CLRS Chapter 15, LeetCode DP string problems", handsOnTasks: "LCS; edit distance; longest palindromic subsequence; shortest common supersequence.", achievements: "Reconstruct the actual LCS from the DP table and optimize to O(n) space.", interviewQuestions: "How do you reconstruct the actual sequence from the DP table?", prerequisites: "Knapsack Patterns" },
          { id: "alg-7", title: "Matrix DP", level: "Advanced", whyLearn: "Grid-based DP is fundamental — used in image processing, game theory, and path planning.", whatToLearn: "Unique paths, minimum path sum, maximal square, dungeon game, 2D DP state definition.", whereToLearn: "LeetCode grid DP problems", handsOnTasks: "Unique paths with obstacles; minimum path sum; maximal square; cherry pickup.", achievements: "Define 2D DP states and optimize space for grid problems.", interviewQuestions: "How do you handle obstacles in grid DP? How do you optimize a 2D DP to 1D space?", prerequisites: "DP Fundamentals" },
          { id: "alg-8", title: "Interval & Tree DP", level: "Expert", whyLearn: "Advanced DP on intervals and trees — used in compilers, string matching, and complex scheduling.", whatToLearn: "Interval DP (burst balloons, stone merge), tree DP (house robber III, max path sum), DP on DAGs.", whereToLearn: "CLRS Chapter 15, competitive programming resources", handsOnTasks: "Burst balloons; palindrome partitioning II; binary tree max path sum; minimum cost tree from leaf values.", achievements: "Apply DP to non-obvious structures like trees and intervals.", interviewQuestions: "How do you identify an interval DP problem? What makes tree DP different from regular DP?", prerequisites: "Matrix DP, Trees" },
        ]
      },
      {
        id: "alg-graph",
        title: "Graph Algorithms",
        items: [
          { id: "alg-9", title: "BFS & DFS", level: "Intermediate", whyLearn: "BFS and DFS are the foundation of all graph algorithms — nearly every graph problem uses one or both.", whatToLearn: "BFS template (shortest path, level-order), DFS template (path finding, topological sort), cycle detection, connected components.", whereToLearn: "LeetCode graph problems, Neetcode graph playlist", handsOnTasks: "Number of islands; word ladder; clone graph; course schedule (cycle detection); surrounded regions.", achievements: "Apply BFS/DFS templates to any graph problem without hesitation.", interviewQuestions: "When do you prefer BFS over DFS? How do you detect cycles in directed vs undirected graphs?", prerequisites: "Graph Representations, Queues, Stacks, Recursion" },
          { id: "alg-10", title: "Shortest Path Algorithms", level: "Advanced", whyLearn: "Routing, navigation, and network optimization all require shortest path algorithms.", whatToLearn: "Dijkstra (non-negative weights), Bellman-Ford (negative weights), SPFA, Floyd-Warshall (all pairs), A* (heuristic-guided).", whereToLearn: "CLRS Chapters 24-25, LeetCode shortest path problems", handsOnTasks: "Implement Dijkstra with min-heap; network delay time; cheapest flights within k stops (Bellman-Ford variant).", achievements: "Choose the right shortest path algorithm for given constraints and implement efficiently.", interviewQuestions: "Why can't Dijkstra handle negative edges? When do you use Bellman-Ford vs Dijkstra?", prerequisites: "BFS/DFS, Heaps" },
          { id: "alg-11", title: "Minimum Spanning Tree", level: "Advanced", whyLearn: "MST algorithms solve network design and clustering problems optimally.", whatToLearn: "Kruskal's (sort edges + Union-Find), Prim's (greedy + priority queue), Cut Property proof, applications in clustering.", whereToLearn: "CLRS Chapter 23, Sedgewick Algorithms", handsOnTasks: "Implement Kruskal's using Union-Find; implement Prim's; minimum cost to connect all points.", achievements: "Implement both MST algorithms and explain when each is more efficient.", interviewQuestions: "Kruskal's vs Prim's — when is each more efficient? Explain the Cut Property.", prerequisites: "Graph representations, Union-Find, Heaps" },
          { id: "alg-12", title: "Topological Sort", level: "Advanced", whyLearn: "Topological sort orders dependencies — used in build systems, package managers, and course scheduling.", whatToLearn: "Kahn's algorithm (BFS), DFS-based topological sort, detecting cycles, topological order on DAGs only.", whereToLearn: "CLRS Chapter 22.4, LeetCode topological sort problems", handsOnTasks: "Course schedule; alien dictionary; find order of characters; parallel courses.", achievements: "Implement both topological sort approaches and detect cycles using in-degree.", interviewQuestions: "Why does topological sort only work on DAGs? Kahn's vs DFS-based — which handles disconnected graphs better?", prerequisites: "BFS/DFS" },
        ]
      },
      {
        id: "alg-projects",
        title: "Projects",
        items: [
          { id: "alg-proj-1", title: "Beginner: LeetCode Pattern Grinder", level: "Beginner", whyLearn: "Systematic pattern mastery builds algorithm intuition.", whatToLearn: "Sliding window, two pointers, fast-slow pointers, binary search patterns.", whereToLearn: "Neetcode 150, LeetCode", handsOnTasks: "Solve 50 problems across 5 patterns, documenting the pattern template for each.", achievements: "Solve any medium problem in each pattern within 20 minutes.", interviewQuestions: "Explain the sliding window technique. When do you use two pointers?", prerequisites: "Basic data structures" },
          { id: "alg-proj-2", title: "Intermediate: Path Finder Visualizer", level: "Intermediate", whyLearn: "Applying graph algorithms to a visual, interactive context.", whatToLearn: "BFS, Dijkstra, A* implementation and visualization.", whereToLearn: "Build it yourself", handsOnTasks: "Web app visualizing BFS/DFS/Dijkstra/A* on a grid with obstacles, step-by-step animation.", achievements: "Interactive graph algorithm visualizer with real-time rendering.", interviewQuestions: "How does A* differ from Dijkstra? How did you represent the grid graph?", prerequisites: "Graph algorithms" },
          { id: "alg-proj-3", title: "Production: Recommendation Engine (DP + Graph)", level: "Expert", whyLearn: "Real recommendation systems combine collaborative filtering (graph) and optimization (DP).", whatToLearn: "Graph traversal, DP for scoring, caching, batch processing.", whereToLearn: "Build it yourself, reference Netflix Tech Blog", handsOnTasks: "Collaborative filtering recommendation engine using user-item graph with DP-based scoring and sub-100ms response.", achievements: "Production recommendation API with benchmarked performance.", interviewQuestions: "How do you handle cold start? How did you scale the graph traversal?", prerequisites: "All algorithms, Graph algorithms" },
        ]
      }
    ]
  },
  {
    id: "sql",
    title: "SQL",
    icon: "🗄️",
    color: "#14b8a6",
    topics: [
      {
        id: "sql-basics",
        title: "SQL Fundamentals",
        items: [
          { id: "sql-1", title: "SELECT, WHERE, ORDER BY, LIMIT", level: "Beginner", whyLearn: "The foundation of every query — you can't write SQL without mastering these.", whatToLearn: "SELECT syntax, column aliases, WHERE predicates, comparison and logical operators, ORDER BY (ASC/DESC, multiple columns), LIMIT/OFFSET.", whereToLearn: "SQLZoo.net, Mode Analytics SQL tutorial, LeetCode SQL Easy", handsOnTasks: "Query top 10 products by revenue; find all customers who haven't ordered in 30 days.", achievements: "Write any basic SELECT query without reference.", interviewQuestions: "What is the difference between WHERE and HAVING?", prerequisites: "Basic programming" },
          { id: "sql-2", title: "JOINs (INNER, LEFT, RIGHT, FULL, CROSS, SELF)", level: "Beginner", whyLearn: "JOINs combine related data across tables — the most used SQL operation in real applications.", whatToLearn: "INNER JOIN (only matching rows), LEFT JOIN (all left + matching right), RIGHT JOIN, FULL OUTER JOIN, CROSS JOIN, SELF JOIN, join condition pitfalls.", whereToLearn: "SQLZoo JOIN problems, LeetCode SQL Medium", handsOnTasks: "Find customers with no orders (LEFT JOIN + IS NULL); employee-manager hierarchy (SELF JOIN); report with all combinations.", achievements: "Choose the right JOIN type instantly and explain the difference.", interviewQuestions: "When do you use LEFT JOIN vs INNER JOIN? How does a CROSS JOIN work?", prerequisites: "SELECT basics" },
          { id: "sql-3", title: "Aggregation & GROUP BY", level: "Beginner", whyLearn: "Aggregation is how you derive insights from data — COUNT, SUM, AVG, MAX, MIN are used everywhere.", whatToLearn: "Aggregate functions (COUNT, SUM, AVG, MAX, MIN), GROUP BY semantics, HAVING filter, GROUP BY with JOINs, ROLLUP/CUBE.", whereToLearn: "LeetCode SQL, Mode Analytics", handsOnTasks: "Monthly revenue by category; department with highest average salary; count customers per country.", achievements: "Write any aggregation query with filtering and multiple group-by dimensions.", interviewQuestions: "Why can't you use WHERE with aggregate functions? Explain ROLLUP.", prerequisites: "JOINs" },
          { id: "sql-4", title: "Window Functions", level: "Intermediate", whyLearn: "Window functions solve ranking, running total, and lag/lead problems that GROUP BY cannot — essential for analytics.", whatToLearn: "ROW_NUMBER, RANK, DENSE_RANK, NTILE, LAG, LEAD, FIRST_VALUE, LAST_VALUE, PARTITION BY, ROWS vs RANGE frame.", whereToLearn: "Practical SQL book, LeetCode SQL Hard, Mode window functions guide", handsOnTasks: "Running total sales; second highest salary; year-over-year growth using LAG; top-3 products per category.", achievements: "Solve any ranking or time-series SQL problem using window functions.", interviewQuestions: "RANK vs DENSE_RANK vs ROW_NUMBER — when does each differ? Explain PARTITION BY.", prerequisites: "Aggregation" },
          { id: "sql-5", title: "Subqueries & CTEs", level: "Intermediate", whyLearn: "CTEs make complex queries readable — professional SQL code uses CTEs extensively.", whatToLearn: "Scalar subquery, correlated subquery, EXISTS vs IN, WITH (CTE), recursive CTE, CTE vs temp table vs subquery.", whereToLearn: "LeetCode SQL Medium/Hard, Use The Index Luke", handsOnTasks: "Recursive CTE for org chart; correlated subquery for nth highest salary; CTE chain for multi-step transformation.", achievements: "Refactor complex nested subqueries into readable CTEs.", interviewQuestions: "Correlated vs non-correlated subquery — performance difference? Recursive CTE for hierarchy traversal.", prerequisites: "Aggregation, JOINs" },
          { id: "sql-6", title: "Indexes & Query Optimization", level: "Intermediate", whyLearn: "A bad query can bring down a production database — SQL performance tuning is a core DBA/backend skill.", whatToLearn: "EXPLAIN/EXPLAIN ANALYZE, index types, composite index column order, covering index, query cost, common performance anti-patterns (SELECT *, function on indexed column, OR clauses).", whereToLearn: "Use The Index Luke, High Performance MySQL", handsOnTasks: "Optimize a slow query using EXPLAIN; add appropriate indexes; rewrite OR as UNION for index usage.", achievements: "Read EXPLAIN output and identify query bottlenecks independently.", interviewQuestions: "How do you optimize a slow query? What is a covering index?", prerequisites: "All SQL basics" },
        ]
      },
      {
        id: "sql-advanced",
        title: "Advanced SQL",
        items: [
          { id: "sql-7", title: "Transactions & ACID", level: "Intermediate", whyLearn: "Transactions prevent data corruption in concurrent systems — every backend developer must understand ACID.", whatToLearn: "Atomicity, Consistency, Isolation, Durability, BEGIN/COMMIT/ROLLBACK, savepoints, isolation levels and their anomalies.", whereToLearn: "Designing Data-Intensive Applications, database documentation", handsOnTasks: "Implement a bank transfer transaction; demonstrate dirty read using READ UNCOMMITTED; show phantom read.", achievements: "Explain what isolation level to choose for a given use case and why.", interviewQuestions: "What is a phantom read? When would you use SERIALIZABLE isolation?", prerequisites: "SQL basics" },
          { id: "sql-8", title: "Stored Procedures & Functions", level: "Intermediate", whyLearn: "Stored procedures encapsulate business logic in the database — common in legacy enterprise systems.", whatToLearn: "CREATE PROCEDURE, IN/OUT parameters, CREATE FUNCTION, triggers, cursors, when to avoid stored procedures.", whereToLearn: "MySQL/PostgreSQL docs, enterprise database courses", handsOnTasks: "Implement an audit trigger; create a stored procedure for batch processing; refactor to eliminate cursor.", achievements: "Write stored procedures and explain when they are and aren't appropriate.", interviewQuestions: "Stored procedures vs application-level logic — tradeoffs? Why are cursors usually bad?", prerequisites: "Transactions" },
          { id: "sql-9", title: "Views & Materialized Views", level: "Intermediate", whyLearn: "Views provide security and abstraction; materialized views cache expensive queries — both are production tools.", whatToLearn: "CREATE VIEW, updatable views, view limitations, MATERIALIZED VIEW (PostgreSQL), refresh strategies, when to materialize.", whereToLearn: "PostgreSQL docs, database design resources", handsOnTasks: "Create a reporting view; implement a materialized view with scheduled refresh; benchmark view vs materialized view.", achievements: "Design view strategy for a reporting database with appropriate refresh policies.", interviewQuestions: "When would you use a materialized view vs a view? How do you keep materialized views fresh?", prerequisites: "SQL basics, Indexes" },
        ]
      },
      {
        id: "sql-projects",
        title: "Projects",
        items: [
          { id: "sql-proj-1", title: "Beginner: E-Commerce SQL Analytics", level: "Beginner", whyLearn: "Apply all SQL basics in a realistic schema.", whatToLearn: "JOINs, aggregation, window functions, CTEs.", whereToLearn: "Build it yourself", handsOnTasks: "Design e-commerce schema; write 20 queries: revenue by month, top customers, product performance.", achievements: "Complete SQL analytics report from a normalized schema.", interviewQuestions: "Walk me through your schema design decisions.", prerequisites: "SQL basics" },
          { id: "sql-proj-2", title: "Intermediate: Query Optimization Lab", level: "Intermediate", whyLearn: "Real-world performance tuning experience.", whatToLearn: "EXPLAIN analysis, index design, query rewriting.", whereToLearn: "Build it yourself", handsOnTasks: "Given a 10M row database with slow queries, use EXPLAIN to identify issues and optimize each query by 10x.", achievements: "Documented optimization report with before/after EXPLAIN plans.", interviewQuestions: "What indexes did you add and why? What queries couldn't be optimized easily?", prerequisites: "SQL advanced" },
          { id: "sql-proj-3", title: "Production: Real-Time Analytics Dashboard Backend", level: "Expert", whyLearn: "High-concurrency read-heavy SQL with caching and materialized views.", whatToLearn: "Materialized views, query optimization, connection pooling, read replicas.", whereToLearn: "Build it yourself, reference analytics database designs", handsOnTasks: "Analytics API using materialized views refreshed every minute, handling 10K concurrent reads with sub-100ms p99.", achievements: "Production analytics API with SLO documentation.", interviewQuestions: "How did you handle materialized view consistency? What is your failure mode?", prerequisites: "All SQL" },
        ]
      }
    ]
  },
  {
    id: "database-engineering",
    title: "Database Engineering",
    icon: "🏗️",
    color: "#3b82f6",
    topics: [
      {
        id: "dbe-indexing",
        title: "Indexing",
        items: [
          { id: "dbe-1", title: "Clustered Index", level: "Intermediate", whyLearn: "Clustered index IS the table in InnoDB — understanding it changes how you design schemas.", whatToLearn: "Clustered index structure, primary key selection impact, physical data ordering, heap file vs clustered file, range scan efficiency.", whereToLearn: "High Performance MySQL Chapter 5, Use The Index Luke", handsOnTasks: "Benchmark range queries on clustered vs non-clustered table; observe key-range locking behavior.", achievements: "Select optimal clustered index key for given query patterns.", interviewQuestions: "What happens to secondary indexes when the clustered index key changes? Why is UUID a bad clustered index key?", prerequisites: "SQL fundamentals" },
          { id: "dbe-2", title: "Non-Clustered Index", level: "Intermediate", whyLearn: "Most indexes are non-clustered — understanding the double lookup cost drives covering index design.", whatToLearn: "Secondary index structure, bookmark lookup / key lookup, index selectivity, index overhead on writes.", whereToLearn: "Use The Index Luke, SQL Server Internals", handsOnTasks: "Measure the cost of bookmark lookups; design covering index to eliminate them.", achievements: "Explain the performance cost of non-clustered indexes on writes.", interviewQuestions: "What is a bookmark lookup? When do secondary indexes hurt more than help?", prerequisites: "Clustered Index" },
          { id: "dbe-3", title: "Composite Index", level: "Intermediate", whyLearn: "Column order in composite indexes determines which queries they serve — a critical design decision.", whatToLearn: "Leftmost prefix rule, selectivity ordering, equality then range columns, index skip scan (MySQL 8.0+).", whereToLearn: "Use The Index Luke, High Performance MySQL", handsOnTasks: "Design composite indexes for a query workload; verify with EXPLAIN that prefix rule is being used.", achievements: "Design optimal composite indexes for any query pattern and explain the leftmost prefix rule.", interviewQuestions: "If you have an index on (a, b, c), which queries use it? Why must range columns be last?", prerequisites: "Non-Clustered Index" },
          { id: "dbe-4", title: "Covering Index", level: "Intermediate", whyLearn: "Covering indexes eliminate table lookups entirely — the most powerful performance optimization.", whatToLearn: "Index-only scan, include columns (SQL Server), query coverage analysis, storage cost tradeoff.", whereToLearn: "Use The Index Luke, High Performance MySQL", handsOnTasks: "Eliminate a bookmark lookup by extending an index; verify with EXPLAIN (Using index).", achievements: "Identify queries that benefit from covering indexes and design them correctly.", interviewQuestions: "How do you identify when to create a covering index? What is the storage tradeoff?", prerequisites: "Composite Index" },
          { id: "dbe-5", title: "B+ Tree Internals", level: "Advanced", whyLearn: "B+ trees power every major database index — understanding them explains why indexes work and when they don't.", whatToLearn: "B+ tree structure (internal vs leaf nodes), fan-out, fill factor, page splits, page merges, height and I/O cost, comparison with B-tree and hash index.", whereToLearn: "Database Internals book (Alex Petrov), CMU 15-445 lectures", handsOnTasks: "Trace insertions and splits in a B+ tree on paper; calculate I/O cost for a query given tree height.", achievements: "Explain B+ tree operations at the byte level and predict index behavior.", interviewQuestions: "Why do databases use B+ trees instead of B-trees? How does a page split work?", prerequisites: "Covering Index, Data Structures" },
          { id: "dbe-6", title: "Cardinality & Selectivity", level: "Intermediate", whyLearn: "The query optimizer uses cardinality to choose indexes — understanding it explains why sometimes indexes aren't used.", whatToLearn: "Cardinality definition, selectivity calculation, histogram statistics, ANALYZE/UPDATE STATISTICS, low vs high cardinality examples, index usage threshold.", whereToLearn: "High Performance MySQL Chapter 5, Use The Index Luke Chapter 2", handsOnTasks: "Force index usage with low cardinality column; observe optimizer choosing seq scan over index scan.", achievements: "Predict when the optimizer will use an index based on cardinality and explain why.", interviewQuestions: "Why won't MySQL use an index on a boolean column with 50/50 distribution? What updates statistics?", prerequisites: "B+ Tree Internals" },
        ]
      },
      {
        id: "dbe-internals",
        title: "Database Internals",
        items: [
          { id: "dbe-7", title: "MVCC (Multi-Version Concurrency Control)", level: "Advanced", whyLearn: "MVCC enables high-concurrency without blocking reads — it underpins PostgreSQL and InnoDB transaction models.", whatToLearn: "Version chains, undo log, read view, snapshot isolation, visibility rules, bloat (PostgreSQL), purge (InnoDB).", whereToLearn: "Database Internals, PostgreSQL documentation, InnoDB MVCC docs", handsOnTasks: "Demonstrate non-blocking reads using MVCC; observe table bloat after many updates without VACUUM.", achievements: "Explain what a reader sees at any point in time under MVCC and why.", interviewQuestions: "How does PostgreSQL implement MVCC vs InnoDB? What causes table bloat? What is VACUUM?", prerequisites: "Transactions & ACID" },
          { id: "dbe-8", title: "Write-Ahead Log (WAL/Redo Log)", level: "Advanced", whyLearn: "WAL is what makes databases durable — it enables crash recovery, replication, and point-in-time restore.", whatToLearn: "WAL structure, LSN (Log Sequence Number), checkpointing, crash recovery, WAL in replication, fsync performance.", whereToLearn: "PostgreSQL WAL docs, MySQL InnoDB redo log docs, CMU 15-445", handsOnTasks: "Simulate crash recovery by killing a database mid-transaction; analyze WAL files.", achievements: "Explain crash recovery step-by-step using WAL and why fsync matters.", interviewQuestions: "What is WAL? How does a database recover after a crash? What is a checkpoint?", prerequisites: "Transactions & ACID" },
          { id: "dbe-9", title: "Query Execution Engine", level: "Advanced", whyLearn: "Understanding query execution explains why EXPLAIN looks the way it does and how to optimize.", whatToLearn: "Parse → Bind → Optimize → Execute pipeline, cost-based optimizer, join algorithms (nested loop, hash join, merge join), execution operators.", whereToLearn: "CMU 15-445 lectures, Database Internals book", handsOnTasks: "Use EXPLAIN ANALYZE to observe hash join vs nested loop; force different join orders.", achievements: "Read any EXPLAIN plan and identify bottlenecks from first principles.", interviewQuestions: "How does a hash join work? When does the optimizer choose merge join vs hash join?", prerequisites: "MVCC, WAL" },
          { id: "dbe-10", title: "Replication (Primary-Replica)", level: "Advanced", whyLearn: "Replication provides availability, read scaling, and disaster recovery — essential knowledge for backend engineers.", whatToLearn: "Statement-based vs row-based vs mixed replication, replication lag, semi-synchronous replication, GTID, replica promotion, replication topology.", whereToLearn: "High Performance MySQL replication chapter, MySQL/PostgreSQL replication docs", handsOnTasks: "Set up MySQL primary-replica replication; measure replication lag under load; failover to replica.", achievements: "Set up and monitor replication and explain RPO/RTO implications.", interviewQuestions: "Statement vs row-based replication tradeoffs? What causes replication lag? How do you handle replication failures?", prerequisites: "WAL, Transactions" },
          { id: "dbe-11", title: "Partitioning Strategies", level: "Advanced", whyLearn: "Partitioning enables querying terabyte-scale tables efficiently by eliminating partitions from scans.", whatToLearn: "Range, list, hash, and composite partitioning; partition pruning; partition overhead; when to partition vs shard.", whereToLearn: "MySQL/PostgreSQL partitioning docs, VLDB papers", handsOnTasks: "Partition a time-series table by month; verify partition pruning with EXPLAIN; benchmark vs non-partitioned.", achievements: "Design a partitioning strategy for a given data distribution and query pattern.", interviewQuestions: "When would you use partitioning vs sharding? What is partition pruning?", prerequisites: "B+ Tree, Query Execution" },
          { id: "dbe-12", title: "Sharding Architecture", level: "Expert", whyLearn: "Horizontal sharding is how databases scale beyond what a single machine can handle.", whatToLearn: "Shard key selection, hash vs range sharding, cross-shard queries, resharding, hotspots, consistent hashing, vitess/citus.", whereToLearn: "DDIA Chapter 6, Vitess docs, Instagram/Pinterest sharding posts", handsOnTasks: "Implement application-level sharding; simulate hotspot scenario; compare hash vs range sharding.", achievements: "Design a sharding strategy with shard key selection for a given traffic pattern.", interviewQuestions: "How do you pick a shard key? What is a hotspot and how do you prevent it? Cross-shard JOINs?", prerequisites: "Replication, Partitioning" },
        ]
      },
      {
        id: "dbe-projects",
        title: "Projects",
        items: [
          { id: "dbe-proj-1", title: "Beginner: Index Design Workshop", level: "Beginner", whyLearn: "Hands-on index analysis with real query workloads.", whatToLearn: "EXPLAIN analysis, index selection, covering index design.", whereToLearn: "Build it yourself", handsOnTasks: "Given 5 slow queries on a provided schema, design indexes and document improvement with before/after EXPLAIN.", achievements: "10x query improvement with justified index design.", interviewQuestions: "Why did you add column X to the index? What is the write overhead?", prerequisites: "SQL, Indexing" },
          { id: "dbe-proj-2", title: "Intermediate: Replication Setup & Monitoring", level: "Intermediate", whyLearn: "Real replication configuration and monitoring experience.", whatToLearn: "MySQL replication setup, lag monitoring, failover procedures.", whereToLearn: "Build it yourself with Docker", handsOnTasks: "Docker-based primary-replica MySQL setup with automated lag monitoring, alerting, and documented failover playbook.", achievements: "Working replication cluster with operational runbook.", interviewQuestions: "What is your failover procedure? How long does it take? What data might be lost?", prerequisites: "Database internals" },
          { id: "dbe-proj-3", title: "Production: Sharded Database Architecture", level: "Expert", whyLearn: "End-to-end sharding implementation from scratch.", whatToLearn: "Shard routing, consistent hashing, resharding, cross-shard queries, operational tooling.", whereToLearn: "Build it yourself, reference Vitess architecture", handsOnTasks: "Application-level sharding layer: shard routing, connection pooling, resharding without downtime, cross-shard query support.", achievements: "Production sharding layer handling 100K writes/sec with zero-downtime resharding.", interviewQuestions: "Walk me through a resharding operation. How do you handle a failed reshard?", prerequisites: "All database engineering" },
        ]
      }
    ]
  },
  {
    id: "spring-boot",
    title: "Spring Boot",
    icon: "🌱",
    color: "#22c55e",
    topics: [
      {
        id: "sb-core",
        title: "Spring Core",
        items: [
          { id: "sb-1", title: "Spring IoC & Dependency Injection", level: "Intermediate", whyLearn: "Spring's DI container is the foundation of the entire framework — everything else builds on it.", whatToLearn: "ApplicationContext, BeanFactory, bean lifecycle (@PostConstruct, @PreDestroy), scopes (singleton, prototype, request), @Autowired, @Qualifier, @Primary, constructor vs field injection.", whereToLearn: "Spring Framework reference docs, Spring in Action book", handsOnTasks: "Build a custom bean lifecycle listener; demonstrate scope differences; replace field injection with constructor injection.", achievements: "Design Spring applications with proper DI without relying on field injection.", interviewQuestions: "Why is constructor injection preferred over field injection? What is circular dependency and how do you fix it?", prerequisites: "Java OOP, DIP principle" },
          { id: "sb-2", title: "Spring AOP", level: "Advanced", whyLearn: "AOP handles cross-cutting concerns (logging, security, transactions) declaratively without code duplication.", whatToLearn: "Pointcut expressions, join points, advice types (Before, After, Around, AfterReturning, AfterThrowing), proxy mechanism (JDK vs CGLIB), @Aspect.", whereToLearn: "Spring AOP docs, Spring in Action Chapter 4", handsOnTasks: "Implement method execution timing aspect; build an audit logging aspect; trace Spring proxy creation.", achievements: "Write custom aspects and understand Spring @Transactional's AOP implementation.", interviewQuestions: "How does Spring AOP work? When does @Transactional fail? Self-invocation problem?", prerequisites: "Spring IoC, Proxy pattern" },
          { id: "sb-3", title: "Spring Data JPA", level: "Intermediate", whyLearn: "JPA is the standard Java ORM — Spring Data makes repository implementation nearly automatic.", whatToLearn: "Entity mapping (@Entity, @Table, @Column), relationships (@OneToMany, @ManyToMany, cascade types), JPQL vs native queries, @Repository, derived queries, N+1 problem and solutions, @Transactional.", whereToLearn: "Spring Data JPA docs, Hibernate ORM guide", handsOnTasks: "Map a complex entity graph; reproduce and fix N+1 problem with JOIN FETCH; implement pagination.", achievements: "Model complex domains with JPA and eliminate common performance anti-patterns.", interviewQuestions: "What is the N+1 problem? How does Hibernate's dirty checking work? First vs second level cache?", prerequisites: "Spring IoC, SQL" },
          { id: "sb-4", title: "Spring MVC & REST", level: "Intermediate", whyLearn: "Building REST APIs with Spring MVC is the core skill for Java backend developers.", whatToLearn: "@RestController, @RequestMapping, @PathVariable, @RequestParam, @RequestBody, @ResponseBody, HttpMessageConverters, exception handling (@ControllerAdvice, @ExceptionHandler), content negotiation.", whereToLearn: "Spring MVC docs, Building REST APIs with Spring Boot tutorial", handsOnTasks: "Build a complete CRUD REST API; implement global exception handling; content negotiation for JSON/XML.", achievements: "Build production-quality REST APIs with proper error handling and response design.", interviewQuestions: "How does Spring MVC process a request? What is @ControllerAdvice? ResponseEntity vs @ResponseBody?", prerequisites: "Spring IoC" },
          { id: "sb-5", title: "Spring Boot Auto-Configuration", level: "Advanced", whyLearn: "Auto-configuration is Spring Boot's magic — understanding it lets you debug and extend it.", whatToLearn: "spring.factories / AutoConfiguration.imports, @ConditionalOnClass, @ConditionalOnMissingBean, @EnableAutoConfiguration, actuator, custom auto-configuration.", whereToLearn: "Spring Boot reference docs, 'Spring Boot Under the Hood' talks", handsOnTasks: "Write a custom auto-configuration; debug auto-configuration report (--debug flag); override a default configuration.", achievements: "Write custom Spring Boot starters and debug configuration issues independently.", interviewQuestions: "How does Spring Boot auto-configuration work? How do you disable specific auto-configuration?", prerequisites: "Spring IoC, Spring MVC" },
          { id: "sb-6", title: "Spring Security", level: "Advanced", whyLearn: "Authentication and authorization are required in every production application.", whatToLearn: "Security filter chain, authentication (UserDetailsService, AuthenticationProvider), authorization (role-based, method-level), JWT integration, OAuth2 client/resource server, CSRF, CORS.", whereToLearn: "Spring Security docs, Spring Security in Action book", handsOnTasks: "Implement JWT authentication; configure OAuth2 resource server; add method-level security.", achievements: "Implement complete authentication and authorization for a REST API.", interviewQuestions: "How does Spring Security filter chain work? How does JWT stateless auth work? CSRF when to disable?", prerequisites: "Spring MVC, Authentication concepts" },
          { id: "sb-7", title: "Spring Boot Testing", level: "Intermediate", whyLearn: "Untested Spring apps are fragile — Spring's test support enables fast, reliable tests.", whatToLearn: "@SpringBootTest, @WebMvcTest, @DataJpaTest, @MockBean, @SpyBean, TestRestTemplate, MockMvc, TestContainers, integration vs unit tests.", whereToLearn: "Spring Boot Testing docs, Testing Spring Boot Applications Masterclass (Udemy)", handsOnTasks: "Write unit, slice, and integration tests for a complete API; use TestContainers for database tests.", achievements: "Test pyramid implementation with proper use of test slices for fast feedback.", interviewQuestions: "@SpringBootTest vs @WebMvcTest — when to use each? How do you test a @Scheduled method?", prerequisites: "Spring MVC, Spring Data JPA" },
        ]
      },
      {
        id: "sb-projects",
        title: "Projects",
        items: [
          { id: "sb-proj-1", title: "Beginner: Product Catalog REST API", level: "Beginner", whyLearn: "Full Spring Boot REST application from scratch.", whatToLearn: "Spring MVC, Spring Data JPA, H2, exception handling.", whereToLearn: "Build it yourself", handsOnTasks: "CRUD API for products with categories; validation; global exception handler; Swagger docs.", achievements: "Complete REST API with tests and documentation.", interviewQuestions: "How would you add authentication to this API?", prerequisites: "Spring basics" },
          { id: "sb-proj-2", title: "Intermediate: E-Commerce Backend with Security", level: "Intermediate", whyLearn: "Complete backend with authentication, authorization, and complex business logic.", whatToLearn: "Spring Security (JWT), Spring Data JPA (complex queries), caching, async processing.", whereToLearn: "Build it yourself", handsOnTasks: "E-commerce API: user auth (JWT), product catalog, orders, payment processing hooks, role-based access, 80% test coverage.", achievements: "Production-ready API with security, tests, and documentation.", interviewQuestions: "Walk me through your security model. How did you handle concurrent order placement?", prerequisites: "All Spring Boot" },
          { id: "sb-proj-3", title: "Production: Multi-Tenant SaaS Backend", level: "Expert", whyLearn: "Enterprise-grade Spring Boot with multi-tenancy, observability, and scalability.", whatToLearn: "Multi-tenancy patterns, Spring AOP for tenant context, distributed caching, circuit breakers, observability.", whereToLearn: "Build it yourself", handsOnTasks: "SaaS backend: tenant isolation via schema-per-tenant, JWT with tenant claims, AOP-based tenant context, Micrometer metrics, circuit breaker.", achievements: "Production SaaS platform handling 50+ tenants with full observability.", interviewQuestions: "How do you isolate tenant data? What happens if one tenant's schema migration fails?", prerequisites: "All Spring Boot, Security, Observability" },
        ]
      }
    ]
  },
  {
    id: "backend-engineering",
    title: "Backend Engineering",
    icon: "🔧",
    color: "#06b6d4",
    topics: [
      {
        id: "be-api",
        title: "API Design",
        items: [
          { id: "be-1", title: "REST API Design Principles", level: "Intermediate", whyLearn: "Well-designed APIs are easier to consume, evolve, and maintain — bad APIs create permanent technical debt.", whatToLearn: "Resource naming, HTTP methods (GET/POST/PUT/PATCH/DELETE), status codes, statelessness, HATEOAS, versioning strategies (URL, header, query param).", whereToLearn: "REST API Design Rulebook, Zalando API Guidelines, Google API Design Guide", handsOnTasks: "Review and redesign a poorly designed REST API; implement versioning; design a resource hierarchy.", achievements: "Design REST APIs that follow industry standards and are forward-compatible.", interviewQuestions: "PUT vs PATCH — when to use each? How do you version APIs? What makes an API RESTful?", prerequisites: "HTTP basics" },
          { id: "be-2", title: "GraphQL", level: "Intermediate", whyLearn: "GraphQL solves over-fetching and under-fetching problems — popular in teams with diverse client needs.", whatToLearn: "Schema definition, queries, mutations, subscriptions, resolvers, N+1 problem (DataLoader), introspection, schema stitching.", whereToLearn: "GraphQL official docs, fullstack-tutorial.com", handsOnTasks: "Build a GraphQL API for a blog; implement DataLoader to solve N+1; add subscriptions for real-time updates.", achievements: "Design efficient GraphQL schemas and solve the N+1 problem correctly.", interviewQuestions: "REST vs GraphQL — when to choose each? How do you solve N+1 in GraphQL? What is schema stitching?", prerequisites: "REST API" },
          { id: "be-3", title: "gRPC", level: "Advanced", whyLearn: "gRPC is the de facto standard for internal service communication in microservices — high performance and contract-first.", whatToLearn: "Protocol Buffers (protobuf), gRPC service types (unary, client/server/bidirectional streaming), deadlines, interceptors, gRPC-gateway.", whereToLearn: "gRPC official docs, Protocol Buffers docs, gRPC Java tutorial", handsOnTasks: "Implement a gRPC service with all four streaming types; add deadline propagation; build gRPC-REST gateway.", achievements: "Build a production gRPC service with proper error handling and deadlines.", interviewQuestions: "REST vs gRPC — when to choose? How does protobuf differ from JSON? What is backpressure in gRPC?", prerequisites: "Networking, REST" },
          { id: "be-4", title: "API Security (Rate Limiting, Auth)", level: "Advanced", whyLearn: "Public APIs without security are instantly abused — rate limiting and auth are non-negotiable in production.", whatToLearn: "API keys, JWT, OAuth2 flows, rate limiting algorithms (token bucket, sliding window, leaky bucket), API gateway, input validation, OWASP API top 10.", whereToLearn: "OWASP API Security Project, Auth0 docs, Kong documentation", handsOnTasks: "Implement token bucket rate limiter; add JWT authentication; set up API gateway with rate limiting.", achievements: "Design a secure API with authentication, authorization, and rate limiting.", interviewQuestions: "Token bucket vs leaky bucket rate limiting — difference? How do you rate-limit distributed across multiple instances?", prerequisites: "REST, Authentication" },
          { id: "be-5", title: "Caching Strategies", level: "Advanced", whyLearn: "Caching is the single most impactful performance lever in backend systems — but wrong caching causes bugs.", whatToLearn: "Cache-aside, read-through, write-through, write-behind patterns; cache invalidation strategies; TTL vs explicit invalidation; multi-level caching; cache stampede prevention.", whereToLearn: "DDIA Chapter 11, Redis docs, Martin Fowler's PoEAA", handsOnTasks: "Implement cache-aside with Redis; demonstrate cache stampede and fix with probabilistic early expiration.", achievements: "Choose and implement the right caching pattern for a given access pattern.", interviewQuestions: "What is cache stampede and how do you prevent it? Cache invalidation strategies — tradeoffs?", prerequisites: "Backend basics, Redis" },
          { id: "be-6", title: "Message Queues & Async Processing", level: "Advanced", whyLearn: "Async processing decouples services and enables load leveling — essential for scalable backends.", whatToLearn: "Producer-consumer pattern, at-least-once vs exactly-once, idempotency, dead letter queues, backpressure, pull vs push, message ordering.", whereToLearn: "DDIA Chapter 11, Kafka docs, RabbitMQ docs", handsOnTasks: "Implement an order processing system with async notification using a message queue; handle failures with DLQ.", achievements: "Design an async system with proper idempotency and failure handling.", interviewQuestions: "Exactly-once delivery — is it possible? How do you handle duplicate messages? What is a dead letter queue?", prerequisites: "REST, Kafka/RabbitMQ basics" },
        ]
      },
      {
        id: "be-projects",
        title: "Projects",
        items: [
          { id: "be-proj-1", title: "Beginner: RESTful Blog API", level: "Beginner", whyLearn: "Apply REST design principles in a complete application.", whatToLearn: "Resource design, HTTP semantics, error handling, pagination.", whereToLearn: "Build it yourself", handsOnTasks: "Blog API with posts, comments, tags, pagination, filtering, and proper HTTP status codes.", achievements: "Well-designed REST API following industry conventions.", interviewQuestions: "How would you design the pagination for millions of posts?", prerequisites: "REST basics" },
          { id: "be-proj-2", title: "Intermediate: URL Shortener Service", level: "Intermediate", whyLearn: "Classic system design problem implemented in full.", whatToLearn: "Base62 encoding, caching, rate limiting, analytics, high-read optimization.", whereToLearn: "Build it yourself", handsOnTasks: "URL shortener: custom short codes, click analytics, rate limiting, Redis caching, horizontal scaling design.", achievements: "Production URL shortener handling 10K reads/sec.", interviewQuestions: "How do you handle redirect at scale? What is your caching strategy?", prerequisites: "REST, Caching, Rate Limiting" },
          { id: "be-proj-3", title: "Production: Event-Driven Order Processing System", level: "Expert", whyLearn: "Microservices with async communication, exactly-once semantics, and full observability.", whatToLearn: "Event sourcing, saga pattern, idempotency, distributed tracing, message ordering.", whereToLearn: "Build it yourself, reference Uber Eats architecture", handsOnTasks: "Order system: checkout → payment → fulfillment → notification via Kafka with idempotency, saga compensation, and distributed tracing.", achievements: "Production event-driven system with full audit trail and observability.", interviewQuestions: "How do you handle a failed payment in your saga? How do you prevent duplicate orders?", prerequisites: "All backend engineering" },
        ]
      }
    ]
  },
  {
    id: "system-design",
    title: "System Design",
    icon: "🏛️",
    color: "#a855f7",
    topics: [
      {
        id: "sd-fundamentals",
        title: "System Design Fundamentals",
        items: [
          { id: "sd-1", title: "Scalability Concepts", level: "Intermediate", whyLearn: "Scalability is the defining challenge of modern systems — understanding it is required for senior roles.", whatToLearn: "Vertical vs horizontal scaling, scale-up limits, stateless services, load balancing algorithms (round-robin, least-connections, consistent hashing), session affinity.", whereToLearn: "System Design Interview books (Alex Xu), DDIA", handsOnTasks: "Design a load balancer; implement consistent hashing; compare scaling strategies for a web service.", achievements: "Articulate scaling strategy for any system and justify trade-offs.", interviewQuestions: "When would you scale vertically vs horizontally? What is consistent hashing and why use it?", prerequisites: "Basic backend" },
          { id: "sd-2", title: "CAP Theorem", level: "Advanced", whyLearn: "CAP theorem explains the fundamental constraints of distributed systems — every architect must understand it.", whatToLearn: "Consistency, Availability, Partition tolerance; why you can only choose 2; CP vs AP systems; PACELC theorem; eventual consistency.", whereToLearn: "DDIA Chapter 9, CAP Twelve Years Later (Brewer), Jepsen.io", handsOnTasks: "Map 10 well-known systems (Cassandra, DynamoDB, MySQL, Zookeeper) to CAP positions; justify each.", prerequisites: "Distributed systems basics", whereToLearn: "DDIA", handsOnTasks: "Analyze CAP position of MySQL, Cassandra, DynamoDB, HBase, and justify.", achievements: "Explain the trade-off any real system makes and why.", interviewQuestions: "What does 'eventually consistent' mean? Is CAP theorem actually useful? Where does PACELC differ?", prerequisites: "Distributed basics" },
          { id: "sd-3", title: "Consistent Hashing", level: "Advanced", whyLearn: "Consistent hashing minimizes data movement during scaling — used in distributed caches, DHTs, and sharding.", whatToLearn: "Hash ring, virtual nodes, node addition/removal, load distribution, real-world usage (DynamoDB, Cassandra, Memcached).", whereToLearn: "DDIA Chapter 6, Original consistent hashing paper (Karger et al.)", handsOnTasks: "Implement a consistent hash ring with virtual nodes; simulate node addition and measure key migration.", achievements: "Implement consistent hashing and explain virtual node trade-offs.", interviewQuestions: "What problem do virtual nodes solve in consistent hashing? How does DynamoDB use it?", prerequisites: "Scalability, Hash Tables" },
          { id: "sd-4", title: "Data Replication & Consistency", level: "Advanced", whyLearn: "Replication provides availability and durability — consistency trade-offs define the behavior users experience.", whatToLearn: "Leader-follower, multi-leader, leaderless (Dynamo-style), quorum (R+W>N), read-your-writes, monotonic reads, causal consistency.", whereToLearn: "DDIA Chapters 5-9, Amazon Dynamo paper, Cassandra docs", handsOnTasks: "Configure PostgreSQL streaming replication; simulate split-brain in a multi-leader setup.", achievements: "Choose replication strategy for a given consistency and availability requirement.", interviewQuestions: "What is a split-brain problem? How does quorum work in DynamoDB? Explain read-your-writes consistency.", prerequisites: "CAP Theorem, Database replication" },
          { id: "sd-5", title: "Distributed Transactions", level: "Expert", whyLearn: "Distributed transactions are the hardest problem in distributed systems — understanding them prevents catastrophic data loss.", whatToLearn: "Two-phase commit (2PC), three-phase commit, Saga pattern (choreography vs orchestration), distributed deadlocks, idempotency keys, compare-and-swap.", whereToLearn: "DDIA Chapter 9, Microservices patterns (Chris Richardson), Designing Microservices book", handsOnTasks: "Implement a saga orchestrator for an order flow; simulate 2PC failure scenarios.", achievements: "Design distributed transaction semantics for a microservices system and explain failure modes.", interviewQuestions: "Why is 2PC problematic in distributed systems? Saga choreography vs orchestration — when to use each?", prerequisites: "Transactions, CAP, Microservices" },
          { id: "sd-6", title: "System Design Interview Framework", level: "Intermediate", whyLearn: "A structured approach to system design interviews is what separates candidates who get offers.", whatToLearn: "Requirements clarification, capacity estimation, high-level design, data model, API design, deep dive on bottlenecks, failure scenarios, monitoring.", whereToLearn: "System Design Interview books (Alex Xu), Grokking the System Design Interview", handsOnTasks: "Practice designing: URL shortener, rate limiter, news feed, chat system, search autocomplete, video streaming.", achievements: "Complete a system design interview question in 45 minutes with a senior engineer.", interviewQuestions: "Design Twitter's news feed. Design a global chat system. Design YouTube.", prerequisites: "All system design concepts" },
        ]
      },
      {
        id: "sd-classics",
        title: "Classic System Designs",
        items: [
          { id: "sd-7", title: "Design URL Shortener", level: "Intermediate", whyLearn: "Classic entry-level system design covering caching, hashing, and high-read optimization.", whatToLearn: "Base62 encoding, hash collision handling, cache-first read, redirect (301 vs 302), analytics pipeline, scale estimation.", whereToLearn: "System Design Interview Volume 1, Chapter 8", handsOnTasks: "Design full URL shortener architecture; estimate QPS, storage, and bandwidth; discuss failure modes.", achievements: "Complete URL shortener design in 30 minutes with proper estimation and trade-off discussion.", interviewQuestions: "301 vs 302 redirect — which would you use? How do you handle custom short codes?", prerequisites: "Caching, Databases, Hashing" },
          { id: "sd-8", title: "Design Twitter/News Feed", level: "Advanced", whyLearn: "Fan-out architecture, timeline generation, and celebrity user problems are core system design concepts.", whatToLearn: "Fan-out on write vs fan-out on read, hybrid approach for celebrities, timeline storage, notification system, real-time updates.", whereToLearn: "System Design Interview Volume 1 Chapter 11, Instagram/Twitter engineering blogs", handsOnTasks: "Design a scalable news feed; model fan-out for users with 100M followers; measure write amplification.", achievements: "Design a Twitter-scale news feed with celebrity user handling.", interviewQuestions: "How do you handle celebrities in a fan-out-on-write system? Write amplification vs read amplification trade-off?", prerequisites: "Databases, Caching, Message Queues" },
          { id: "sd-9", title: "Design Distributed Cache", level: "Advanced", whyLearn: "Distributed caching is the backbone of high-performance systems — Redis and Memcached power most internet companies.", whatToLearn: "Consistent hashing for cache sharding, cache eviction (LRU, LFU), hot key problem, cache coherence, Redis cluster vs Sentinel.", whereToLearn: "Redis Architecture Guide, System Design Interview Volume 2 Chapter 6", handsOnTasks: "Design a Redis cluster with consistent hashing; implement LRU eviction; handle hot key problem.", achievements: "Design a globally distributed cache with eviction, sharding, and hot key handling.", interviewQuestions: "Hot key problem — how do you solve it? LRU vs LFU — when does LFU win? Cache coherence in multi-region?", prerequisites: "Consistent Hashing, Redis" },
        ]
      },
      {
        id: "sd-projects",
        title: "Projects",
        items: [
          { id: "sd-proj-1", title: "Beginner: System Design Documentation Library", level: "Beginner", whyLearn: "Structured practice of system design concepts.", whatToLearn: "Documentation, architecture diagrams, trade-off analysis.", whereToLearn: "Build it yourself", handsOnTasks: "Document 10 system designs (URL shortener, rate limiter, etc.) with architecture diagrams and trade-off analysis.", achievements: "Portfolio of 10 well-documented system designs.", interviewQuestions: "Pick any design from your library and walk me through it.", prerequisites: "SD fundamentals" },
          { id: "sd-proj-2", title: "Intermediate: Implement Rate Limiter", level: "Intermediate", whyLearn: "Rate limiters require distributed state, atomicity, and performance — a real implementation teaches all three.", whatToLearn: "Token bucket, sliding window, distributed rate limiting with Redis, atomic operations.", whereToLearn: "Build it yourself", handsOnTasks: "Rate limiter service: token bucket + sliding window counter, Redis-backed distributed state, tested at 10K RPS.", achievements: "Production rate limiter with <1ms overhead at 10K RPS.", interviewQuestions: "How did you ensure atomicity in Redis? What happens during a Redis failure?", prerequisites: "System Design, Redis" },
          { id: "sd-proj-3", title: "Production: Build a Mini Twitter", level: "Expert", whyLearn: "Implements fan-out, timeline storage, search, notifications, and all system design concepts.", whatToLearn: "Fan-out architecture, timeline storage, Cassandra, Redis, search index, async notifications.", whereToLearn: "Build it yourself, reference Twitter's Snowflake and timeline design papers", handsOnTasks: "Tweet, follow, timeline (fan-out on write + read hybrid), search, notifications, observability — all production-grade.", achievements: "Twitter-like system handling 10K tweets/sec and 100K reads/sec.", interviewQuestions: "How did you handle the celebrity problem? What is your data model for the timeline?", prerequisites: "All system design" },
        ]
      }
    ]
  },
  {
    id: "distributed-systems",
    title: "Distributed Systems",
    icon: "🌐",
    color: "#ef4444",
    topics: [
      {
        id: "ds-consensus",
        title: "Consensus & Coordination",
        items: [
          { id: "dst-1", title: "Raft Consensus Algorithm", level: "Expert", whyLearn: "Raft powers etcd, CockroachDB, and TiKV — understanding consensus is essential for building reliable distributed systems.", whatToLearn: "Leader election, log replication, safety properties, Raft vs Paxos, split votes, log compaction, membership changes.", whereToLearn: "Raft paper (Ongaro & Ousterhout), The Raft website visualization, TLA+ spec", handsOnTasks: "Implement Raft leader election; simulate split-brain recovery; read and annotate the original Raft paper.", achievements: "Implement a working Raft cluster and explain why it is simpler than Paxos.", interviewQuestions: "Why was Raft designed instead of using Paxos? How does Raft handle split votes? Log compaction?", prerequisites: "Distributed basics, CAP" },
          { id: "dst-2", title: "Vector Clocks & Lamport Timestamps", level: "Advanced", whyLearn: "Logical clocks establish causality in distributed systems where physical clocks can't be trusted.", whatToLearn: "Lamport timestamps, vector clocks, version vectors, causality vs concurrency, happened-before relation.", whereToLearn: "DDIA Chapter 8, Lamport's original paper, DynamoDB paper", handsOnTasks: "Implement vector clocks; demonstrate causal consistency; show how DynamoDB uses version vectors.", achievements: "Reason about event ordering in distributed systems using logical time.", interviewQuestions: "Why can't you use physical clocks in distributed systems? How does DynamoDB resolve write conflicts?", prerequisites: "Distributed basics" },
          { id: "dst-3", title: "Distributed Locking", level: "Advanced", whyLearn: "Distributed locks coordinate access to shared resources — implementing them correctly is surprisingly hard.", whatToLearn: "Redlock algorithm (and its controversy), Zookeeper ephemeral nodes, fencing tokens, Martin Fowler's critique of Redlock.", whereToLearn: "Redis Redlock docs, Martin Fowler/Kyle Kingsbury blog posts on distributed locking", handsOnTasks: "Implement Redlock; implement Zookeeper-based lock; demonstrate fencing token preventing stale lock issues.", achievements: "Implement a correct distributed lock and explain when each approach is safe.", interviewQuestions: "What are the problems with Redlock? What is a fencing token and why does it matter?", prerequisites: "Raft, Redis" },
          { id: "dst-4", title: "Service Discovery & Coordination", level: "Advanced", whyLearn: "Services need to find each other dynamically in distributed systems — Zookeeper and etcd are the industry standard.", whatToLearn: "Client-side vs server-side discovery, Zookeeper (ZAB protocol), etcd (Raft-based), Consul, health checking, service registry.", whereToLearn: "ZooKeeper documentation, etcd docs, Consul docs", handsOnTasks: "Set up Zookeeper; implement service registration and discovery; handle node failure in the registry.", achievements: "Implement service discovery and explain the consistency guarantees of each system.", interviewQuestions: "Zookeeper vs etcd — when to use each? What happens when the service registry goes down?", prerequisites: "Raft, Networking" },
        ]
      },
      {
        id: "dst-patterns",
        title: "Distributed Patterns",
        items: [
          { id: "dst-5", title: "Event Sourcing", level: "Advanced", whyLearn: "Event sourcing provides a complete audit log and enables temporal queries and event replay — increasingly popular.", whatToLearn: "Event store, event replay, snapshots, eventual consistency, CQRS integration, event schema evolution.", whereToLearn: "Martin Fowler's Event Sourcing article, Greg Young's Event Sourcing talk, Axon Framework docs", handsOnTasks: "Build an event-sourced account balance system; implement snapshots; add event schema migration.", achievements: "Implement event sourcing with CQRS and explain when it adds complexity without value.", interviewQuestions: "What are the downsides of event sourcing? How do you handle schema evolution? Event sourcing vs regular CRUD?", prerequisites: "Message Queues, CQRS" },
          { id: "dst-6", title: "Circuit Breaker & Resilience Patterns", level: "Advanced", whyLearn: "Circuit breakers prevent cascade failures — a service without them can bring down an entire system.", whatToLearn: "Circuit breaker states (closed, open, half-open), threshold tuning, Bulkhead pattern, Retry with exponential backoff, Fallback, Resilience4j.", whereToLearn: "Release It! book, Resilience4j docs, Netflix Hystrix blog", handsOnTasks: "Implement circuit breaker with Resilience4j; simulate cascade failure and observe circuit opening; tune thresholds.", achievements: "Add circuit breakers and bulkheads to a microservices application and explain the operational trade-offs.", interviewQuestions: "What is a cascade failure? When does a circuit breaker hurt more than help? How do you tune thresholds?", prerequisites: "Microservices, REST" },
          { id: "dst-7", title: "CQRS Pattern", level: "Advanced", whyLearn: "CQRS separates read and write models enabling independent optimization of each — essential in high-scale systems.", whatToLearn: "Command and Query separation, separate read/write databases, eventual consistency between models, materialized views as read model, when to avoid CQRS.", whereToLearn: "Martin Fowler's CQRS article, Greg Young's writings, Microsoft CQRS guidance", handsOnTasks: "Implement CQRS for an order system: write to PostgreSQL, read from pre-computed Elasticsearch view.", achievements: "Design a CQRS system and explain the consistency model and operational complexity.", interviewQuestions: "CQRS vs simple CRUD — when does CQRS add value? How do you handle eventual consistency in the UI?", prerequisites: "Databases, Message Queues" },
        ]
      },
      {
        id: "dst-projects",
        title: "Projects",
        items: [
          { id: "dst-proj-1", title: "Beginner: Implement Logical Clocks", level: "Intermediate", whyLearn: "Hands-on understanding of causality in distributed systems.", whatToLearn: "Lamport timestamps, vector clocks, causal ordering.", whereToLearn: "Build it yourself", handsOnTasks: "Implement both Lamport timestamps and vector clocks; simulate a distributed conversation and show causal ordering.", achievements: "Working logical clock implementations with test cases.", interviewQuestions: "Show me how vector clocks differ from Lamport timestamps in your simulation.", prerequisites: "Distributed basics" },
          { id: "dst-proj-2", title: "Intermediate: Raft Implementation", level: "Expert", whyLearn: "Implementing Raft teaches distributed consensus from first principles.", whatToLearn: "Leader election, log replication, safety properties, network simulation.", whereToLearn: "Build it yourself (MIT 6.824 Lab 2)", handsOnTasks: "Implement full Raft consensus: leader election, log replication, persistence. Pass the MIT 6.824 Raft test suite.", achievements: "Working Raft implementation passing formal tests.", interviewQuestions: "Walk me through what happens when a leader fails in your implementation.", prerequisites: "Raft algorithm knowledge" },
          { id: "dst-proj-3", title: "Production: Distributed Key-Value Store", level: "Expert", whyLearn: "Builds on Raft to create a real distributed database.", whatToLearn: "Raft-backed state machine, linearizable reads, snapshot, cluster membership changes.", whereToLearn: "Build it yourself (MIT 6.824 Labs 3-4)", handsOnTasks: "KV store: Raft-backed, linearizable reads, log compaction, cluster membership changes, partition tolerance tests.", achievements: "Production-grade distributed KV store with formal correctness testing.", interviewQuestions: "How do you achieve linearizable reads without going through Raft? Explain your snapshot mechanism.", prerequisites: "Raft, All distributed systems" },
        ]
      }
    ]
  },
  {
    id: "docker-kubernetes",
    title: "Docker & Kubernetes",
    icon: "🐳",
    color: "#0ea5e9",
    topics: [
      {
        id: "dk-docker",
        title: "Docker",
        items: [
          { id: "dk-1", title: "Container Fundamentals", level: "Beginner", whyLearn: "Containers are the foundation of modern deployment — every backend engineer needs hands-on Docker skills.", whatToLearn: "Container vs VM, Linux namespaces & cgroups, Docker architecture (daemon, client, registry), images vs containers, OCI specification.", whereToLearn: "Docker official docs, Docker Deep Dive book (Nigel Poulton)", handsOnTasks: "Run your first containers; explore /proc namespace isolation; compare container and VM resource usage.", achievements: "Explain container internals without using the word 'lightweight VM'.", interviewQuestions: "How are containers different from VMs at the kernel level? What are namespaces and cgroups?", prerequisites: "Linux basics" },
          { id: "dk-2", title: "Dockerfile Best Practices", level: "Intermediate", whyLearn: "Optimized Dockerfiles build faster, produce smaller images, and are more secure.", whatToLearn: "Multi-stage builds, layer caching optimization, .dockerignore, non-root user, minimal base images (distroless/alpine), COPY vs ADD, CMD vs ENTRYPOINT.", whereToLearn: "Docker Best Practices docs, Google Distroless repo", handsOnTasks: "Reduce a Java image from 800MB to under 100MB using multi-stage build and distroless base.", achievements: "Build minimal, cacheable, secure Docker images for Java applications.", interviewQuestions: "How do you minimize Docker image size? Why should containers run as non-root?", prerequisites: "Container Fundamentals" },
          { id: "dk-3", title: "Docker Compose & Multi-Container Apps", level: "Intermediate", whyLearn: "Docker Compose enables local multi-service development — every team uses it for local environment setup.", whatToLearn: "Compose file syntax, service dependencies (depends_on + healthcheck), volumes, networks, override files, Docker Compose vs Kubernetes for local dev.", whereToLearn: "Docker Compose docs, Awesome Compose examples", handsOnTasks: "Compose file for Spring Boot + PostgreSQL + Redis + Nginx with health checks and proper networking.", achievements: "Write production-quality Compose files with health checks and dependency ordering.", interviewQuestions: "Docker Compose vs Kubernetes — when does Compose stop being sufficient?", prerequisites: "Dockerfile" },
        ]
      },
      {
        id: "dk-k8s",
        title: "Kubernetes",
        items: [
          { id: "dk-4", title: "Kubernetes Architecture", level: "Intermediate", whyLearn: "Understanding K8s architecture enables debugging, capacity planning, and effective usage.", whatToLearn: "Control plane (API server, etcd, controller manager, scheduler), worker nodes (kubelet, kube-proxy, container runtime), desired state reconciliation.", whereToLearn: "Kubernetes in Action, official K8s docs, CNCF k8s training", handsOnTasks: "Trace a kubectl apply through all K8s components; inspect etcd data for a deployment.", achievements: "Explain what happens between kubectl apply and a running pod.", interviewQuestions: "What is the role of etcd in Kubernetes? How does the scheduler work?", prerequisites: "Docker, Networking" },
          { id: "dk-5", title: "Pods, Deployments, Services", level: "Intermediate", whyLearn: "These are the three core Kubernetes objects — everything else builds on them.", whatToLearn: "Pod lifecycle, init containers, sidecar pattern, Deployment rolling update, ReplicaSet, Services (ClusterIP, NodePort, LoadBalancer), selectors and labels.", whereToLearn: "Kubernetes in Action, official K8s tutorials", handsOnTasks: "Deploy a Spring Boot app with Deployment, Service, ConfigMap, and Secret; perform a rolling update; rollback.", achievements: "Deploy any containerized application to Kubernetes with proper resource management.", interviewQuestions: "What is the difference between a Pod and a Deployment? How does a rolling update work?", prerequisites: "K8s Architecture" },
          { id: "dk-6", title: "ConfigMaps, Secrets & Storage", level: "Intermediate", whyLearn: "Configuration and secrets management is a critical production concern — improper handling causes security incidents.", whatToLearn: "ConfigMap (env, volume), Secrets (base64 not encryption!), external secrets (AWS Secrets Manager, Vault), PersistentVolume, PersistentVolumeClaim, StorageClass.", whereToLearn: "Kubernetes in Action, external-secrets-operator docs, Vault K8s integration", handsOnTasks: "Move application config from Dockerfile to ConfigMap; replace Secret with external-secrets-operator; add persistent storage.", achievements: "Properly externalize all application configuration and secrets from container images.", interviewQuestions: "Why are Kubernetes Secrets not truly secret? How do you properly manage secrets in K8s production?", prerequisites: "Pods, Deployments" },
          { id: "dk-7", title: "Ingress & Networking", level: "Advanced", whyLearn: "Ingress is how traffic enters a Kubernetes cluster — essential knowledge for production clusters.", whatToLearn: "Ingress controller (NGINX, Traefik), Ingress rules, TLS termination, path-based routing, service mesh (Istio/Linkerd basics), NetworkPolicy.", whereToLearn: "NGINX Ingress docs, Istio getting started, K8s networking model", handsOnTasks: "Set up NGINX Ingress with TLS; configure path-based routing; implement NetworkPolicy to restrict pod communication.", achievements: "Configure production-grade ingress with TLS and network policies.", interviewQuestions: "How does Ingress differ from a LoadBalancer Service? What is a service mesh and when do you need one?", prerequisites: "K8s Services, TLS" },
          { id: "dk-8", title: "Helm & Package Management", level: "Intermediate", whyLearn: "Helm is the K8s package manager — all major software is installed via Helm charts in production.", whatToLearn: "Helm chart structure, values.yaml templating, Chart.yaml, dependencies, Helm hooks, OCI registries, Helmfile for multiple releases.", whereToLearn: "Helm official docs, Artifact Hub for chart examples", handsOnTasks: "Package your application as a Helm chart; deploy using values files per environment; write a Helm hook for DB migration.", achievements: "Create and publish a production-quality Helm chart with environment-specific values.", interviewQuestions: "What is the difference between Helm 2 and Helm 3? How do you handle secrets in Helm charts?", prerequisites: "K8s core objects" },
          { id: "dk-9", title: "Resource Management & HPA", level: "Advanced", whyLearn: "Improper resource requests/limits cause OOM kills and scheduling failures in production.", whatToLearn: "Resource requests vs limits, QoS classes (Guaranteed, Burstable, BestEffort), HorizontalPodAutoscaler, VerticalPodAutoscaler, node affinity, pod disruption budgets.", whereToLearn: "K8s resource management docs, K8s production best practices", handsOnTasks: "Set appropriate requests/limits for a Java app; configure HPA based on CPU and custom metrics; test disruption budgets.", achievements: "Configure a production workload with proper resources, autoscaling, and disruption budgets.", interviewQuestions: "What is the difference between requests and limits? What happens when a container hits its memory limit?", prerequisites: "Pods, Deployments" },
        ]
      },
      {
        id: "dk-projects",
        title: "Projects",
        items: [
          { id: "dk-proj-1", title: "Beginner: Containerize a Spring Boot App", level: "Beginner", whyLearn: "End-to-end containerization experience.", whatToLearn: "Dockerfile, Docker Compose, image optimization.", whereToLearn: "Build it yourself", handsOnTasks: "Containerize a Spring Boot app with multi-stage build; Compose with PostgreSQL; image under 120MB.", achievements: "Production-quality Docker setup with multi-stage build.", interviewQuestions: "How did you achieve your final image size? What layers does your image have?", prerequisites: "Docker basics" },
          { id: "dk-proj-2", title: "Intermediate: Deploy to K8s with Helm", level: "Intermediate", whyLearn: "Complete Kubernetes deployment experience.", whatToLearn: "K8s objects, Helm chart, HPA, Ingress, TLS, monitoring.", whereToLearn: "Build it yourself with kind/minikube", handsOnTasks: "Deploy Spring Boot to K8s: Helm chart, ConfigMap, Secret (external-secrets), Ingress TLS, HPA, PodDisruptionBudget, Prometheus metrics.", achievements: "Production K8s deployment with full operational tooling.", interviewQuestions: "Walk me through what happens when your pod gets OOMKilled.", prerequisites: "Docker, K8s basics, Helm" },
          { id: "dk-proj-3", title: "Production: GitOps Platform", level: "Expert", whyLearn: "GitOps is the production standard for K8s deployment automation.", whatToLearn: "ArgoCD, GitOps principles, multi-environment promotion, Helm charts, automated rollback.", whereToLearn: "Build it yourself with ArgoCD", handsOnTasks: "GitOps pipeline: Helm charts in Git, ArgoCD for sync, dev→staging→prod promotion, automated rollback on health check failure.", achievements: "Production GitOps platform with full audit trail and automated promotion.", interviewQuestions: "How does ArgoCD handle drift? What is your rollback strategy?", prerequisites: "All K8s" },
        ]
      }
    ]
  },
  {
    id: "aws",
    title: "AWS",
    icon: "☁️",
    color: "#f59e0b",
    topics: [
      {
        id: "aws-core",
        title: "Core AWS Services",
        items: [
          { id: "aws-1", title: "IAM (Identity & Access Management)", level: "Beginner", whyLearn: "IAM is the security backbone of AWS — misconfigured IAM is the #1 cause of AWS security breaches.", whatToLearn: "Users, groups, roles, policies (identity vs resource-based), principle of least privilege, instance profiles, STS assume-role, IAM conditions.", whereToLearn: "AWS IAM docs, AWS Security Best Practices, Cloud Guru IAM course", handsOnTasks: "Create a least-privilege IAM role for an EC2 instance; use AWS Policy Simulator; audit IAM roles for excessive permissions.", achievements: "Design IAM policies following least-privilege and explain assume-role to a junior engineer.", interviewQuestions: "What is the difference between IAM role and IAM user? How does cross-account access work?", prerequisites: "AWS basics" },
          { id: "aws-2", title: "EC2 & Auto Scaling", level: "Intermediate", whyLearn: "EC2 is the foundation of most AWS deployments — understanding it enables cost optimization and reliability.", whatToLearn: "Instance types (compute, memory, storage optimized), AMIs, security groups, key pairs, Auto Scaling Groups, Launch Templates, scaling policies (target tracking, step, scheduled).", whereToLearn: "AWS EC2 docs, AWS Well-Architected Framework", handsOnTasks: "Create an ASG with target tracking scaling; configure launch template with user data; test scale-in protection.", achievements: "Configure an Auto Scaling Group that responds to load within 2 minutes.", interviewQuestions: "When would you use Spot instances vs On-Demand? Target tracking vs step scaling — when to use each?", prerequisites: "IAM, Networking basics" },
          { id: "aws-3", title: "VPC & Networking", level: "Intermediate", whyLearn: "VPC is the network boundary of every AWS deployment — every architect must design VPCs correctly.", whatToLearn: "Subnets (public/private), route tables, Internet Gateway, NAT Gateway, Security Groups vs NACLs, VPC peering, Transit Gateway, PrivateLink.", whereToLearn: "AWS VPC docs, AWS Networking Fundamentals whitepaper", handsOnTasks: "Design a 3-tier VPC (public ALB, private app, private data); configure NAT Gateway; test NACLs vs Security Groups.", achievements: "Design and implement a production VPC architecture with proper network segmentation.", interviewQuestions: "Security Groups vs NACLs — key differences? When do you use VPC peering vs Transit Gateway?", prerequisites: "IAM, Networking basics" },
          { id: "aws-4", title: "RDS & Database Services", level: "Intermediate", whyLearn: "RDS manages database operations — understanding it prevents misconfigurations and enables proper HA design.", whatToLearn: "RDS Multi-AZ vs Read Replica, RDS Aurora (serverless, global database), parameter groups, automated backups, performance insights, RDS Proxy, Aurora vs RDS.", whereToLearn: "AWS RDS docs, AWS Aurora documentation", handsOnTasks: "Set up RDS Multi-AZ; add a read replica; configure RDS Proxy; analyze slow query logs in Performance Insights.", achievements: "Design an RDS architecture for a given RPO/RTO requirement.", interviewQuestions: "RDS Multi-AZ vs Read Replica — purpose difference? When would you use Aurora Serverless?", prerequisites: "VPC, Database Engineering" },
          { id: "aws-5", title: "S3 & Object Storage", level: "Beginner", whyLearn: "S3 is the most used AWS service — used for assets, backups, data lakes, and static sites.", whatToLearn: "Bucket policies, ACLs (avoid!), S3 storage classes (Standard, IA, Glacier), lifecycle policies, versioning, event notifications, pre-signed URLs, S3 Transfer Acceleration.", whereToLearn: "AWS S3 docs, AWS S3 Best Practices", handsOnTasks: "Configure lifecycle policy; generate pre-signed URL; set up S3 event to trigger Lambda; configure replication.", achievements: "Design a cost-optimized S3 architecture with appropriate storage class lifecycle.", interviewQuestions: "How do pre-signed URLs work? S3 consistency model (since 2020 strong consistency)? Glacier retrieval tiers?", prerequisites: "IAM" },
          { id: "aws-6", title: "Lambda & Serverless", level: "Intermediate", whyLearn: "Serverless reduces operational overhead for event-driven workloads — a critical AWS design pattern.", whatToLearn: "Lambda execution model (cold start, warm start), event sources, Lambda layers, provisioned concurrency, Lambda@Edge, Serverless Application Model (SAM), cost model.", whereToLearn: "AWS Lambda docs, Serverless Land, AWS SAM docs", handsOnTasks: "Build an event-driven image processing pipeline; measure cold start times; optimize with provisioned concurrency.", achievements: "Design a cost-effective serverless architecture and explain cold start mitigation.", interviewQuestions: "What causes cold starts? When would you avoid serverless? Lambda vs EC2 for long-running jobs?", prerequisites: "IAM, S3" },
          { id: "aws-7", title: "ECS & EKS", level: "Advanced", whyLearn: "Managed container orchestration on AWS — production Java applications run on ECS or EKS.", whatToLearn: "ECS (Fargate vs EC2 launch type), task definitions, ECS services, ALB integration, EKS managed node groups, Fargate for K8s, IRSA (IAM roles for service accounts).", whereToLearn: "AWS ECS docs, AWS EKS docs, AWS containers workshop", handsOnTasks: "Deploy a Spring Boot app on ECS Fargate; configure ALB target group; set up EKS with IRSA for S3 access.", achievements: "Choose between ECS and EKS for a given team/workload and deploy successfully.", interviewQuestions: "ECS vs EKS — when to use each? What is IRSA and why is it better than instance roles?", prerequisites: "Docker, K8s basics, VPC" },
        ]
      },
      {
        id: "aws-projects",
        title: "Projects",
        items: [
          { id: "aws-proj-1", title: "Beginner: Deploy 3-Tier App on AWS", level: "Intermediate", whyLearn: "Real AWS deployment experience with core services.", whatToLearn: "VPC, EC2/ECS, RDS, ALB, S3, IAM.", whereToLearn: "Build it yourself", handsOnTasks: "Deploy Spring Boot app: VPC, ECS Fargate, RDS PostgreSQL, ALB, S3 for assets, CloudWatch alarms.", achievements: "Production-grade AWS deployment with proper IAM and networking.", interviewQuestions: "How would you add a CDN to this architecture? How do you handle database migrations?", prerequisites: "AWS core services" },
          { id: "aws-proj-2", title: "Intermediate: Serverless Data Pipeline", level: "Intermediate", whyLearn: "Event-driven serverless architecture with production patterns.", whatToLearn: "S3 events, Lambda, SQS, DynamoDB, Step Functions.", whereToLearn: "Build it yourself", handsOnTasks: "Data pipeline: S3 upload → Lambda trigger → SQS fan-out → Lambda processors → DynamoDB with Step Functions orchestration.", achievements: "Serverless pipeline processing 10K events/min with observability.", interviewQuestions: "How do you handle Lambda failures in your pipeline? Cost comparison vs EC2?", prerequisites: "Lambda, S3, SQS, DynamoDB" },
          { id: "aws-proj-3", title: "Production: Multi-Region Active-Active", level: "Expert", whyLearn: "Multi-region architecture is the pinnacle of AWS design — required for 99.99%+ SLA.", whatToLearn: "Route53 latency routing, DynamoDB Global Tables, Aurora Global Database, CloudFront, cross-region replication.", whereToLearn: "Build it yourself, AWS Well-Architected disaster recovery whitepaper", handsOnTasks: "Active-active app: Route53 latency routing, DynamoDB Global Tables, ECS in 2 regions, ALB, CloudFront, automated failover.", achievements: "99.99% SLA multi-region architecture with <1 minute failover.", interviewQuestions: "How do you handle write conflicts in DynamoDB Global Tables? What is your RPO?", prerequisites: "All AWS" },
        ]
      }
    ]
  },
  {
    id: "cicd",
    title: "CI/CD",
    icon: "🔄",
    color: "#84cc16",
    topics: [
      {
        id: "cicd-core",
        title: "CI/CD Fundamentals",
        items: [
          { id: "cicd-1", title: "Continuous Integration Principles", level: "Beginner", whyLearn: "CI prevents integration hell — teams without CI ship slower and break production more often.", whatToLearn: "Trunk-based development vs feature branches, commit frequency, automated builds, test automation pyramid in CI, build isolation, artifact management.", whereToLearn: "Continuous Delivery book (Jez Humble), DORA research, ThoughtWorks CI guide", handsOnTasks: "Set up GitHub Actions CI for a Java project: compile, unit tests, integration tests, code coverage gate.", achievements: "Build a CI pipeline that prevents broken code from reaching main.", interviewQuestions: "What is trunk-based development? Why is CI different from just running tests in a pipeline?", prerequisites: "Git basics" },
          { id: "cicd-2", title: "GitHub Actions", level: "Intermediate", whyLearn: "GitHub Actions is the most widely used CI/CD platform — skills transfer to most tech companies.", whatToLearn: "Workflow syntax (on, jobs, steps), runners (ubuntu, self-hosted), secrets, environment protection rules, reusable workflows, matrix builds, artifacts.", whereToLearn: "GitHub Actions docs, GitHub Actions learning path", handsOnTasks: "Build a complete pipeline: CI (test, lint, build) → build Docker image → push to ECR → deploy to ECS using OIDC.", achievements: "Build a production GitHub Actions pipeline with OIDC-based AWS authentication.", interviewQuestions: "How do you securely pass secrets in GitHub Actions? GitHub Actions vs Jenkins — when to use each?", prerequisites: "CI Principles, Docker" },
          { id: "cicd-3", title: "Deployment Strategies", level: "Intermediate", whyLearn: "The deployment strategy determines blast radius of failures — choosing correctly prevents outages.", whatToLearn: "Blue-green deployment, canary releases, rolling updates, A/B testing deployment, feature flags, GitOps, deployment frequency vs MTTR trade-offs.", whereToLearn: "Continuous Delivery book, Netflix tech blog, LaunchDarkly feature flags guide", handsOnTasks: "Implement blue-green with AWS CodeDeploy; set up canary with 10% traffic split; add automated rollback on error rate.", achievements: "Implement a canary deployment with automated rollback based on error rate.", interviewQuestions: "Blue-green vs canary — when to use each? How do you handle database migrations in blue-green deployments?", prerequisites: "CI Principles, Docker, AWS/K8s" },
          { id: "cicd-4", title: "Infrastructure as Code (Terraform)", level: "Intermediate", whyLearn: "IaC is the standard for managing cloud infrastructure — handcrafted infrastructure doesn't scale.", whatToLearn: "Terraform HCL syntax, providers, state management (remote state with S3), modules, workspaces, import, terraform plan/apply/destroy, Terragrunt.", whereToLearn: "Terraform docs, Terraform: Up and Running book, Cloud Posse Terraform modules", handsOnTasks: "Write Terraform for a complete AWS 3-tier architecture; manage state in S3 with DynamoDB locking; create reusable modules.", achievements: "Build a complete cloud environment from scratch using Terraform with proper state management.", interviewQuestions: "How does Terraform state work? What happens during a terraform apply failure? Terraform vs CloudFormation?", prerequisites: "AWS core services" },
          { id: "cicd-5", title: "ArgoCD & GitOps", level: "Advanced", whyLearn: "GitOps is the Kubernetes deployment standard — ArgoCD automates the sync between Git and K8s state.", whatToLearn: "GitOps principles, ArgoCD architecture, App of Apps pattern, sync policies (automatic vs manual), health checks, Argo Rollouts for progressive delivery.", whereToLearn: "ArgoCD docs, OpenGitOps specification, Argo Rollouts docs", handsOnTasks: "Set up ArgoCD; implement App of Apps for multi-environment management; add Argo Rollouts canary strategy.", achievements: "Production GitOps platform with progressive delivery and automated rollback.", interviewQuestions: "How does ArgoCD handle drift? App of Apps vs ApplicationSet? How do you handle secrets in GitOps?", prerequisites: "Kubernetes, Helm, CI Principles" },
        ]
      },
      {
        id: "cicd-projects",
        title: "Projects",
        items: [
          { id: "cicd-proj-1", title: "Beginner: GitHub Actions Java Pipeline", level: "Beginner", whyLearn: "First complete CI/CD pipeline from scratch.", whatToLearn: "GitHub Actions, Maven, Docker, code quality gates.", whereToLearn: "Build it yourself", handsOnTasks: "Pipeline: Maven build → JUnit → JaCoCo coverage gate (80%) → Docker build → push to GHCR.", achievements: "Complete CI pipeline with quality gates.", interviewQuestions: "What gates does your pipeline enforce? How long does it take to run?", prerequisites: "Git, Java, Docker" },
          { id: "cicd-proj-2", title: "Intermediate: Full CD to AWS", level: "Intermediate", whyLearn: "End-to-end CI/CD from commit to production.", whatToLearn: "GitHub Actions, Terraform, ECS, blue-green deployment.", whereToLearn: "Build it yourself", handsOnTasks: "CI/CD: GitHub Actions → Terraform plan/apply → ECR push → ECS blue-green deploy with automated rollback.", achievements: "Production CI/CD pipeline with zero-downtime deployments.", interviewQuestions: "How do you handle a failed Terraform apply? What is your rollback SLA?", prerequisites: "GitHub Actions, Terraform, AWS" },
          { id: "cicd-proj-3", title: "Production: GitOps Platform with Progressive Delivery", level: "Expert", whyLearn: "Enterprise GitOps with canary releases and full observability.", whatToLearn: "ArgoCD, Argo Rollouts, Prometheus metrics-based rollback, multi-environment promotion.", whereToLearn: "Build it yourself", handsOnTasks: "GitOps platform: ArgoCD for sync, Argo Rollouts canary (5%→25%→100%), automatic rollback on P99 latency increase, environment promotion gates.", achievements: "Production progressive delivery platform with metric-based rollback.", interviewQuestions: "How do you define your rollback metrics? What is your promotion criteria?", prerequisites: "All CI/CD, K8s, Observability" },
        ]
      }
    ]
  },
  {
    id: "observability",
    title: "Observability",
    icon: "👁️",
    color: "#d946ef",
    topics: [
      {
        id: "obs-pillars",
        title: "Three Pillars",
        items: [
          { id: "obs-1", title: "Metrics & Prometheus", level: "Intermediate", whyLearn: "Metrics tell you if something is wrong — Prometheus is the industry standard for metrics collection.", whatToLearn: "Counter, Gauge, Histogram, Summary metric types, PromQL basics, recording rules, alerting rules, Prometheus scraping model, remote_write, Micrometer for Java.", whereToLearn: "Prometheus docs, Grafana dashboards, Prometheus: Up and Running book", handsOnTasks: "Instrument a Spring Boot app with Micrometer; write PromQL for P99 latency; create Grafana dashboard; configure alerts.", achievements: "Instrument an application end-to-end and write meaningful SLO-based alerts.", interviewQuestions: "What is the difference between Counter and Gauge? What is a recording rule? P99 vs P95 — when does it matter?", prerequisites: "Backend basics" },
          { id: "obs-2", title: "Logging with ELK/Loki", level: "Intermediate", whyLearn: "Structured logs enable fast root cause analysis — unstructured logs are a production nightmare.", whatToLearn: "Structured logging (JSON), log levels, MDC (Mapped Diagnostic Context), correlation IDs, Elasticsearch/Loki for storage, Logstash/Promtail for collection, Kibana/Grafana for visualization, log sampling.", whereToLearn: "ELK Stack docs, Grafana Loki docs, Logback configuration guide", handsOnTasks: "Add correlation ID propagation to a Spring Boot app; set up Loki with Grafana; write LogQL queries for error analysis.", achievements: "Trace a request across multiple services using correlation IDs in centralized logs.", interviewQuestions: "Why structured logging over unstructured? What is MDC? How do you handle log sampling at high volume?", prerequisites: "Backend basics" },
          { id: "obs-3", title: "Distributed Tracing (Jaeger/Zipkin)", level: "Advanced", whyLearn: "Traces show you where time is spent across service calls — essential for microservices debugging.", whatToLearn: "Trace, span, parent-child relationships, sampling strategies, OpenTelemetry (OTEL), trace propagation (W3C Trace Context), tail-based vs head-based sampling, Jaeger/Zipkin.", whereToLearn: "OpenTelemetry docs, Jaeger docs, Distributed Systems Observability book (Cindy Sridharan)", handsOnTasks: "Instrument Spring Boot microservices with OTEL; view traces in Jaeger; implement tail-based sampling; find latency hotspot.", achievements: "Set up distributed tracing across 3+ services and identify latency bottlenecks from traces.", interviewQuestions: "Head-based vs tail-based sampling — trade-offs? How does trace context propagation work across service boundaries?", prerequisites: "Metrics, Logging" },
          { id: "obs-4", title: "SLOs, SLIs, SLAs & Error Budgets", level: "Advanced", whyLearn: "SLOs are how Site Reliability Engineering makes reliability decisions — every senior engineer must understand them.", whatToLearn: "SLI definition (availability, latency, throughput, error rate), SLO target setting, error budget calculation and burn rate alerts, SLA legal vs technical distinction, SLO-based alerting.", whereToLearn: "SRE Book (Google), Implementing Service Level Objectives book (Alex Hidalgo)", handsOnTasks: "Define SLOs for a service; implement error budget burn rate alert in Prometheus; build SLO dashboard in Grafana.", achievements: "Define SLOs and error budget policies for a production service.", interviewQuestions: "What is an error budget? How does burn rate alerting work? SLO vs SLA — the difference?", prerequisites: "Metrics, Prometheus" },
          { id: "obs-5", title: "Grafana Dashboards & Alerting", level: "Intermediate", whyLearn: "Grafana is the universal visualization layer — every operations team uses it.", whatToLearn: "Dashboard panels (graph, stat, table, heatmap), variables and templates, Grafana Alerting (unified alerting), alert routing, on-call integration (PagerDuty, OpsGenie), dashboard-as-code (Grafonnet).", whereToLearn: "Grafana docs, Grafana Labs tutorials", handsOnTasks: "Build a service health dashboard; implement multi-window burn rate alerts; export dashboards as code.", achievements: "Build a production-quality service dashboard and alert configuration.", interviewQuestions: "How do you avoid alert fatigue? What is a multi-burn-rate alert? Dashboard sprawl — how do you manage it?", prerequisites: "Metrics, Prometheus" },
        ]
      },
      {
        id: "obs-projects",
        title: "Projects",
        items: [
          { id: "obs-proj-1", title: "Beginner: Service Observability Stack", level: "Intermediate", whyLearn: "Full observability for a single service.", whatToLearn: "Prometheus, Grafana, Loki, structured logging, Micrometer.", whereToLearn: "Build it yourself", handsOnTasks: "Docker Compose: Spring Boot + Prometheus + Grafana + Loki + Promtail with a complete service health dashboard.", achievements: "Full local observability stack with metrics, logs, and alerts.", interviewQuestions: "What SLIs are most important for your service? How did you choose alert thresholds?", prerequisites: "Observability basics" },
          { id: "obs-proj-2", title: "Intermediate: Distributed Tracing Platform", level: "Intermediate", whyLearn: "Tracing across multiple services with sampling and correlation.", whatToLearn: "OpenTelemetry, Jaeger, trace propagation, sampling strategies.", whereToLearn: "Build it yourself", handsOnTasks: "3-service system with OTEL instrumentation, Jaeger backend, tail-based sampling, Grafana trace-to-log correlation.", achievements: "End-to-end distributed tracing with log correlation and trace sampling.", interviewQuestions: "How did you set your sampling rate? How do you find the slowest traces?", prerequisites: "Observability stack, Microservices" },
          { id: "obs-proj-3", title: "Production: SLO-Based Alerting Platform", level: "Expert", whyLearn: "SRE-grade observability with error budgets and automated responses.", whatToLearn: "SLO/SLI/error budget, multi-window burn rate alerts, PagerDuty integration, automated runbooks.", whereToLearn: "Build it yourself, reference Google SRE Book Chapter 5", handsOnTasks: "SLO platform: Prometheus recording rules, multi-window burn rate alerts, PagerDuty routing, automated runbooks in Grafana Oncall.", achievements: "Production SLO management platform with automated escalation.", interviewQuestions: "Walk me through an alert firing and the full on-call response process.", prerequisites: "All observability" },
        ]
      }
    ]
  },
  {
    id: "kafka",
    title: "Kafka & Event Streaming",
    icon: "⚡",
    color: "#7c3aed",
    topics: [
      {
        id: "kafka-core",
        title: "Kafka Core",
        items: [
          { id: "kfk-1", title: "Kafka Architecture", level: "Intermediate", whyLearn: "Kafka is the backbone of event-driven architectures — used by 80% of Fortune 100 companies.", whatToLearn: "Brokers, topics, partitions, replicas, leaders/followers, Zookeeper vs KRaft, producer/consumer model, Kafka Controller, Log Segments.", whereToLearn: "Kafka: The Definitive Guide, Confluent Developer docs", handsOnTasks: "Set up a Kafka cluster; inspect partition leader/follower assignment; observe controller election.", achievements: "Explain Kafka's architecture and why it is highly available and fault-tolerant.", interviewQuestions: "How does Kafka achieve fault tolerance? What is the role of the controller? KRaft vs Zookeeper?", prerequisites: "Distributed systems basics" },
          { id: "kfk-2", title: "Producers & Delivery Semantics", level: "Advanced", whyLearn: "Producer configuration determines exactly-once vs at-least-once — wrong config causes duplicate or lost messages.", whatToLearn: "Acks (0, 1, all), idempotent producer, transactions, batching, compression, linger.ms, partitioning strategies (key-based, round-robin, sticky).", whereToLearn: "Kafka Definitive Guide Chapter 3, Confluent developer docs", handsOnTasks: "Test ack=0 vs ack=all under network failure; measure throughput impact of idempotent producer.", achievements: "Configure producer for a given durability/throughput requirement and explain the tradeoffs.", interviewQuestions: "What does acks=all guarantee? How does Kafka achieve exactly-once delivery? What is the idempotent producer?", prerequisites: "Kafka Architecture" },
          { id: "kfk-3", title: "Consumer Groups & Offset Management", level: "Advanced", whyLearn: "Consumer groups enable parallel consumption — offset management determines reprocessing behavior.", whatToLearn: "Consumer group protocol, partition assignment (range, round-robin, sticky), rebalancing, offset commit strategies (auto vs manual), at-least-once consumption, consumer lag.", whereToLearn: "Kafka Definitive Guide Chapter 4, Confluent Kafka consumer docs", handsOnTasks: "Add/remove consumers and observe rebalancing; implement manual offset commit; monitor consumer lag with kafka-consumer-groups.", achievements: "Configure consumers for idempotent at-least-once consumption and monitor lag.", interviewQuestions: "What happens during a consumer rebalance? Why is auto-commit dangerous? How do you monitor consumer lag?", prerequisites: "Kafka Architecture" },
          { id: "kfk-4", title: "Kafka Streams & ksqlDB", level: "Advanced", whyLearn: "Kafka Streams enables stream processing without a separate cluster — ksqlDB makes it SQL-accessible.", whatToLearn: "KStream vs KTable, stateful operations (aggregations, joins), state stores, windowing (tumbling, hopping, session), Kafka Streams topology, ksqlDB for stream processing.", whereToLearn: "Kafka Streams in Action book, Confluent ksqlDB docs", handsOnTasks: "Implement a real-time order analytics stream with Kafka Streams; migrate to ksqlDB for the same query.", achievements: "Build a stateful stream processing application with windowed aggregations.", interviewQuestions: "KStream vs KTable — when to use each? How does Kafka Streams handle failure and state recovery?", prerequisites: "Kafka core" },
          { id: "kfk-5", title: "Schema Registry & Avro", level: "Intermediate", whyLearn: "Schema evolution without breaking consumers is the hardest Kafka operational challenge — Schema Registry solves it.", whatToLearn: "Avro schema definition, Schema Registry API, compatibility modes (backward, forward, full), schema evolution best practices, Confluent Schema Registry vs Apicurio.", whereToLearn: "Confluent Schema Registry docs, Avro specification", handsOnTasks: "Publish Avro messages with Schema Registry; perform a backward-compatible schema evolution; test a breaking change.", achievements: "Evolve a message schema without breaking existing consumers using backward compatibility.", interviewQuestions: "What is backward compatibility in Avro? What happens when you add a required field without a default?", prerequisites: "Kafka producers, Avro basics" },
        ]
      },
      {
        id: "kafka-projects",
        title: "Projects",
        items: [
          { id: "kfk-proj-1", title: "Beginner: Event Log Pipeline", level: "Intermediate", whyLearn: "First Kafka producer-consumer pipeline.", whatToLearn: "Kafka producer/consumer, JSON messages, consumer groups.", whereToLearn: "Build it yourself", handsOnTasks: "Event log pipeline: app → Kafka → consumer group → PostgreSQL with exactly-at-least-once semantics.", achievements: "Working Kafka pipeline with idempotent consumption.", interviewQuestions: "How do you prevent duplicate events in your consumer?", prerequisites: "Kafka basics" },
          { id: "kfk-proj-2", title: "Intermediate: Real-Time Analytics with Kafka Streams", level: "Advanced", whyLearn: "Stateful stream processing for real-time dashboards.", whatToLearn: "Kafka Streams, windowing, KTable, state stores, Grafana.", whereToLearn: "Build it yourself", handsOnTasks: "E-commerce analytics: order events → Kafka Streams windowed aggregations → metrics API → Grafana real-time dashboard.", achievements: "Real-time analytics system processing 10K events/sec.", interviewQuestions: "How do you handle late-arriving events in your windowed aggregation?", prerequisites: "Kafka core, Kafka Streams" },
          { id: "kfk-proj-3", title: "Production: Event-Driven Microservices Platform", level: "Expert", whyLearn: "Production Kafka platform with schema registry, monitoring, and exactly-once semantics.", whatToLearn: "Exactly-once transactions, Schema Registry, Kafka MirrorMaker 2, consumer lag alerting.", whereToLearn: "Build it yourself, reference Confluent Platform architecture", handsOnTasks: "5-service platform using Kafka for all async communication: Avro+Schema Registry, exactly-once transactions, MirrorMaker2 cross-region, lag alerting.", achievements: "Production Kafka platform with exactly-once semantics and full observability.", interviewQuestions: "How do Kafka transactions work? What are the performance costs of exactly-once?", prerequisites: "All Kafka" },
        ]
      }
    ]
  },
  {
    id: "microservices",
    title: "Microservices",
    icon: "🔗",
    color: "#6366f1",
    topics: [
      {
        id: "ms-patterns",
        title: "Microservices Patterns",
        items: [
          { id: "ms-1", title: "Service Decomposition Strategies", level: "Advanced", whyLearn: "Wrong decomposition creates distributed monolith — correct decomposition is the hardest part of microservices.", whatToLearn: "Decomposition by business capability, Domain-Driven Design subdomains, Strangler Fig pattern, Anti-corruption layer, service granularity guidelines, when NOT to use microservices.", whereToLearn: "Building Microservices (Sam Newman), Microservices Patterns (Chris Richardson)", handsOnTasks: "Take a monolith and apply DDD context mapping; identify bounded contexts; design the decomposition roadmap.", achievements: "Apply context mapping to identify bounded contexts and propose a microservices decomposition.", interviewQuestions: "How do you decide service boundaries? What is the strangler fig pattern? Signs you have a distributed monolith?", prerequisites: "DDD basics, System Design" },
          { id: "ms-2", title: "Service Mesh (Istio/Linkerd)", level: "Expert", whyLearn: "Service mesh moves cross-cutting concerns (mTLS, tracing, retries) out of application code.", whatToLearn: "Sidecar proxy (Envoy), data plane vs control plane, mTLS, traffic management (retries, circuit breaking, canary), observability (distributed tracing), Istio vs Linkerd.", whereToLearn: "Istio docs, Linkerd docs, Istio in Action book", handsOnTasks: "Install Istio; configure mTLS between services; set up traffic splitting for canary; observe Kiali topology.", achievements: "Deploy Istio and configure mTLS, circuit breaking, and distributed tracing for a microservices cluster.", interviewQuestions: "What problem does a service mesh solve that you can't solve in application code? Istio vs Linkerd — trade-offs?", prerequisites: "Kubernetes, Networking" },
          { id: "ms-3", title: "API Gateway Pattern", level: "Intermediate", whyLearn: "API gateway is the entry point for all client requests — it handles cross-cutting concerns at the edge.", whatToLearn: "API gateway vs reverse proxy, authentication at gateway, rate limiting, request routing, aggregation, BFF (Backend for Frontend) pattern, Spring Cloud Gateway, Kong, AWS API Gateway.", whereToLearn: "Microservices Patterns Chapter 8, Spring Cloud Gateway docs, Kong docs", handsOnTasks: "Set up Spring Cloud Gateway; add JWT validation, rate limiting, and circuit breaking at the gateway level.", achievements: "Deploy an API gateway with authentication, rate limiting, and circuit breaking for a microservices cluster.", interviewQuestions: "What is the BFF pattern and when do you use it? API gateway vs service mesh — overlap?", prerequisites: "REST, Security, Kubernetes" },
          { id: "ms-4", title: "Inter-Service Communication", level: "Advanced", whyLearn: "Communication patterns determine coupling, reliability, and performance of a microservices system.", whatToLearn: "Synchronous (REST, gRPC) vs asynchronous (Kafka, RabbitMQ) communication, when to choose each, choreography vs orchestration, outbox pattern.", whereToLearn: "Microservices Patterns Chapter 3, Building Microservices", handsOnTasks: "Implement the outbox pattern for reliable event publishing; compare REST vs gRPC for internal calls; implement saga choreography.", achievements: "Design communication patterns for a microservices system and justify synchronous vs async choices.", interviewQuestions: "When do you use synchronous vs async communication? What is the outbox pattern?", prerequisites: "REST, Kafka, gRPC" },
          { id: "ms-5", title: "Observability in Microservices", level: "Advanced", whyLearn: "Without observability, debugging a microservices system is nearly impossible in production.", whatToLearn: "Correlation ID propagation, distributed tracing (OTEL), structured logging, service-level dashboards, dependency topology, alert routing per service.", whereToLearn: "Distributed Systems Observability book, Honeycomb.io blog", handsOnTasks: "Add correlation ID middleware to 3 services; trace a request from API gateway through 5 services; identify the slow hop.", achievements: "Implement full observability for a microservices system and demonstrate fault diagnosis.", interviewQuestions: "How do you trace a failed request through 10 microservices? What is the difference between monitoring and observability?", prerequisites: "Observability basics, Microservices" },
        ]
      },
      {
        id: "ms-projects",
        title: "Projects",
        items: [
          { id: "ms-proj-1", title: "Beginner: Monolith to Microservices", level: "Intermediate", whyLearn: "Real decomposition experience using strangler fig.", whatToLearn: "Strangler fig, service extraction, API design, shared database decomposition.", whereToLearn: "Build it yourself", handsOnTasks: "Extract User and Product services from a monolith using strangler fig, maintaining data consistency during migration.", achievements: "Documented migration playbook with working microservices.", interviewQuestions: "What data consistency issues did you encounter during extraction?", prerequisites: "Microservices basics" },
          { id: "ms-proj-2", title: "Intermediate: Event-Driven Microservices with Saga", level: "Advanced", whyLearn: "Saga pattern for distributed transactions across services.", whatToLearn: "Saga orchestration, compensation, event sourcing, outbox pattern.", whereToLearn: "Build it yourself", handsOnTasks: "Order saga: Order → Payment → Inventory → Shipping with compensation on each step failure, using Kafka + outbox pattern.", achievements: "Working saga with full compensation logic and observability.", interviewQuestions: "How does your saga handle partial failures? How do you test compensation logic?", prerequisites: "Kafka, Microservices patterns" },
          { id: "ms-proj-3", title: "Production: Full Microservices Platform", level: "Expert", whyLearn: "Complete production microservices with all cross-cutting concerns.", whatToLearn: "Service mesh, API gateway, GitOps, observability, circuit breakers, secrets management.", whereToLearn: "Build it yourself", handsOnTasks: "5-service platform: Istio service mesh, Spring Cloud Gateway, ArgoCD GitOps, OTEL tracing, SLO-based alerts, Vault secrets.", achievements: "Production microservices platform with full operational runbook.", interviewQuestions: "Walk me through deploying a new service to your platform. What guardrails are in place?", prerequisites: "All microservices, K8s, Observability" },
        ]
      }
    ]
  },
  {
    id: "security",
    title: "Security",
    icon: "🔒",
    color: "#dc2626",
    topics: [
      {
        id: "sec-basics",
        title: "Application Security",
        items: [
          { id: "sec-1", title: "OWASP Top 10", level: "Intermediate", whyLearn: "OWASP Top 10 represents the most critical security risks — every developer must know them.", whatToLearn: "Injection (SQL, NoSQL, OS), Broken Authentication, XSS, IDOR, Security Misconfiguration, Sensitive Data Exposure, XML External Entity, SSRF, using components with known vulnerabilities.", whereToLearn: "OWASP Top 10 project, PortSwigger Web Security Academy", handsOnTasks: "Complete OWASP WebGoat challenges; find and fix SQL injection and XSS in a demo app; run OWASP ZAP scan.", achievements: "Identify and remediate all OWASP Top 10 vulnerabilities in a codebase.", interviewQuestions: "How would you prevent SQL injection? What is SSRF? How do you mitigate IDOR?", prerequisites: "Backend basics" },
          { id: "sec-2", title: "Authentication & JWT", level: "Intermediate", whyLearn: "Authentication is the first line of defense — JWTs are used in most modern APIs.", whatToLearn: "JWT structure (header.payload.signature), signing algorithms (HS256 vs RS256), token expiry, refresh tokens, token storage (cookie vs localStorage security), JWT pitfalls (none algorithm, algorithm confusion).", whereToLearn: "JWT.io, Auth0 docs, PortSwigger JWT labs", handsOnTasks: "Implement JWT auth with RS256; set up refresh token rotation; exploit JWT vulnerabilities in PortSwigger labs.", achievements: "Implement JWT authentication correctly and identify common JWT attack vectors.", interviewQuestions: "HS256 vs RS256 — when to use each? What is the algorithm confusion attack? Where should you store JWTs?", prerequisites: "HTTP, Cryptography basics" },
          { id: "sec-3", title: "OAuth2 & OpenID Connect", level: "Advanced", whyLearn: "OAuth2 is the industry standard for delegated authorization — essential for any system with third-party integrations.", whatToLearn: "OAuth2 flows (Authorization Code + PKCE, Client Credentials, Device Code), OIDC (identity layer on OAuth2), access token vs ID token, scopes, token introspection, JWKS endpoint.", whereToLearn: "OAuth2 specification (RFC 6749), Auth0 docs, Okta developer docs", handsOnTasks: "Implement OAuth2 Authorization Code + PKCE for a mobile app; set up Keycloak as identity provider; secure a Spring Boot resource server.", achievements: "Implement OAuth2 Authorization Code flow and explain each step to a non-technical stakeholder.", interviewQuestions: "Why is PKCE needed for public clients? Difference between access token and ID token? Client Credentials flow use case?", prerequisites: "JWT, HTTP" },
          { id: "sec-4", title: "Cryptography Fundamentals", level: "Advanced", whyLearn: "Misusing cryptography is worse than not using it — understanding the basics prevents catastrophic mistakes.", whatToLearn: "Symmetric (AES-256-GCM) vs asymmetric (RSA, ECDSA) encryption, hashing (SHA-256, bcrypt, Argon2), digital signatures, TLS handshake, certificate pinning, key management.", whereToLearn: "Serious Cryptography book (Jean-Philippe Aumasson), Crypto101.io", handsOnTasks: "Implement password hashing with Argon2; sign and verify documents with RSA; trace a TLS handshake in Wireshark.", achievements: "Choose appropriate cryptographic primitives and implement them safely.", interviewQuestions: "Why is MD5 insecure for passwords? Why bcrypt over SHA-256 for passwords? How does TLS work?", prerequisites: "Security basics" },
        ]
      },
      {
        id: "sec-projects",
        title: "Projects",
        items: [
          { id: "sec-proj-1", title: "Beginner: Secure REST API Audit", level: "Intermediate", whyLearn: "Apply security knowledge to find and fix vulnerabilities.", whatToLearn: "OWASP Top 10, static analysis, input validation, security headers.", whereToLearn: "Build it yourself", handsOnTasks: "Security audit of an intentionally vulnerable REST API: find all OWASP Top 10 issues, document, and fix each.", achievements: "Security audit report with before/after code and test cases.", interviewQuestions: "Walk me through the most critical vulnerability you found and how you fixed it.", prerequisites: "OWASP, Security basics" },
          { id: "sec-proj-2", title: "Intermediate: Zero-Trust API Security", level: "Advanced", whyLearn: "Production security with mTLS, JWT, and RBAC.", whatToLearn: "mTLS, JWT with RS256, RBAC, rate limiting, security scanning.", whereToLearn: "Build it yourself", handsOnTasks: "API secured with mTLS between services, OAuth2+OIDC with Keycloak, RBAC, rate limiting, SAST with Semgrep.", achievements: "Zero-trust API security implementation with documented threat model.", interviewQuestions: "Walk me through your threat model. How does mTLS prevent MITM attacks?", prerequisites: "All security" },
          { id: "sec-proj-3", title: "Production: Supply Chain Security Pipeline", level: "Expert", whyLearn: "Modern applications need automated security scanning in CI/CD.", whatToLearn: "SBOM, SCA, SAST, DAST, container scanning, secrets scanning, policy as code.", whereToLearn: "Build it yourself, reference SLSA framework", handsOnTasks: "Security pipeline: Syft SBOM generation, Grype dependency scan, Semgrep SAST, OWASP ZAP DAST, cosign image signing, OPA policy gates.", achievements: "SLSA Level 2 compliant build pipeline with automated security gates.", interviewQuestions: "What is an SBOM? How do you handle a critical CVE found in production?", prerequisites: "All security, CI/CD" },
        ]
      }
    ]
  },
  {
    id: "testing",
    title: "Testing",
    icon: "✅",
    color: "#059669",
    topics: [
      {
        id: "test-pyramid",
        title: "Testing Pyramid",
        items: [
          { id: "test-1", title: "Unit Testing (JUnit 5, Mockito)", level: "Beginner", whyLearn: "Unit tests are the fastest feedback loop — professional code has comprehensive unit tests.", whatToLearn: "JUnit 5 lifecycle, assertions (assertj), parameterized tests, Mockito (mock, stub, verify, spy, ArgumentCaptor), test naming conventions, FIRST principles (Fast, Isolated, Repeatable, Self-validating, Timely).", whereToLearn: "Effective Software Testing (Maurício Aniche), Pragmatic Unit Testing", handsOnTasks: "Achieve 90% unit test coverage for a domain model; write parameterized tests; test a service with 5 dependencies mocked.", achievements: "Write clean, readable unit tests with good naming and appropriate assertions.", interviewQuestions: "What makes a good unit test? When do you use a spy vs a mock? What is the problem with testing private methods?", prerequisites: "Java basics" },
          { id: "test-2", title: "Integration Testing", level: "Intermediate", whyLearn: "Integration tests verify that components work together — unit tests can't catch integration bugs.", whatToLearn: "TestContainers (real DB in tests), @DataJpaTest, @WebMvcTest, MockMvc, Rest Assured, test data management, database migration in tests, test isolation.", whereToLearn: "TestContainers docs, Spring Boot Testing docs, Effective Software Testing", handsOnTasks: "Write integration tests for a REST API using RestAssured + TestContainers; test database operations with real PostgreSQL.", achievements: "Write integration tests that catch real integration issues without environment dependencies.", interviewQuestions: "TestContainers vs H2 for database tests — trade-offs? How do you manage test data between tests?", prerequisites: "Unit Testing, Spring Boot" },
          { id: "test-3", title: "Contract Testing (Pact)", level: "Advanced", whyLearn: "Contract tests prevent API breaking changes from reaching production — essential in microservices.", whatToLearn: "Consumer-driven contract testing, Pact (consumer side), Pact Broker, provider verification, how it prevents integration regressions.", whereToLearn: "Pact.io documentation, Building Microservices chapter on testing", handsOnTasks: "Write Pact consumer test for an HTTP client; publish to Pact Broker; run provider verification in CI.", achievements: "Implement consumer-driven contract tests between two services.", interviewQuestions: "What problem does contract testing solve that integration testing doesn't? How does Pact work in CI?", prerequisites: "Integration Testing, REST" },
          { id: "test-4", title: "Performance & Load Testing (k6/Gatling)", level: "Advanced", whyLearn: "Performance regressions go to production undetected without load testing — k6 and Gatling are the modern tools.", whatToLearn: "Latency vs throughput vs concurrency, load test design (ramp up, sustain, ramp down), scenarios, virtual users, p50/p95/p99 analysis, bottleneck identification, k6 vs Gatling.", whereToLearn: "k6 docs, Gatling Academy, Load Testing Best Practices", handsOnTasks: "Load test a REST API; find the breaking point; use profiles to simulate realistic user behavior; analyze results.", achievements: "Design and run a load test that identifies performance regressions before production.", interviewQuestions: "What is the difference between load, stress, and spike testing? How do you interpret a bimodal latency distribution?", prerequisites: "Backend basics" },
          { id: "test-5", title: "Test-Driven Development (TDD)", level: "Intermediate", whyLearn: "TDD produces better designs and higher coverage — it is a professional engineering practice.", whatToLearn: "Red-Green-Refactor cycle, TDD vs test-first vs test-after, Detroit vs London school, when TDD hinders progress, TDD for external dependencies.", whereToLearn: "TDD by Example (Kent Beck), Growing Object-Oriented Software Guided by Tests", handsOnTasks: "Implement a shopping cart from scratch using strict TDD; compare the resulting design to a non-TDD implementation.", achievements: "Apply TDD to build a feature end-to-end and explain the design benefits.", interviewQuestions: "How does TDD affect design? What is the difference between the Detroit and London schools of TDD?", prerequisites: "Unit Testing" },
        ]
      },
      {
        id: "test-projects",
        title: "Projects",
        items: [
          { id: "test-proj-1", title: "Beginner: Full Test Coverage for Domain Model", level: "Beginner", whyLearn: "Comprehensive unit testing of real domain logic.", whatToLearn: "JUnit 5, Mockito, assertj, parameterized tests, mutation testing.", whereToLearn: "Build it yourself", handsOnTasks: "Unit test a complete domain model (e-commerce) with 95% mutation score using PIT mutation testing.", achievements: "95% mutation-tested domain model with readable tests.", interviewQuestions: "What is mutation testing? Why is 95% mutation score better than 95% line coverage?", prerequisites: "Unit testing" },
          { id: "test-proj-2", title: "Intermediate: Testing Pyramid for REST API", level: "Intermediate", whyLearn: "Complete test pyramid from unit to E2E.", whatToLearn: "Unit tests, integration tests (TestContainers), contract tests (Pact), E2E tests.", whereToLearn: "Build it yourself", handsOnTasks: "REST API with pyramid: unit (Mockito) → integration (TestContainers) → contract (Pact) → E2E (REST Assured) with CI gates.", achievements: "Full test pyramid with documented coverage strategy and CI enforcement.", interviewQuestions: "What is your test coverage strategy? How do you prevent slow integration tests from blocking developers?", prerequisites: "All testing" },
          { id: "test-proj-3", title: "Production: Performance SLO Enforcement in CI", level: "Expert", whyLearn: "Automated performance regression prevention in CI/CD.", whatToLearn: "k6, baseline SLO, CI integration, statistical significance, regressions.", whereToLearn: "Build it yourself", handsOnTasks: "k6 performance suite running in CI: baseline capture, regression detection (P99 +10% = fail), Grafana dashboard, automated PR annotation.", achievements: "Performance testing enforcing SLOs in CI with automatic PR failure on regression.", interviewQuestions: "How do you handle test environment variability making your performance tests flaky?", prerequisites: "All testing, CI/CD" },
        ]
      }
    ]
  },
  {
    id: "linux-networking",
    title: "Linux & Networking",
    icon: "🐧",
    color: "#f59e0b",
    topics: [
      {
        id: "ln-linux",
        title: "Linux",
        items: [
          { id: "ln-1", title: "Linux System Fundamentals", level: "Beginner", whyLearn: "Every backend server runs Linux — not knowing Linux is a productivity killer in production.", whatToLearn: "File system hierarchy, permissions (chmod, chown), users/groups, processes (ps, top, htop), signals, systemd, daemons, cron jobs.", whereToLearn: "The Linux Command Line book, Linux Journey, LPIC-1 curriculum", handsOnTasks: "Navigate and manage files; set up a cron job; manage processes; configure a systemd service.", achievements: "Comfortable performing any common Linux administration task from the command line.", interviewQuestions: "What is the difference between a process and a thread in Linux? How do you kill a process by name? What does chmod 755 mean?", prerequisites: "None" },
          { id: "ln-2", title: "Shell Scripting (Bash)", level: "Intermediate", whyLearn: "Bash scripting automates repetitive tasks — a backend engineer without bash skills wastes hours.", whatToLearn: "Variables, conditionals, loops, functions, exit codes, pipelines, here documents, trap (signal handling), bash one-liners (awk, sed, grep, xargs, find).", whereToLearn: "The Linux Command Line, bash.academy, shellcheck.net for linting", handsOnTasks: "Write a deployment script; automate log rotation; parse access logs with awk/sed; write an idempotent setup script.", achievements: "Write production-grade bash scripts with proper error handling and idempotency.", interviewQuestions: "What is the difference between $() and backticks? How do you handle errors in bash? What does set -euo pipefail do?", prerequisites: "Linux basics" },
          { id: "ln-3", title: "Linux Performance Tools", level: "Advanced", whyLearn: "When production systems are slow, performance tools tell you why — without them you're guessing.", whatToLearn: "CPU analysis (top, mpstat, perf, flame graphs), memory (free, vmstat, /proc/meminfo, pmap), I/O (iostat, iotop, sar), network (ss, netstat, tcpdump, iperf), strace, ltrace.", whereToLearn: "Systems Performance book (Brendan Gregg), BPF Performance Tools book", handsOnTasks: "Generate CPU flame graph for a Java app; diagnose disk I/O bottleneck with iostat; trace system calls with strace.", achievements: "Diagnose CPU, memory, and I/O bottlenecks in a production system using CLI tools.", interviewQuestions: "How would you diagnose a sudden CPU spike in production? What does a flame graph show?", prerequisites: "Linux basics" },
        ]
      },
      {
        id: "ln-networking",
        title: "Networking",
        items: [
          { id: "ln-4", title: "TCP/IP Stack", level: "Intermediate", whyLearn: "TCP underpins every network application — deep knowledge prevents and diagnoses production network issues.", whatToLearn: "TCP 3-way handshake, 4-way close, flow control (sliding window), congestion control (CUBIC, BBR), TIME_WAIT, connection states, TCP_NODELAY, SO_REUSEADDR.", whereToLearn: "TCP/IP Illustrated (Stevens), Beej's Guide to Network Programming", handsOnTasks: "Capture and analyze a TCP connection with Wireshark; reproduce TIME_WAIT accumulation; tune TCP for high throughput.", achievements: "Diagnose TCP connection issues and tune TCP parameters for a given workload.", interviewQuestions: "What is TIME_WAIT and why does it exist? What is the difference between flow control and congestion control?", prerequisites: "Networking basics" },
          { id: "ln-5", title: "HTTP/HTTPS & HTTP/2", level: "Intermediate", whyLearn: "HTTP is the protocol of the web — deep knowledge is required for performance optimization and debugging.", whatToLearn: "HTTP/1.1 (keep-alive, pipelining), HTTP/2 (multiplexing, server push, HPACK compression, stream prioritization), HTTPS (TLS handshake, certificate chain, HSTS), HTTP/3 (QUIC).", whereToLearn: "MDN HTTP guide, High Performance Browser Networking (Ilya Grigorik, free online)", handsOnTasks: "Compare HTTP/1.1 vs HTTP/2 performance with waterfall analysis; implement HSTS; trace TLS handshake.", achievements: "Explain HTTP/2 multiplexing and why it solves head-of-line blocking (but not TCP HOL).", interviewQuestions: "What is head-of-line blocking? How does HTTP/2 multiplexing work? Why does HTTP/3 use UDP?", prerequisites: "TCP/IP" },
          { id: "ln-6", title: "DNS", level: "Intermediate", whyLearn: "DNS issues cause mysterious production outages — understanding DNS is an on-call essential.", whatToLearn: "DNS resolution chain (recursive vs iterative), record types (A, AAAA, CNAME, MX, TXT, SRV, PTR), TTL, negative caching, DNS-based load balancing, DNSSEC, split-horizon DNS.", whereToLearn: "DNS and BIND book, How DNS Works (dnsimple.com illustrated guide)", handsOnTasks: "Trace a full DNS resolution with dig; configure split-horizon DNS; test DNS-based failover.", achievements: "Trace DNS resolution, diagnose DNS issues, and design DNS architecture for a production system.", interviewQuestions: "What is the difference between CNAME and A record? What is negative caching? How does Route53 health check-based failover work?", prerequisites: "Networking basics" },
        ]
      },
      {
        id: "ln-projects",
        title: "Projects",
        items: [
          { id: "ln-proj-1", title: "Beginner: Linux Server Setup & Hardening", level: "Beginner", whyLearn: "Real server configuration experience.", whatToLearn: "SSH hardening, firewall (ufw), systemd services, log rotation, fail2ban.", whereToLearn: "Build it yourself on a VPS", handsOnTasks: "Configure a production-ready Ubuntu server: SSH key-only auth, ufw rules, systemd app service, fail2ban, logrotate.", achievements: "Hardened Linux server with documented configuration.", interviewQuestions: "What SSH configuration changes did you make and why?", prerequisites: "Linux basics" },
          { id: "ln-proj-2", title: "Intermediate: Network Debugging Toolkit", level: "Intermediate", whyLearn: "Hands-on network troubleshooting experience.", whatToLearn: "tcpdump, Wireshark, ss, netstat, iperf, traceroute.", whereToLearn: "Build it yourself", handsOnTasks: "Diagnose 5 intentional network issues (dropped connections, high latency, DNS failures, SSL errors) using CLI tools and document root cause.", achievements: "Network troubleshooting methodology documentation with tool mastery.", interviewQuestions: "Walk me through diagnosing a 'connection refused' error step by step.", prerequisites: "Linux, Networking" },
          { id: "ln-proj-3", title: "Production: eBPF-Based Observability Tool", level: "Expert", whyLearn: "eBPF is the future of Linux observability — it enables zero-overhead production profiling.", whatToLearn: "eBPF programs, BCC/bpftrace, kernel tracing, network packet inspection, performance profiling.", whereToLearn: "Build it yourself, BPF Performance Tools book", handsOnTasks: "eBPF tool: monitor HTTP latency at the kernel level without application changes, produce flame graphs, export to Prometheus.", achievements: "Working eBPF-based HTTP monitoring tool with Prometheus integration.", interviewQuestions: "How does eBPF work without modifying application code? What are the safety guarantees of eBPF programs?", prerequisites: "Linux advanced, Networking, Observability" },
        ]
      }
    ]
  },
  {
    id: "software-architecture",
    title: "Software Architecture",
    icon: "🏗️",
    color: "#8b5cf6",
    topics: [
      {
        id: "sa-patterns",
        title: "Architecture Patterns",
        items: [
          { id: "sa-1", title: "Layered Architecture", level: "Beginner", whyLearn: "Layered architecture is the most common pattern — understanding it and its limitations is foundational.", whatToLearn: "Presentation, business, persistence layers; separation of concerns; anti-patterns (anemic domain model, leaking abstractions); when to deviate from layered.", whereToLearn: "Clean Architecture book (Uncle Bob), Patterns of Enterprise Application Architecture (Fowler)", handsOnTasks: "Refactor a spaghetti code app into clean layers; identify and fix layer violations; add anti-corruption layer.", achievements: "Design a layered system with proper separation and no upward dependencies.", interviewQuestions: "What is a layer violation? Layered vs hexagonal — when to choose each?", prerequisites: "OOP, SOLID" },
          { id: "sa-2", title: "Hexagonal Architecture (Ports & Adapters)", level: "Advanced", whyLearn: "Hexagonal architecture makes applications infrastructure-independent and maximally testable.", whatToLearn: "Domain core, ports (primary/secondary), adapters, dependency rule, testability benefits, Onion Architecture comparison.", whereToLearn: "Alistair Cockburn's original article, Get Your Hands Dirty on Clean Architecture book", handsOnTasks: "Implement a Spring Boot app with hexagonal architecture: domain core with no Spring dependencies, adapters for REST and JPA.", achievements: "Build a hexagonal architecture where the domain can be tested with no framework dependencies.", interviewQuestions: "What is a port in hexagonal architecture? How does it differ from Clean Architecture? Practical benefits?", prerequisites: "Layered Architecture, DIP" },
          { id: "sa-3", title: "Event-Driven Architecture", level: "Advanced", whyLearn: "EDA enables loose coupling and scalability — the foundation of modern reactive systems.", whatToLearn: "Event types (domain event, integration event), event sourcing, CQRS, choreography vs orchestration, eventual consistency implications, event schema design.", whereToLearn: "Designing Event-Driven Systems book (Ben Stopford), Building Event-Driven Microservices book", handsOnTasks: "Refactor a synchronous order processing system to event-driven; handle schema evolution; implement compensating events.", achievements: "Design an event-driven system with proper event schema management and compensating events.", interviewQuestions: "What is the difference between a domain event and an integration event? How do you handle schema evolution in events?", prerequisites: "Microservices, Kafka, Message Queues" },
          { id: "sa-4", title: "Domain-Driven Design (DDD)", level: "Expert", whyLearn: "DDD provides a vocabulary and toolkit for modeling complex business domains — required at architect level.", whatToLearn: "Ubiquitous language, bounded contexts, context map, aggregates, entities, value objects, domain events, repositories, domain services, anti-corruption layer, strategic vs tactical DDD.", whereToLearn: "DDD (Eric Evans blue book), Implementing DDD (Vaughn Vernon), DDD Distilled (Vaughn Vernon)", handsOnTasks: "Apply DDD to model an e-commerce domain: identify bounded contexts, design aggregates, define ubiquitous language with stakeholders.", achievements: "Apply strategic and tactical DDD to design a complex domain and justify design decisions.", interviewQuestions: "What is an aggregate and why does it matter? Bounded context vs subdomain? When is DDD over-engineering?", prerequisites: "Hexagonal Architecture, Microservices" },
          { id: "sa-5", title: "Architecture Decision Records (ADRs)", level: "Intermediate", whyLearn: "ADRs document the 'why' behind decisions — future engineers desperately need this context.", whatToLearn: "ADR format (context, decision, consequences), when to write ADRs, lightweight vs heavyweight ADRs, ADR in Git, MADR format, ADR review process.", whereToLearn: "Joel Parker Henderson's ADR GitHub repo, Thoughtworks TechRadar", handsOnTasks: "Write 3 ADRs for real architecture decisions in a project; conduct an ADR review session.", achievements: "Establish an ADR practice and write ADRs that future engineers find genuinely useful.", interviewQuestions: "What should an ADR capture that a wiki page doesn't? How do you handle updating an ADR?", prerequisites: "Any architecture experience" },
        ]
      },
      {
        id: "sa-projects",
        title: "Projects",
        items: [
          { id: "sa-proj-1", title: "Beginner: Hexagonal Architecture Refactoring", level: "Intermediate", whyLearn: "Hands-on hexagonal architecture experience.", whatToLearn: "Ports, adapters, domain purity, testability.", whereToLearn: "Build it yourself", handsOnTasks: "Refactor a Spring Boot app from layered to hexagonal architecture; document the structure with architecture diagrams.", achievements: "Working hexagonal architecture with zero Spring dependencies in domain.", interviewQuestions: "How did you handle the JPA entity mapping in your hexagonal architecture?", prerequisites: "Architecture basics" },
          { id: "sa-proj-2", title: "Intermediate: DDD-Modeled E-Commerce", level: "Advanced", whyLearn: "Full DDD application with strategic and tactical patterns.", whatToLearn: "Bounded contexts, aggregates, domain events, CQRS, hexagonal architecture.", whereToLearn: "Build it yourself", handsOnTasks: "E-commerce: 3 bounded contexts (catalog, ordering, shipping) with full tactical DDD, inter-context communication via domain events.", achievements: "DDD application with ubiquitous language documentation and architecture decision records.", interviewQuestions: "Walk me through an aggregate boundary decision you made and why.", prerequisites: "All architecture, DDD" },
          { id: "sa-proj-3", title: "Production: Architecture Fitness Functions", level: "Expert", whyLearn: "Automated architecture governance prevents drift over time.", whatToLearn: "ArchUnit, dependency rules, coupling metrics, fitness functions in CI.", whereToLearn: "Build it yourself, Evolutionary Architecture book", handsOnTasks: "ArchUnit tests enforcing hexagonal architecture rules, coupling metrics in CI, ADR compliance checks, dependency cycle detection.", achievements: "Architecture governance system preventing violations in CI.", interviewQuestions: "What architecture constraints are most important to automate? How do you handle legacy violations?", prerequisites: "All architecture, CI/CD" },
        ]
      }
    ]
  },
  {
    id: "engineering-excellence",
    title: "Engineering Excellence",
    icon: "🚀",
    color: "#0ea5e9",
    topics: [
      {
        id: "ee-production",
        title: "Production Support & Reliability",
        items: [
          { id: "ee-1", title: "Incident Management & On-Call", level: "Advanced", whyLearn: "Every senior engineer is on-call — professional incident response prevents career-damaging chaos.", whatToLearn: "Incident lifecycle (detect → triage → resolve → review), severity levels, runbooks, communication during incidents, postmortem culture (blameless), MTTR improvement.", whereToLearn: "Google SRE Book Chapter 12-14, PagerDuty Incident Response Guide", handsOnTasks: "Write 3 runbooks for common incidents; run a game day; write a blameless postmortem; track MTTR over 1 month.", achievements: "Lead an incident from detection to resolution using a structured process.", interviewQuestions: "Walk me through how you handle a P0 database outage at 2 AM. What makes a good postmortem?", prerequisites: "Observability, Production experience" },
          { id: "ee-2", title: "Chaos Engineering", level: "Expert", whyLearn: "Chaos engineering proactively finds reliability gaps before they become production incidents.", whatToLearn: "Chaos engineering principles, Chaos Monkey, blast radius, steady-state hypothesis, failure injection modes (CPU, memory, network, latency), GameDay design.", whereToLearn: "Principles of Chaos Engineering, Chaos Toolkit docs, Netflix Tech Blog", handsOnTasks: "Define a GameDay experiment; inject failures using Chaos Toolkit; measure and improve system resilience.", achievements: "Design and run a chaos experiment that finds a real reliability gap.", interviewQuestions: "What is the difference between chaos engineering and testing? How do you limit blast radius?", prerequisites: "Production experience, Observability" },
          { id: "ee-3", title: "Performance Engineering", level: "Advanced", whyLearn: "Performance engineering is systematic — random optimization is guessing. This is how professionals do it.", whatToLearn: "Benchmarking methodology, profiling (CPU, memory, I/O), JVM profiling (async-profiler, JFR), flame graphs, queueing theory, Little's Law, USM (Universal Scalability Law).", whereToLearn: "Systems Performance book (Brendan Gregg), JVM profiling workshops", handsOnTasks: "Profile a slow Java service end-to-end: CPU flame graph → JVM heap analysis → database query analysis → fix and measure improvement.", achievements: "Improve application P99 latency by 50% using systematic profiling, documented with before/after metrics.", interviewQuestions: "What is Little's Law? How do you approach performance optimization systematically?", prerequisites: "JVM, Linux performance, Observability" },
        ]
      },
      {
        id: "ee-leadership",
        title: "Engineering Leadership",
        items: [
          { id: "ee-4", title: "Technical Design & RFC Process", level: "Advanced", whyLearn: "Senior engineers write design documents — the ability to communicate complex technical decisions in writing is a force multiplier.", whatToLearn: "Design document structure (problem, goals, alternatives considered, proposed solution, risks, open questions), RFC process, getting buy-in, async decision making.", whereToLearn: "Google Design Doc template, Amazon 6-pager style, Thoughtworks RFC process", handsOnTasks: "Write a design document for a non-trivial technical decision; conduct an async review; incorporate feedback.", achievements: "Write design documents that receive meaningful feedback and lead to better decisions.", interviewQuestions: "Walk me through your most challenging design document. How do you handle conflicting feedback?", prerequisites: "System Design experience" },
          { id: "ee-5", title: "Code Review Excellence", level: "Intermediate", whyLearn: "Code review is the highest-leverage activity for code quality — how you review is as important as how you code.", whatToLearn: "What to look for in review (correctness, security, performance, maintainability), tone (kindness, specificity), reviewer vs author responsibilities, small PRs, async review etiquette.", whereToLearn: "Google Engineering Practices, How to Make Your Code Reviewer Fall in Love with You", handsOnTasks: "Review 20 pull requests with written feedback; request a review on your own code from a senior engineer.", achievements: "Provide code reviews that improve code quality and the reviewer relationship.", interviewQuestions: "What do you look for in a code review? How do you handle disagreements with a reviewer?", prerequisites: "Engineering experience" },
          { id: "ee-6", title: "Technical Mentoring", level: "Advanced", whyLearn: "Multiplying through others is what distinguishes senior from staff engineers.", whatToLearn: "Pairing techniques, growth plans for junior engineers, technical feedback, career ladders, 1:1 structure, delegating with context, psychological safety.", whereToLearn: "The Manager's Path (Camille Fournier, first half), An Elegant Puzzle (Will Larson), StaffEng book", handsOnTasks: "Mentor a junior engineer on one feature end-to-end; write a 30-60-90 day growth plan; give structured feedback.", achievements: "Develop a junior engineer's skills measurably over a quarter.", interviewQuestions: "Tell me about a time you grew a junior engineer's technical skills. How do you handle an engineer who isn't improving?", prerequisites: "Senior engineering experience" },
        ]
      },
      {
        id: "ee-projects",
        title: "Projects",
        items: [
          { id: "ee-proj-1", title: "Beginner: Blameless Postmortem Report", level: "Intermediate", whyLearn: "Practice structured incident analysis.", whatToLearn: "Incident timeline, root cause analysis, action items, 5 Whys.", whereToLearn: "Build it yourself", handsOnTasks: "Write a blameless postmortem for a real or simulated incident with timeline, contributing factors, and actionable follow-ups.", achievements: "Published postmortem document reviewable by a team.", interviewQuestions: "What would you do differently in your postmortem process?", prerequisites: "Production experience" },
          { id: "ee-proj-2", title: "Intermediate: Performance Investigation", level: "Advanced", whyLearn: "Systematic performance improvement from profiling to fix.", whatToLearn: "CPU profiling, heap analysis, Little's Law, load testing.", whereToLearn: "Build it yourself", handsOnTasks: "Identify and fix 3 performance issues in a provided application: 1 CPU-bound, 1 memory-bound, 1 database-bound. Document with flame graphs.", achievements: "50% P99 latency improvement with documented profiling evidence.", interviewQuestions: "Walk me through how you found each bottleneck.", prerequisites: "JVM, Linux performance, Load testing" },
          { id: "ee-proj-3", title: "Production: Technical Roadmap & ADR Portfolio", level: "Expert", whyLearn: "Staff-level technical strategy documentation.", whatToLearn: "Technical roadmap, ADRs, architectural fitness functions, team OKRs.", whereToLearn: "Build it yourself", handsOnTasks: "12-month technical roadmap for a growing service: architecture ADRs, fitness functions, risk registry, team skill gap analysis.", achievements: "Staff-level technical strategy document used for actual team planning.", interviewQuestions: "How did you prioritize items in your roadmap? How do you get stakeholder buy-in?", prerequisites: "Senior engineering experience" },
        ]
      }
    ]
  }
];

// ─── HELPERS ────────────────────────────────────────────────────────────────
const LEVEL_COLORS = {
  Beginner: { bg: "#064e3b", text: "#6ee7b7", border: "#065f46" },
  Intermediate: { bg: "#1e3a5f", text: "#93c5fd", border: "#1d4ed8" },
  Advanced: { bg: "#3b1f5e", text: "#c4b5fd", border: "#7c3aed" },
  Expert: { bg: "#4c1d15", text: "#fca5a5", border: "#dc2626" },
};

function getAllItems(roadmap) {
  const items = [];
  roadmap.forEach(big => {
    big.topics.forEach(topic => {
      topic.items.forEach(item => {
        items.push({ ...item, bigId: big.id, bigTitle: big.title, topicTitle: topic.title });
      });
    });
  });
  return items;
}

function generatePrompt(bigTitle, topicTitle, item) {
  return `You are a world-class Principal Engineer specializing in ${bigTitle}. I want to master "${item.title}" under the topic "${topicTitle}".

Please teach me in this exact structure:

1. **Core Concept** — Explain ${item.title} from first principles, as if I've never encountered it. Use analogies and mental models.

2. **Deep Internals** — Explain exactly how it works under the hood. Don't skip the complex parts — I want to understand the mechanism, not just the behavior.

3. **Why It Matters** — ${item.whyLearn}

4. **What I Need to Learn** — ${item.whatToLearn}

5. **Common Mistakes & Pitfalls** — What mistakes do engineers make with this? What would cause a code review rejection?

6. **Hands-On Tasks** — Give me 3 concrete exercises I can do today: ${item.handsOnTasks}

7. **Senior-Level Interview Questions** — Ask me ${item.interviewQuestions} and provide the ideal answer.

8. **Resources** — Top 3 resources: ${item.whereToLearn}

9. **Real-World Scenario** — Give me a production scenario where misunderstanding ${item.title} caused an outage or bug, and how to diagnose it.

Be thorough, practical, and don't simplify for a junior — I'm targeting Staff Engineer level.`;
}

// ─── MODAL COMPONENT ────────────────────────────────────────────────────────
function ItemModal({ item, bigTitle, onClose }) {
  const [copied, setCopied] = useState(false);
  const prompt = generatePrompt(bigTitle, item.topicTitle || "", item);
  const lvl = LEVEL_COLORS[item.level] || LEVEL_COLORS["Beginner"];

  const copyPrompt = () => {
    navigator.clipboard.writeText(prompt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(4px)" }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border"
        style={{
          background: "#0f0f1a",
          borderColor: "#1e1e2e",
          boxShadow: "0 25px 80px rgba(0,0,0,0.8)",
        }}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 p-5 border-b" style={{ background: "#0f0f1a", borderColor: "#1e1e2e" }}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className="text-xs font-semibold px-2.5 py-0.5 rounded-full border"
                  style={{ background: lvl.bg, color: lvl.text, borderColor: lvl.border }}
                >
                  {item.level}
                </span>
                <span className="text-xs" style={{ color: "#666" }}>{bigTitle}</span>
              </div>
              <h2 className="text-xl font-bold" style={{ color: "#e2e8f0" }}>{item.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-lg"
              style={{ background: "#1e1e2e", color: "#888" }}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {[
            { label: "💡 Why Learn", content: item.whyLearn },
            { label: "📚 What to Learn", content: item.whatToLearn },
            { label: "🔗 Where to Learn", content: item.whereToLearn },
            { label: "🛠 Hands-On Tasks", content: item.handsOnTasks },
            { label: "🏆 What You'll Achieve", content: item.achievements },
            { label: "🎯 Interview Questions", content: item.interviewQuestions },
            { label: "⚙️ Prerequisites", content: item.prerequisites },
          ].map(({ label, content }) => (
            <div key={label} className="rounded-xl p-4" style={{ background: "#161625", border: "1px solid #1e1e2e" }}>
              <div className="text-xs font-semibold mb-2" style={{ color: "#6366f1" }}>{label}</div>
              <p className="text-sm leading-relaxed" style={{ color: "#cbd5e1" }}>{content}</p>
            </div>
          ))}

          {/* Copy Prompt */}
          <div className="rounded-xl p-4" style={{ background: "#0d1117", border: "1px solid #1e1e2e" }}>
            <div className="text-xs font-semibold mb-2" style={{ color: "#f59e0b" }}>🤖 AI Study Prompt</div>
            <p className="text-xs mb-3 font-mono leading-relaxed" style={{ color: "#64748b" }}>
              {prompt.slice(0, 200)}...
            </p>
            <button
              onClick={copyPrompt}
              className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg transition-all"
              style={{
                background: copied ? "#065f46" : "#1e1e3f",
                color: copied ? "#6ee7b7" : "#818cf8",
                border: "1px solid",
                borderColor: copied ? "#065f46" : "#312e81",
              }}
            >
              {copied ? "✓ Copied!" : "📋 Copy AI Prompt"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── TOPIC ROW ───────────────────────────────────────────────────────────────
function TopicSection({ topic, bigTitle, bigColor, completedIds, toggleItem, onItemClick }) {
  const [open, setOpen] = useState(false);
  const total = topic.items.length;
  const done = topic.items.filter(i => completedIds.has(i.id)).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="rounded-xl overflow-hidden border" style={{ borderColor: "#1e1e2e" }}>
      <button
        className="w-full flex items-center justify-between p-4 text-left transition-colors"
        style={{ background: open ? "#13131f" : "#0f0f1a" }}
        onClick={() => setOpen(o => !o)}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <span
            className="flex-shrink-0 text-xs font-bold"
            style={{ color: open ? bigColor : "#555" }}
          >
            {open ? "▼" : "▶"}
          </span>
          <span className="font-semibold text-sm truncate" style={{ color: "#e2e8f0" }}>
            {topic.title}
          </span>
          <span className="text-xs flex-shrink-0" style={{ color: "#64748b" }}>
            {done}/{total}
          </span>
        </div>
        <div className="flex items-center gap-2 ml-3">
          <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: "#1e1e2e" }}>
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${pct}%`, background: bigColor }}
            />
          </div>
          <span className="text-xs w-8 text-right flex-shrink-0" style={{ color: "#64748b" }}>{pct}%</span>
        </div>
      </button>

      {open && (
        <div className="border-t" style={{ borderColor: "#1e1e2e" }}>
          {topic.items.map(item => {
            const checked = completedIds.has(item.id);
            const lvl = LEVEL_COLORS[item.level] || LEVEL_COLORS["Beginner"];
            return (
              <div
                key={item.id}
                className="flex items-center gap-3 px-4 py-2.5 border-b transition-colors group"
                style={{ borderColor: "#1a1a2a", background: checked ? "#0d1117" : "transparent" }}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="flex-shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center transition-all"
                  style={{
                    borderColor: checked ? bigColor : "#333",
                    background: checked ? bigColor : "transparent",
                  }}
                >
                  {checked && <span className="text-white text-xs leading-none">✓</span>}
                </button>
                <button
                  className="flex-1 min-w-0 text-left text-sm transition-colors"
                  style={{ color: checked ? "#64748b" : "#cbd5e1", textDecoration: checked ? "line-through" : "none" }}
                  onClick={() => onItemClick({ ...item, bigTitle, topicTitle: topic.title })}
                >
                  {item.title}
                </button>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span
                    className="text-xs px-1.5 py-0.5 rounded font-semibold"
                    style={{ background: lvl.bg, color: lvl.text }}
                  >
                    {item.level.slice(0, 3)}
                  </span>
                  <button
                    className="opacity-0 group-hover:opacity-100 text-xs transition-opacity px-2 py-0.5 rounded"
                    style={{ background: "#1e1e3f", color: "#818cf8" }}
                    onClick={e => {
                      e.stopPropagation();
                      navigator.clipboard.writeText(generatePrompt(bigTitle, topic.title, item));
                    }}
                    title="Copy AI Prompt"
                  >
                    🤖
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── BIG TOPIC DETAIL VIEW ───────────────────────────────────────────────────
function BigTopicDetail({ big, completedIds, toggleItem, onClose, onItemClick, expandAll }) {
  const allItems = big.topics.flatMap(t => t.items);
  const done = allItems.filter(i => completedIds.has(i.id)).length;
  const total = allItems.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const levelCounts = {};
  allItems.forEach(i => { levelCounts[i.level] = (levelCounts[i.level] || 0) + 1; });

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto" style={{ background: "#080812" }}>
      {/* Header */}
      <div
        className="sticky top-0 z-10 px-6 py-4 border-b"
        style={{ background: "#0a0a14", borderColor: "#1e1e2e" }}
      >
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <button
            onClick={onClose}
            className="flex-shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
            style={{ background: "#1e1e2e", color: "#94a3b8" }}
          >
            ← Back
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">{big.icon}</span>
              <h1 className="text-lg font-bold truncate" style={{ color: "#e2e8f0" }}>{big.title}</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "#1e1e2e" }}>
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${pct}%`, background: big.color }}
                />
              </div>
              <span className="text-sm font-semibold flex-shrink-0" style={{ color: big.color }}>
                {done}/{total}
              </span>
            </div>
          </div>
          <div className="flex gap-1.5 flex-shrink-0">
            {Object.entries(levelCounts).map(([lvl, cnt]) => {
              const lc = LEVEL_COLORS[lvl] || LEVEL_COLORS["Beginner"];
              return (
                <span
                  key={lvl}
                  className="text-xs px-2 py-0.5 rounded-full font-semibold"
                  style={{ background: lc.bg, color: lc.text }}
                >
                  {cnt}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto p-6 space-y-3">
        {big.topics.map(topic => (
          <TopicSection
            key={topic.id}
            topic={topic}
            bigTitle={big.title}
            bigColor={big.color}
            completedIds={completedIds}
            toggleItem={toggleItem}
            onItemClick={onItemClick}
          />
        ))}
      </div>
    </div>
  );
}

// ─── DASHBOARD CARD ──────────────────────────────────────────────────────────
function DashboardCard({ big, completedIds, onClick }) {
  const allItems = big.topics.flatMap(t => t.items);
  const done = allItems.filter(i => completedIds.has(i.id)).length;
  const total = allItems.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const levelCounts = { Beginner: 0, Intermediate: 0, Advanced: 0, Expert: 0 };
  allItems.forEach(i => { levelCounts[i.level] = (levelCounts[i.level] || 0) + 1; });

  return (
    <button
      onClick={onClick}
      className="group text-left w-full rounded-2xl p-5 border transition-all duration-200"
      style={{
        background: "#0f0f1a",
        borderColor: "#1e1e2e",
        boxShadow: "0 0 0 0 transparent",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = big.color + "55";
        e.currentTarget.style.boxShadow = `0 0 30px ${big.color}15`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = "#1e1e2e";
        e.currentTarget.style.boxShadow = "0 0 0 0 transparent";
      }}
    >
      {/* Icon + Title */}
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: big.color + "22" }}
        >
          {big.icon}
        </div>
        <h3 className="font-bold text-sm leading-tight" style={{ color: "#e2e8f0" }}>
          {big.title}
        </h3>
      </div>

      {/* Progress */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs" style={{ color: "#64748b" }}>
            {done} / {total} completed
          </span>
          <span className="text-sm font-bold" style={{ color: big.color }}>
            {pct}%
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: "#1e1e2e" }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${pct}%`, background: big.color }}
          />
        </div>
      </div>

      {/* Level distribution */}
      <div className="flex gap-1 flex-wrap">
        {Object.entries(levelCounts)
          .filter(([, v]) => v > 0)
          .map(([lvl, cnt]) => {
            const lc = LEVEL_COLORS[lvl] || LEVEL_COLORS["Beginner"];
            return (
              <span
                key={lvl}
                className="text-xs px-1.5 py-0.5 rounded font-medium"
                style={{ background: lc.bg, color: lc.text }}
              >
                {cnt} {lvl.slice(0, 3)}
              </span>
            );
          })}
      </div>
    </button>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────
const FILTER_LEVELS = ["All", "Beginner", "Intermediate", "Advanced", "Expert"];
const FILTER_STATUS = ["All", "Not Started", "In Progress", "Completed"];

export default function App() {
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = localStorage.getItem("swe-roadmap-v2");
      return new Set(saved ? JSON.parse(saved) : []);
    } catch { return new Set(); }
  });

  const [selectedBig, setSelectedBig] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [search, setSearch] = useState("");
  const [filterLevel, setFilterLevel] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    try {
      localStorage.setItem("swe-roadmap-v2", JSON.stringify([...completedIds]));
    } catch {}
  }, [completedIds]);

  const toggleItem = useCallback(id => {
    setCompletedIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const allItems = useMemo(() => getAllItems(ROADMAP), []);

  // Global stats
  const totalItems = allItems.length;
  const totalCompleted = allItems.filter(i => completedIds.has(i.id)).length;
  const globalPct = totalItems > 0 ? Math.round((totalCompleted / totalItems) * 100) : 0;

  // Filtered roadmap for card view
  const filteredRoadmap = useMemo(() => {
    if (!search && filterLevel === "All" && filterStatus === "All") return ROADMAP;
    
    return ROADMAP.map(big => ({
      ...big,
      topics: big.topics.map(topic => ({
        ...topic,
        items: topic.items.filter(item => {
          const matchSearch = !search || item.title.toLowerCase().includes(search.toLowerCase());
          const matchLevel = filterLevel === "All" || item.level === filterLevel;
          
          let matchStatus = true;
          if (filterStatus === "Completed") matchStatus = completedIds.has(item.id);
          else if (filterStatus === "Not Started") matchStatus = !completedIds.has(item.id);
          else if (filterStatus === "In Progress") {
            // big topic is "in progress" if some but not all items done
            const bigItems = big.topics.flatMap(t => t.items);
            const doneCnt = bigItems.filter(i => completedIds.has(i.id)).length;
            matchStatus = doneCnt > 0 && doneCnt < bigItems.length;
          }
          
          return matchSearch && matchLevel && matchStatus;
        })
      })).filter(t => t.items.length > 0)
    })).filter(big => big.topics.length > 0 && big.topics.flatMap(t => t.items).length > 0);
  }, [search, filterLevel, filterStatus, completedIds]);

  return (
    <div style={{ background: "#080812", minHeight: "100vh", fontFamily: "'JetBrains Mono', 'Fira Code', monospace" }}>
      {/* Detail View */}
      {selectedBig && (
        <BigTopicDetail
          big={selectedBig}
          completedIds={completedIds}
          toggleItem={toggleItem}
          onClose={() => setSelectedBig(null)}
          onItemClick={setSelectedItem}
        />
      )}

      {/* Item Modal */}
      {selectedItem && (
        <ItemModal
          item={selectedItem}
          bigTitle={selectedItem.bigTitle}
          onClose={() => setSelectedItem(null)}
        />
      )}

      {/* Main Content */}
      {!selectedBig && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Hero Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-2 h-6 rounded-full"
                style={{ background: "linear-gradient(180deg, #6366f1, #a855f7)" }}
              />
              <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#6366f1" }}>
                Software Engineer Mastery
              </span>
            </div>
            <h1 className="text-3xl font-bold mb-1" style={{ color: "#e2e8f0" }}>
              Learning Roadmap
            </h1>
            <p className="text-sm" style={{ color: "#64748b" }}>
              {totalItems} learning objectives across {ROADMAP.length} domains
            </p>
          </div>

          {/* Global Stats */}
          <div
            className="rounded-2xl p-5 mb-6 border"
            style={{ background: "#0f0f1a", borderColor: "#1e1e2e" }}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-sm font-semibold mb-0.5" style={{ color: "#94a3b8" }}>
                  Overall Progress
                </div>
                <div className="text-2xl font-bold" style={{ color: "#e2e8f0" }}>
                  {totalCompleted}{" "}
                  <span className="text-base font-normal" style={{ color: "#64748b" }}>
                    / {totalItems} completed
                  </span>
                </div>
              </div>
              <div
                className="text-4xl font-bold"
                style={{ color: "#6366f1" }}
              >
                {globalPct}%
              </div>
            </div>
            <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: "#1e1e2e" }}>
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${globalPct}%`,
                  background: "linear-gradient(90deg, #6366f1, #a855f7, #ec4899)",
                }}
              />
            </div>

            {/* Per-level stats */}
            <div className="flex gap-4 mt-3 flex-wrap">
              {Object.entries(LEVEL_COLORS).map(([lvl, lc]) => {
                const lvlItems = allItems.filter(i => i.level === lvl);
                const lvlDone = lvlItems.filter(i => completedIds.has(i.id)).length;
                return (
                  <div key={lvl} className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: lc.text }} />
                    <span className="text-xs" style={{ color: "#64748b" }}>
                      {lvl}: <span style={{ color: lc.text }}>{lvlDone}/{lvlItems.length}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <span
                className="absolute left-3 top-1/2 -translate-y-1/2 text-sm"
                style={{ color: "#64748b" }}
              >
                🔍
              </span>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search topics..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none border"
                style={{
                  background: "#0f0f1a",
                  color: "#e2e8f0",
                  borderColor: "#1e1e2e",
                }}
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              {FILTER_STATUS.map(s => (
                <button
                  key={s}
                  onClick={() => setFilterStatus(s)}
                  className="px-3 py-2 rounded-xl text-xs font-semibold border transition-all"
                  style={{
                    background: filterStatus === s ? "#1e1e3f" : "#0f0f1a",
                    color: filterStatus === s ? "#818cf8" : "#64748b",
                    borderColor: filterStatus === s ? "#312e81" : "#1e1e2e",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex gap-2 flex-wrap">
              {FILTER_LEVELS.map(l => {
                const lc = l === "All" ? null : LEVEL_COLORS[l];
                return (
                  <button
                    key={l}
                    onClick={() => setFilterLevel(l)}
                    className="px-3 py-2 rounded-xl text-xs font-semibold border transition-all"
                    style={{
                      background: filterLevel === l ? (lc ? lc.bg : "#1e1e3f") : "#0f0f1a",
                      color: filterLevel === l ? (lc ? lc.text : "#818cf8") : "#64748b",
                      borderColor: filterLevel === l ? (lc ? lc.border : "#312e81") : "#1e1e2e",
                    }}
                  >
                    {l}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredRoadmap.map(big => (
              <DashboardCard
                key={big.id}
                big={big}
                completedIds={completedIds}
                onClick={() => {
                  const original = ROADMAP.find(b => b.id === big.id);
                  setSelectedBig(original);
                }}
              />
            ))}
            {filteredRoadmap.length === 0 && (
              <div
                className="col-span-full text-center py-16"
                style={{ color: "#64748b" }}
              >
                <div className="text-4xl mb-3">🔍</div>
                <p className="text-sm">No topics match your filters</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="mt-12 pt-6 border-t text-center" style={{ borderColor: "#1e1e2e" }}>
            <p className="text-xs" style={{ color: "#374151" }}>
              Progress saved to localStorage · {totalItems} items across {ROADMAP.length} domains
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
