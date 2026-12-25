const questionBank = [];

const addTopic = (career, topic, questions) => {
  questionBank.push({ career, topic, questions });
};

// Each question must have exactly four options and one exact answer.
const q = (question, a, b, c, d, correct) => ({
  question,
  options: [a, b, c, d],
  answer: correct
});

// ======================================================
// 1. SOFTWARE ENGINEER — FOUNDATION
// ======================================================

addTopic("Software Engineer", "Computer and programming fundamentals", [
  q(
    "Which component of a computer executes program instructions?",
    "CPU",
    "Monitor",
    "Keyboard",
    "Hard disk",
    "CPU"
  ),
  q(
    "What is the primary purpose of an operating system?",
    "To manage hardware and software resources",
    "To compile every programming language",
    "To design web pages",
    "To replace application software",
    "To manage hardware and software resources"
  ),
  q(
    "Which number system does a computer fundamentally use?",
    "Binary",
    "Decimal",
    "Octal",
    "Roman",
    "Binary"
  ),
  q(
    "What is an algorithm?",
    "A finite sequence of steps to solve a problem",
    "A programming language",
    "A type of computer memory",
    "A hardware component",
    "A finite sequence of steps to solve a problem"
  ),
  q(
    "Which of the following is an example of input hardware?",
    "Keyboard",
    "Monitor",
    "Speaker",
    "Printer",
    "Keyboard"
  ),
  q(
    "What does RAM primarily provide?",
    "Temporary working memory for running programs",
    "Permanent storage of files",
    "A connection to the internet",
    "Power to the processor",
    "Temporary working memory for running programs"
  ),
  q(
    "What is the main role of a compiler?",
    "Translate source code into another form, often machine code",
    "Store user files permanently",
    "Manage network connections",
    "Display graphical output",
    "Translate source code into another form, often machine code"
  ),
  q(
    "Which of these is an example of system software?",
    "Operating system",
    "Photo editor",
    "Web browser",
    "Text document",
    "Operating system"
  ),
  q(
    "What is debugging?",
    "Finding and fixing errors in a program",
    "Installing an operating system",
    "Designing computer hardware",
    "Compressing a file",
    "Finding and fixing errors in a program"
  ),
  q(
    "Which characteristic describes a good algorithm?",
    "It produces the intended result and terminates",
    "It must use the most lines of code",
    "It must be written in Java",
    "It must avoid all conditional statements",
    "It produces the intended result and terminates"
  )
]);

addTopic("Software Engineer", "Choose one programming language", [
  q(
    "Which of the following is a high-level programming language?",
    "Python",
    "Machine code",
    "Binary",
    "Assembly language",
    "Python"
  ),
  q(
    "What is the purpose of a programming language's syntax?",
    "To define the valid structure of statements",
    "To determine the computer's physical size",
    "To control monitor brightness",
    "To store files on a hard disk",
    "To define the valid structure of statements"
  ),
  q(
    "What is a variable used for in programming?",
    "To store a value that can be accessed by a name",
    "To permanently shut down a program",
    "To connect two computers",
    "To compile an operating system",
    "To store a value that can be accessed by a name"
  ),
  q(
    "Which programming construct is used to make a decision?",
    "Conditional statement",
    "Comment",
    "Package declaration",
    "Import statement",
    "Conditional statement"
  ),
  q(
    "What is the purpose of a loop?",
    "To execute a block of code repeatedly",
    "To declare a class only",
    "To stop a computer permanently",
    "To store images",
    "To execute a block of code repeatedly"
  ),
  q(
    "What is a function in programming?",
    "A reusable block of code that performs a task",
    "A physical computer component",
    "A type of database",
    "A file compression method",
    "A reusable block of code that performs a task"
  ),
  q(
    "What is the purpose of a comment in source code?",
    "To explain code to human readers",
    "To execute an additional instruction",
    "To allocate memory automatically",
    "To convert code into machine language",
    "To explain code to human readers"
  ),
  q(
    "What is an interpreter commonly responsible for?",
    "Executing program instructions through interpretation",
    "Manufacturing the CPU",
    "Creating physical memory chips",
    "Managing a computer's electricity supply",
    "Executing program instructions through interpretation"
  ),
  q(
    "What is a syntax error?",
    "An error caused by violating language grammar rules",
    "An error caused only by slow internet",
    "A hardware failure",
    "A database backup",
    "An error caused by violating language grammar rules"
  ),
  q(
    "Why should a beginner learn one programming language thoroughly?",
    "To understand core programming concepts and problem-solving",
    "Because other languages cannot be learned afterward",
    "Because every language has identical syntax",
    "To avoid practicing algorithms",
    "To understand core programming concepts and problem-solving"
  )
]);

addTopic("Software Engineer", "Variables and data types", [
  q(
    "Which data type is generally used to store true or false values?",
    "Boolean",
    "String",
    "Integer",
    "Character",
    "Boolean"
  ),
  q(
    "Which data type is most suitable for storing a whole number?",
    "Integer",
    "Boolean",
    "String",
    "Array",
    "Integer"
  ),
  q(
    "What is the value of an uninitialized local variable in Java?",
    "It must be assigned before use",
    "Always zero",
    "Always null",
    "Always false",
    "It must be assigned before use"
  ),
  q(
    "Which of these is a valid reason to use a floating-point type?",
    "To represent numbers with fractional parts",
    "To store only true or false",
    "To store a collection of objects",
    "To define a loop",
    "To represent numbers with fractional parts"
  ),
  q(
    "What does variable scope determine?",
    "Where a variable can be accessed",
    "How fast the CPU runs",
    "How large the monitor is",
    "How a program connects to Wi-Fi",
    "Where a variable can be accessed"
  ),
  q(
    "Which statement about a constant is generally correct?",
    "Its value cannot be reassigned after initialization",
    "It must always contain text",
    "It is always stored in a database",
    "It can never be read",
    "Its value cannot be reassigned after initialization"
  ),
  q(
    "What is type conversion?",
    "Changing a value from one data type to another",
    "Changing the programming language of a computer",
    "Deleting a variable",
    "Renaming a source-code file",
    "Changing a value from one data type to another"
  ),
  q(
    "Which data type is commonly used to store text?",
    "String",
    "Boolean",
    "Integer",
    "Float",
    "String"
  ),
  q(
    "What can happen when a value outside an integer type's range is assigned to it?",
    "An overflow or range-related error may occur",
    "The computer automatically upgrades its RAM",
    "The value always becomes a string",
    "The program becomes a database",
    "An overflow or range-related error may occur"
  ),
  q(
    "In Java, which keyword declares a variable whose value cannot be reassigned?",
    "final",
    "static",
    "void",
    "return",
    "final"
  )
]);

// ======================================================
// 1. SOFTWARE ENGINEER — FOUNDATION (CONTINUED)
// ======================================================

addTopic("Software Engineer", "Conditions and loops", [
  q(
    "Which statement is commonly used to execute code only when a condition is true?",
    "if",
    "for",
    "break",
    "return",
    "if"
  ),
  q(
    "What is the purpose of an else statement?",
    "To execute an alternative block when the if condition is false",
    "To repeat a block indefinitely",
    "To declare a variable",
    "To terminate the entire operating system",
    "To execute an alternative block when the if condition is false"
  ),
  q(
    "Which loop is most suitable when the number of iterations is known?",
    "for loop",
    "while loop",
    "if statement",
    "switch statement",
    "for loop"
  ),
  q(
    "What happens when a while loop's condition is initially false?",
    "The loop body does not execute",
    "The loop executes exactly once",
    "The program always crashes",
    "The loop executes forever",
    "The loop body does not execute"
  ),
  q(
    "What is the purpose of the break statement inside a loop?",
    "To terminate the nearest enclosing loop",
    "To skip only the current iteration",
    "To restart the program",
    "To declare a new variable",
    "To terminate the nearest enclosing loop"
  ),
  q(
    "What does continue do inside a loop?",
    "Skips the remaining statements in the current iteration",
    "Terminates the entire program",
    "Exits all nested loops",
    "Declares a new loop",
    "Skips the remaining statements in the current iteration"
  ),
  q(
    "How many times does this loop execute? for (int i = 0; i < 5; i++)",
    "5 times",
    "4 times",
    "6 times",
    "Infinite times",
    "5 times"
  ),
  q(
    "Which operator represents logical AND in Java?",
    "&&",
    "||",
    "!",
    "%",
    "&&"
  ),
  q(
    "What is a nested loop?",
    "A loop placed inside another loop",
    "A loop without a condition",
    "A loop that cannot terminate",
    "A loop used only for arrays",
    "A loop placed inside another loop"
  ),
  q(
    "What is the output of this code? int x = 5; if (x > 3) System.out.println(\"Yes\"); else System.out.println(\"No\");",
    "Yes",
    "No",
    "5",
    "Compilation error",
    "Yes"
  )
]);

addTopic("Software Engineer", "Functions or methods", [
  q(
    "What is the main advantage of using functions?",
    "Code reusability and modularity",
    "Increasing code duplication",
    "Removing all variables",
    "Avoiding program execution",
    "Code reusability and modularity"
  ),
  q(
    "What is a parameter in a function?",
    "A variable listed in the function definition to receive input",
    "The value printed by the function",
    "The name of the source file",
    "A loop termination condition",
    "A variable listed in the function definition to receive input"
  ),
  q(
    "What is an argument?",
    "A value supplied when calling a function",
    "A function's return type",
    "A comment inside a function",
    "A programming language keyword",
    "A value supplied when calling a function"
  ),
  q(
    "Which keyword is commonly used to send a value back from a Java method?",
    "return",
    "break",
    "continue",
    "import",
    "return"
  ),
  q(
    "What does a void method indicate in Java?",
    "It does not return a value",
    "It cannot accept parameters",
    "It cannot contain statements",
    "It must always be static",
    "It does not return a value"
  ),
  q(
    "What is method overloading in Java?",
    "Defining multiple methods with the same name but different parameter lists",
    "Defining methods only inside loops",
    "Calling a method repeatedly",
    "Changing a method's name at runtime",
    "Defining multiple methods with the same name but different parameter lists"
  ),
  q(
    "What is recursion?",
    "A function calling itself directly or indirectly",
    "A function calling only the main method",
    "A method without parameters",
    "A loop that cannot terminate",
    "A function calling itself directly or indirectly"
  ),
  q(
    "What is a base case in recursion?",
    "A condition that stops further recursive calls",
    "The first variable declared in a program",
    "A method that always returns zero",
    "The last line of every source file",
    "A condition that stops further recursive calls"
  ),
  q(
    "Which concept describes variables declared inside a method?",
    "Local variables",
    "Global hardware",
    "Database records",
    "Class packages",
    "Local variables"
  ),
  q(
    "What is the output of this Java method call? static int add(int a, int b) { return a + b; } add(3, 4);",
    "7",
    "34",
    "3",
    "4",
    "7"
  )
]);

addTopic("Software Engineer", "Arrays and strings", [
  q(
    "What is an array?",
    "A collection of elements stored under one variable name",
    "A function that returns a value",
    "A loop termination statement",
    "A database connection",
    "A collection of elements stored under one variable name"
  ),
  q(
    "In Java, what is the index of the first element of an array?",
    "0",
    "1",
    "-1",
    "Depends on the array size",
    "0"
  ),
  q(
    "What is the last valid index of an array of length n?",
    "n - 1",
    "n",
    "n + 1",
    "1",
    "n - 1"
  ),
  q(
    "What happens when you access an array index outside its valid range in Java?",
    "ArrayIndexOutOfBoundsException",
    "NullPointerException",
    "ArithmeticException",
    "The array automatically expands",
    "ArrayIndexOutOfBoundsException"
  ),
  q(
    "Which property gives the number of elements in a Java array?",
    "length",
    "size()",
    "count()",
    "capacity()",
    "length"
  ),
  q(
    "What is a two-dimensional array commonly used to represent?",
    "A table or matrix",
    "A single integer",
    "A method parameter",
    "A network connection",
    "A table or matrix"
  ),
  q(
    "Which Java class represents an immutable sequence of characters?",
    "String",
    "StringBuilder",
    "Scanner",
    "ArrayList",
    "String"
  ),
  q(
    "Which Java class is suitable for repeatedly modifying a string?",
    "StringBuilder",
    "String",
    "Integer",
    "Character",
    "StringBuilder"
  ),
  q(
    "What is the time complexity of accessing an array element by index?",
    "O(1)",
    "O(n)",
    "O(log n)",
    "O(n²)",
    "O(1)"
  ),
  q(
    "Which approach is commonly used to check whether a string is a palindrome?",
    "Compare characters from both ends moving inward",
    "Sort the characters alphabetically",
    "Convert every character to an integer",
    "Remove all vowels",
    "Compare characters from both ends moving inward"
  )
]);

addTopic("Software Engineer", "Basic problem solving", [
  q(
    "What should you identify first when solving a programming problem?",
    "The required input, output, and constraints",
    "The color of the editor",
    "The number of comments needed",
    "The name of the operating system",
    "The required input, output, and constraints"
  ),
  q(
    "What is pseudocode?",
    "A language-independent description of an algorithm",
    "A compiled programming language",
    "A database query language",
    "A computer hardware design",
    "A language-independent description of an algorithm"
  ),
  q(
    "What is a flowchart used for?",
    "Visually representing the steps of a process or algorithm",
    "Storing source code permanently",
    "Measuring CPU temperature",
    "Compressing program files",
    "Visually representing the steps of a process or algorithm"
  ),
  q(
    "Which technique breaks a large problem into smaller manageable parts?",
    "Decomposition",
    "Randomization",
    "Duplication",
    "Compilation",
    "Decomposition"
  ),
  q(
    "What does dry running an algorithm mean?",
    "Manually tracing its execution using sample input",
    "Executing it without any input",
    "Deleting its source code",
    "Running it only on a server",
    "Manually tracing its execution using sample input"
  ),
  q(
    "What is an edge case?",
    "An unusual or boundary input that may expose a bug",
    "The first line of a program",
    "A comment at the end of a file",
    "A type of programming language",
    "An unusual or boundary input that may expose a bug"
  ),
  q(
    "Why should an algorithm be tested with multiple inputs?",
    "To check its correctness across different cases",
    "To make the source code longer",
    "To avoid understanding its logic",
    "To remove the need for debugging",
    "To check its correctness across different cases"
  ),
  q(
    "Which approach is useful when a problem has overlapping subproblems?",
    "Dynamic programming",
    "Random guessing",
    "Uncontrolled recursion",
    "Repeatedly restarting the program",
    "Dynamic programming"
  ),
  q(
    "What does a brute-force approach usually do?",
    "Tries possible candidates systematically",
    "Always uses the least memory",
    "Guarantees the fastest execution",
    "Skips checking possible solutions",
    "Tries possible candidates systematically"
  ),
  q(
    "What is the purpose of analyzing time complexity?",
    "To estimate how running time grows with input size",
    "To measure the time taken to type code",
    "To determine the computer's clock display",
    "To calculate the number of comments",
    "To estimate how running time grows with input size"
  )
]);

// ======================================================
// 1. SOFTWARE ENGINEER — CORE
// ======================================================

addTopic("Software Engineer", "Object-Oriented Programming", [
  q("Which OOP concept combines data and methods into a single unit?", "Encapsulation", "Inheritance", "Polymorphism", "Abstraction", "Encapsulation"),
  q("Which keyword is used to inherit a class in Java?", "extends", "implements", "inherits", "super", "extends"),
  q("What is polymorphism?", "One interface or method name can represent different behaviors", "Hiding all class data", "Creating multiple packages", "Storing values in arrays", "One interface or method name can represent different behaviors"),
  q("Which OOP concept hides implementation details and exposes essential features?", "Abstraction", "Inheritance", "Compilation", "Iteration", "Abstraction"),
  q("Which access modifier makes a Java member accessible only within its declaring class?", "private", "public", "protected", "default", "private"),
  q("What is a constructor primarily used for?", "Initializing a newly created object", "Destroying a class", "Importing a package", "Repeating a loop", "Initializing a newly created object"),
  q("Which keyword refers to the current object in Java?", "this", "super", "static", "final", "this"),
  q("What is method overriding?", "A subclass provides its own implementation of an inherited method", "Two methods have different parameter lists", "A method calls itself", "A method is declared private", "A subclass provides its own implementation of an inherited method"),
  q("Which relationship is commonly described by inheritance?", "IS-A", "HAS-A only", "USES-A", "PART-OF only", "IS-A"),
  q("Can an abstract Java class be instantiated directly?", "No", "Yes, always", "Only when it has no methods", "Only when it is final", "No")
]);

addTopic("Software Engineer", "Data Structures", [
  q("Which data structure follows Last In, First Out (LIFO)?", "Stack", "Queue", "Linked list", "Tree", "Stack"),
  q("Which data structure follows First In, First Out (FIFO)?", "Queue", "Stack", "Heap", "Graph", "Queue"),
  q("Which data structure stores elements as nodes connected by references?", "Linked list", "Array", "Hash table", "Matrix", "Linked list"),
  q("What is the average-case lookup time of a well-distributed hash table?", "O(1)", "O(n)", "O(log n)", "O(n²)", "O(1)"),
  q("Which data structure is commonly used to implement a priority queue?", "Heap", "Stack", "Simple linked list only", "Two-dimensional array only", "Heap"),
  q("In a binary tree, what is the maximum number of children a node can have?", "2", "1", "3", "Unlimited", "2"),
  q("Which data structure is commonly used in breadth-first search?", "Queue", "Stack", "Heap only", "Hash set only", "Queue"),
  q("Which data structure is commonly used in depth-first search?", "Stack", "Queue", "Priority queue", "Circular buffer only", "Stack"),
  q("What is a collision in a hash table?", "Two keys map to the same hash index", "Two arrays have equal lengths", "A node has no parent", "A queue becomes empty", "Two keys map to the same hash index"),
  q("Which data structure is suitable for representing hierarchical relationships?", "Tree", "Stack", "Queue", "Flat array only", "Tree")
]);

addTopic("Software Engineer", "Algorithms", [
  q("Which algorithmic technique repeatedly divides a sorted search space into halves?", "Binary search", "Linear search", "Bubble sort", "Selection sort", "Binary search"),
  q("What prerequisite is required for standard binary search on an array?", "The array must be sorted", "The array must contain only positive values", "The array must have an even length", "The array must contain unique values", "The array must be sorted"),
  q("What is the worst-case time complexity of linear search?", "O(n)", "O(1)", "O(log n)", "O(n log n)", "O(n)"),
  q("What is the worst-case time complexity of merge sort?", "O(n log n)", "O(n²)", "O(log n)", "O(1)", "O(n log n)"),
  q("Which sorting algorithm repeatedly compares adjacent elements and swaps them when out of order?", "Bubble sort", "Merge sort", "Quick sort", "Counting sort", "Bubble sort"),
  q("What is the main idea of a greedy algorithm?", "Make a locally optimal choice at each step", "Try every possible arrangement", "Always divide the input into equal halves", "Store every subproblem result", "Make a locally optimal choice at each step"),
  q("Which technique stores results of overlapping subproblems to avoid repeated computation?", "Dynamic programming", "Linear search", "Bubble sort", "Randomized selection", "Dynamic programming"),
  q("What is the average time complexity of quicksort?", "O(n log n)", "O(n²)", "O(log n)", "O(1)", "O(n log n)"),
  q("What does Big-O notation describe?", "An asymptotic upper bound on growth", "Exact execution time in seconds", "The number of lines in code", "The programming language used", "An asymptotic upper bound on growth"),
  q("Which graph traversal algorithm explores neighbors level by level?", "Breadth-first search", "Depth-first search", "Binary search", "Insertion sort", "Breadth-first search")
]);

addTopic("Software Engineer", "SQL and databases", [
  q("Which SQL statement retrieves data from a table?", "SELECT", "INSERT", "UPDATE", "DELETE", "SELECT"),
  q("Which SQL clause filters rows before grouping?", "WHERE", "HAVING", "ORDER BY", "GROUP BY", "WHERE"),
  q("Which clause filters grouped results after aggregation?", "HAVING", "WHERE", "LIMIT", "DISTINCT", "HAVING"),
  q("Which SQL command adds a new row to a table?", "INSERT INTO", "ALTER TABLE", "DROP TABLE", "SELECT", "INSERT INTO"),
  q("Which constraint uniquely identifies each row in a table?", "PRIMARY KEY", "FOREIGN KEY", "DEFAULT", "CHECK", "PRIMARY KEY"),
  q("What is the purpose of a foreign key?", "To enforce a relationship with a key in another or the same table", "To encrypt every database row", "To sort table records", "To create duplicate primary keys", "To enforce a relationship with a key in another or the same table"),
  q("Which SQL function counts rows?", "COUNT()", "SUM()", "AVG()", "ROUND()", "COUNT()"),
  q("Which JOIN returns only rows with matching values in both tables?", "INNER JOIN", "LEFT JOIN", "CROSS JOIN", "FULL OUTER JOIN", "INNER JOIN"),
  q("What is database normalization intended to reduce?", "Data redundancy and update anomalies", "The number of SQL keywords", "The number of database users", "The need for primary keys", "Data redundancy and update anomalies"),
  q("Which SQL command modifies existing rows?", "UPDATE", "INSERT", "CREATE", "TRUNCATE", "UPDATE")
]);

addTopic("Software Engineer", "Git and GitHub", [
  q("What is Git?", "A distributed version control system", "A programming language", "A relational database", "A web browser", "A distributed version control system"),
  q("Which command initializes a Git repository?", "git init", "git start", "git create", "git build", "git init"),
  q("Which command stages changes for the next commit?", "git add", "git push", "git pull", "git clone", "git add"),
  q("Which command records staged changes in the local repository?", "git commit", "git status", "git fetch", "git branch", "git commit"),
  q("Which command copies a remote repository to your local machine?", "git clone", "git merge", "git reset", "git log", "git clone"),
  q("What does git status show?", "The current state of the working tree and staging area", "The remote server's CPU usage", "All GitHub users", "The contents of every remote branch", "The current state of the working tree and staging area"),
  q("Which command uploads local commits to a remote repository?", "git push", "git add", "git init", "git diff", "git push"),
  q("What is a Git branch used for?", "Developing changes independently from another line of work", "Deleting the repository history automatically", "Encrypting source code", "Installing project dependencies", "Developing changes independently from another line of work"),
  q("What does git pull generally do?", "Fetches remote changes and integrates them into the current branch", "Uploads all local changes", "Creates a new repository", "Deletes untracked files", "Fetches remote changes and integrates them into the current branch"),
  q("What is a merge conflict?", "A situation where Git cannot automatically reconcile competing changes", "A failed internet connection in every case", "A missing Git installation", "A deleted GitHub account", "A situation where Git cannot automatically reconcile competing changes")
]);

addTopic("Software Engineer", "Basic networking", [
  q("What does IP stand for in computer networking?", "Internet Protocol", "Internal Program", "Integrated Port", "Information Process", "Internet Protocol"),
  q("Which device forwards packets between different networks?", "Router", "Keyboard", "Monitor", "Printer", "Router"),
  q("What is the main purpose of DNS?", "Translate domain names into IP addresses", "Encrypt every file on a computer", "Assign MAC addresses to applications", "Compress network packets", "Translate domain names into IP addresses"),
  q("Which protocol is connection-oriented and provides reliable byte-stream delivery?", "TCP", "UDP", "IP", "ARP", "TCP"),
  q("Which protocol is commonly used for connectionless datagram delivery?", "UDP", "TCP", "FTP", "SMTP", "UDP"),
  q("What does a MAC address identify?", "A network interface at the data-link layer", "A website's domain name", "A user's email account", "A database table", "A network interface at the data-link layer"),
  q("Which device commonly connects devices within a local Ethernet network?", "Switch", "Scanner", "Projector", "Microphone", "Switch"),
  q("What is the purpose of DHCP?", "Automatically assign network configuration such as IP addresses", "Resolve domain names", "Encrypt web pages", "Transfer email attachments", "Automatically assign network configuration such as IP addresses"),
  q("Which OSI layer is responsible for routing between networks?", "Network layer", "Physical layer", "Session layer", "Presentation layer", "Network layer"),
  q("What does bandwidth generally describe?", "The data-carrying capacity of a communication link", "The physical length of a cable", "The number of files on a server", "The size of a computer monitor", "The data-carrying capacity of a communication link")
]);

addTopic("Software Engineer", "HTTP and APIs", [
  q("What does HTTP stand for?", "Hypertext Transfer Protocol", "High Transfer Text Program", "Host Transmission Technology Process", "Hyperlink Terminal Transfer Package", "Hypertext Transfer Protocol"),
  q("Which HTTP method is commonly used to retrieve a resource?", "GET", "POST", "DELETE", "PATCH", "GET"),
  q("Which HTTP method is commonly used to create a resource?", "POST", "GET", "HEAD", "OPTIONS", "POST"),
  q("What does HTTP status code 404 indicate?", "The requested resource was not found", "The request succeeded", "The server encountered an internal error", "Authentication succeeded", "The requested resource was not found"),
  q("What does HTTP status code 200 usually indicate?", "The request succeeded", "The resource was permanently moved", "The client is unauthorized", "The server is unavailable", "The request succeeded"),
  q("What is an API?", "An interface that allows software components to communicate", "A type of CPU", "A programming language compiler", "A database storage device", "An interface that allows software components to communicate"),
  q("Which data format is commonly used in REST API responses?", "JSON", "MP3", "JPEG only", "EXE", "JSON"),
  q("What does REST commonly use to identify resources?", "URIs", "CPU registers", "File extensions only", "Memory addresses", "URIs"),
  q("Which HTTP method is generally intended to replace a resource's representation?", "PUT", "GET", "HEAD", "TRACE", "PUT"),
  q("What is the purpose of an HTTP request header?", "To send additional metadata about the request", "To store the server's source code", "To define database tables", "To replace the request body in every case", "To send additional metadata about the request")
]);

// Continue with Software Engineer specialization in Part 4.
// ======================================================
// 1. SOFTWARE ENGINEER — SPECIALIZATION
// ======================================================

addTopic("Software Engineer", "Choose a development area", [
  q("Which development area primarily focuses on building the visual parts of websites?", "Frontend development", "Database administration", "Network routing", "Embedded hardware design", "Frontend development"),
  q("Which development area primarily handles server-side logic and APIs?", "Backend development", "Graphic design", "Quality assurance only", "Desktop publishing", "Backend development"),
  q("Which development area focuses on both client-side and server-side development?", "Full-stack development", "Frontend-only development", "Database-only development", "Network-only development", "Full-stack development"),
  q("Which area is primarily concerned with finding defects before software release?", "Software testing", "UI illustration", "Data entry", "Hardware manufacturing", "Software testing"),
  q("Which development area focuses on deploying and operating applications reliably?", "DevOps", "Frontend design", "Content writing", "Manual data entry", "DevOps"),
  q("Which area focuses on extracting insights from datasets?", "Data science", "Mobile UI design", "Network cabling", "Operating system installation", "Data science"),
  q("Which development area primarily creates applications for smartphones?", "Mobile development", "Backend database tuning only", "Web hosting only", "Desktop hardware repair", "Mobile development"),
  q("Which area focuses on protecting systems, networks, and applications from attacks?", "Cybersecurity", "Animation", "Frontend styling", "Spreadsheet formatting", "Cybersecurity"),
  q("Which factor should influence the choice of a development specialization?", "Interests, strengths, and project requirements", "Only the popularity of a programming language", "The shortest possible course", "Avoiding practical projects", "Interests, strengths, and project requirements"),
  q("What is a useful way to evaluate whether a development area suits you?", "Build a small project in that area", "Memorize its job title", "Avoid reading documentation", "Choose without exploring its work", "Build a small project in that area")
]);

addTopic("Software Engineer", "Learn the relevant framework or platform", [
  q("What is a software framework?", "A reusable structure that provides conventions and tools for building applications", "A physical computer component", "A database record", "A programming error", "A reusable structure that provides conventions and tools for building applications"),
  q("What is a major advantage of using a framework?", "It provides reusable components and established patterns", "It eliminates the need to understand programming", "It guarantees zero bugs", "It automatically writes every business requirement", "It provides reusable components and established patterns"),
  q("Which framework is commonly used for building React applications?", "React", "MySQL", "Git", "Apache Kafka", "React"),
  q("Which Java framework is commonly used to build backend applications?", "Spring Boot", "Bootstrap", "NumPy", "Figma", "Spring Boot"),
  q("Which framework is commonly used for building Python web applications?", "Django", "React", "Bootstrap", "Docker", "Django"),
  q("What should you consult when learning a framework's official features?", "Official documentation", "Random code snippets only", "Unverified social media posts", "Unrelated language tutorials", "Official documentation"),
  q("What does a framework's convention generally provide?", "A consistent way to organize and build applications", "A guarantee that all code is secure", "A replacement for testing", "A fixed database password", "A consistent way to organize and build applications"),
  q("Why is it useful to understand a framework's underlying language?", "It helps understand and debug framework behavior", "It makes documentation unnecessary", "It removes the need for APIs", "It prevents all runtime errors", "It helps understand and debug framework behavior"),
  q("What is a dependency in a software project?", "An external package or library the project relies on", "A comment in source code", "A hardware input device", "A user interface color", "An external package or library the project relies on"),
  q("What is a good first step when adopting a new framework?", "Build a small application using its basic concepts", "Immediately build a large production system", "Skip installation instructions", "Avoid learning its project structure", "Build a small application using its basic concepts")
]);

addTopic("Software Engineer", "Build real-world applications", [
  q("What should be identified before designing an application?", "User requirements and the problem being solved", "The final color palette only", "The number of source files only", "The deployment provider only", "User requirements and the problem being solved"),
  q("What is an MVP in software development?", "A minimum viable product with enough features to validate the core idea", "A maximum version with every possible feature", "A programming language", "A database backup format", "A minimum viable product with enough features to validate the core idea"),
  q("Why should an application validate user input?", "To prevent invalid data and reduce security risks", "To increase the number of buttons", "To avoid using a database", "To replace authentication", "To prevent invalid data and reduce security risks"),
  q("What is the purpose of separating an application into modules?", "To improve organization, maintainability, and reuse", "To make every file dependent on every other file", "To prevent testing", "To increase duplicated code", "To improve organization, maintainability, and reuse"),
  q("What is a common purpose of a database in an application?", "Persist application data", "Render CSS styles", "Compile JavaScript", "Replace the operating system", "Persist application data"),
  q("What does responsive design help an application do?", "Adapt its layout to different screen sizes", "Run without a server", "Encrypt database backups", "Automatically fix API errors", "Adapt its layout to different screen sizes"),
  q("Why should application errors be handled gracefully?", "To provide useful feedback and avoid unexpected failures", "To hide every error from developers", "To skip input validation", "To disable logging", "To provide useful feedback and avoid unexpected failures"),
  q("What is a software requirement?", "A documented capability or constraint the system must satisfy", "A random line of code", "A database index", "A browser extension", "A documented capability or constraint the system must satisfy"),
  q("What is technical debt?", "Future maintenance cost caused by shortcuts or suboptimal design choices", "Money paid for a domain name", "The total size of a source-code repository", "A mandatory cloud subscription", "Future maintenance cost caused by shortcuts or suboptimal design choices"),
  q("Which practice helps ensure a project can be maintained by other developers?", "Clear structure, readable code, and documentation", "Using unexplained variable names", "Putting all code in one huge file", "Avoiding version control", "Clear structure, readable code, and documentation")
]);

addTopic("Software Engineer", "Learn testing", [
  q("What is unit testing?", "Testing a small isolated unit of code", "Testing an entire company network", "Testing only the deployment server", "Testing user documentation", "Testing a small isolated unit of code"),
  q("What is integration testing?", "Testing interactions between combined components", "Testing a single variable only", "Checking the spelling of comments", "Measuring monitor resolution", "Testing interactions between combined components"),
  q("What is regression testing?", "Checking that existing functionality still works after changes", "Testing only a brand-new feature", "Testing network cables", "Deleting old test cases", "Checking that existing functionality still works after changes"),
  q("What is an assertion in a test?", "A condition that verifies an expected result", "A method to install packages", "A database connection string", "A version control branch", "A condition that verifies an expected result"),
  q("What is a test case?", "A defined input, execution condition, and expected result", "A complete application server", "A source-code license", "A deployment password", "A defined input, execution condition, and expected result"),
  q("What is the purpose of a mock object?", "To simulate a dependency during testing", "To permanently replace the production database", "To compile a program", "To create user accounts", "To simulate a dependency during testing"),
  q("Which test checks whether a system meets user requirements from an end-user perspective?", "Acceptance testing", "Unit testing only", "Static analysis only", "Code formatting", "Acceptance testing"),
  q("What does code coverage measure?", "How much of the code is exercised by tests", "How many developers wrote the code", "How many files are in a repository", "How quickly a user types", "How much of the code is exercised by tests"),
  q("When should a bug fix ideally be accompanied by a test?", "When the fix is made, to prevent the same defect from returning", "Only after the application is discontinued", "Never", "Only when changing the UI color", "When the fix is made, to prevent the same defect from returning"),
  q("What is the main purpose of automated testing?", "Run repeatable checks with less manual effort", "Remove the need for all human review", "Guarantee an application has no defects", "Automatically define business requirements", "Run repeatable checks with less manual effort")
]);

addTopic("Software Engineer", "Learn deployment", [
  q("What does deployment mean?", "Making an application available in its target environment", "Writing the first line of code", "Deleting the source repository", "Designing a database schema only", "Making an application available in its target environment"),
  q("What is a production environment?", "The environment where the application is used by real users", "A developer's temporary text editor", "A classroom whiteboard", "A local code formatting tool", "The environment where the application is used by real users"),
  q("What is a build process?", "Transforming source code and assets into deployable output", "Creating user passwords manually", "Deleting all dependencies", "Testing only the database", "Transforming source code and assets into deployable output"),
  q("Why should secrets such as API keys not be committed to a public repository?", "They could be exposed and misused", "They make source files too large", "They prevent code formatting", "They cannot be used by applications", "They could be exposed and misused"),
  q("What is an environment variable commonly used for?", "Providing configuration that differs between environments", "Replacing all application logic", "Storing every user password in plain text", "Writing CSS selectors", "Providing configuration that differs between environments"),
  q("What is a rollback?", "Returning a deployment to a previous working version", "Deleting the entire source history", "Changing every database column", "Disabling all user accounts", "Returning a deployment to a previous working version"),
  q("What does CI/CD commonly automate?", "Building, testing, and delivering software changes", "Writing business requirements", "Designing hardware circuits", "Replacing all code reviews", "Building, testing, and delivering software changes"),
  q("Why is HTTPS important for a deployed web application?", "It encrypts communication between clients and servers", "It makes every database query faster", "It removes the need for authentication", "It guarantees the server never fails", "It encrypts communication between clients and servers"),
  q("What should be checked after deploying an application?", "Application health, logs, and important user flows", "Only the repository name", "Only the developer's screen resolution", "Only the number of source files", "Application health, logs, and important user flows"),
  q("What is a domain name used for?", "Providing a human-readable address for an internet resource", "Storing application source code", "Encrypting database records", "Replacing a web server", "Providing a human-readable address for an internet resource")
]);

// ======================================================
// 2. JAVA DEVELOPER — FOUNDATION
// ======================================================

addTopic("Java Developer", "Introduction to Java and JVM", [
  q("Which organization originally developed Java?", "Sun Microsystems", "Microsoft", "IBM", "Apple", "Sun Microsystems"),
  q("Which file extension is commonly used for Java source files?", ".java", ".class", ".js", ".jar", ".java"),
  q("Which method is the standard entry point of a traditional Java application?", "public static void main(String[] args)", "public void start()", "private static int run()", "protected main()", "public static void main(String[] args)"),
  q("What does JVM stand for?", "Java Virtual Machine", "Java Variable Method", "Joint Virtual Memory", "Java Verified Module", "Java Virtual Machine"),
  q("What is the role of the Java compiler?", "Compile Java source code into bytecode", "Convert bytecode directly into HTML", "Create database tables", "Manage network routers", "Compile Java source code into bytecode"),
  q("Which keyword is used to create an object in Java?", "new", "create", "class", "object", "new"),
  q("Which package is imported automatically in Java?", "java.lang", "java.util", "java.io", "java.net", "java.lang"),
  q("Which statement prints text followed by a new line in Java?", "System.out.println()", "System.in.read()", "System.err.close()", "System.exit()", "System.out.println()"),
  q("What is Java bytecode?", "Platform-independent instructions executed by the JVM", "A type of HTML document", "A database query", "A CPU hardware component", "Platform-independent instructions executed by the JVM"),
  q("Which keyword declares a class in Java?", "class", "struct", "define", "function", "class")
]);

addTopic("Java Developer", "Installing JDK and setting up an IDE", [
  q(
    "What is the primary purpose of the JDK?",
    "To develop, compile and run Java applications",
    "To design database tables",
    "To manage computer hardware",
    "To create HTML web pages",
    "To develop, compile and run Java applications"
  ),
  q(
    "Which tool is used to compile Java source code?",
    "java",
    "javac",
    "javadoc",
    "jshell",
    "javac"
  ),
  q(
    "What is the file extension of a Java source file?",
    ".class",
    ".exe",
    ".java",
    ".jar",
    ".java"
  ),
  q(
    "What is the file extension of compiled Java bytecode?",
    ".java",
    ".class",
    ".txt",
    ".html",
    ".class"
  ),
  q(
    "Which command is commonly used to check the installed Java runtime version?",
    "javac -version",
    "java -version",
    "java --install",
    "jdk --check",
    "java -version"
  ),
  q(
    "What is the purpose of an IDE?",
    "To provide tools for writing, running and debugging code",
    "To replace the Java compiler",
    "To increase the computer's RAM",
    "To manage internet connectivity",
    "To provide tools for writing, running and debugging code"
  ),
  q(
    "Which environment variable commonly stores the JDK installation path?",
    "TEMP",
    "JAVA_HOME",
    "USERNAME",
    "SYSTEM_ROOT",
    "JAVA_HOME"
  ),
  q(
    "Why is the JDK's bin directory commonly added to the PATH variable?",
    "To access Java development commands from the terminal",
    "To increase program execution speed",
    "To store Java source files",
    "To automatically create Java classes",
    "To access Java development commands from the terminal"
  ),
  q(
    "Which command compiles a file named Hello.java?",
    "java Hello.java",
    "javac Hello.java",
    "compile Hello.java",
    "run Hello.java",
    "javac Hello.java"
  ),
  q(
    "Which command runs a compiled Java class named Hello?",
    "javac Hello",
    "java Hello.class",
    "java Hello",
    "run Hello",
    "java Hello"
  )
]);

addTopic("Java Developer", "Java program structure", [
  q(
    "Which keyword is used to define a class in Java?",
    "function",
    "class",
    "struct",
    "define",
    "class"
  ),
  q(
    "Which method is the conventional entry point of a Java application?",
    "start()",
    "run()",
    "main()",
    "execute()",
    "main()"
  ),
  q(
    "Which is the correct declaration of the main method?",
    "public static void main(String[] args)",
    "static public main(String args)",
    "void main()",
    "public void main(String[] args)",
    "public static void main(String[] args)"
  ),
  q(
    "Which symbol is used to terminate most Java statements?",
    ":",
    ".",
    ";",
    ",",
    ";"
  ),
  q(
    "Java is a case-sensitive language. What does this mean?",
    "Uppercase and lowercase letters are treated differently",
    "Java accepts only uppercase letters",
    "Java accepts only lowercase letters",
    "Variable names cannot contain capital letters",
    "Uppercase and lowercase letters are treated differently"
  ),
  q(
    "Which statement is used to display output in Java?",
    "print.console()",
    "System.out.println()",
    "Console.write()",
    "display()",
    "System.out.println()"
  ),
  q(
    "Which file extension is used to save Java source code?",
    ".class",
    ".java",
    ".jar",
    ".byte",
    ".java"
  ),
  q(
    "What is the purpose of curly braces in a Java class?",
    "To define the beginning and end of a code block",
    "To terminate statements",
    "To declare variables",
    "To import packages",
    "To define the beginning and end of a code block"
  ),
  q(
    "Which of the following is a valid single-line comment in Java?",
    "// This is a comment",
    "<!-- This is a comment -->",
    "# This is a comment",
    "** This is a comment",
    "// This is a comment"
  ),
  q(
    "What happens when a Java source file is successfully compiled?",
    "It is converted into Java bytecode",
    "It is converted directly into an HTML file",
    "It becomes a database",
    "It is converted into a text document",
    "It is converted into Java bytecode"
  )
]);

addTopic("Java Developer", "Variables and data types", [
  q("Which Java primitive type stores a single true or false value?", "boolean", "char", "int", "double", "boolean"),
  q("Which Java primitive type stores a single 16-bit Unicode character?", "char", "boolean", "float", "long", "char"),
  q("Which primitive type is commonly used for a 64-bit integer?", "long", "short", "byte", "float", "long"),
  q("What is the default value of an instance variable of type int in Java?", "0", "null", "1", "Undefined", "0"),
  q("Which keyword prevents reassignment of a variable after initialization?", "final", "static", "volatile", "transient", "final"),
  q("Which of the following is a reference type in Java?", "String", "int", "boolean", "double", "String"),
  q("What is widening conversion in Java?", "Converting a smaller compatible numeric type to a larger type", "Converting every object to a string", "Converting a class into an interface", "Converting a method into a constructor", "Converting a smaller compatible numeric type to a larger type"),
  q("Which cast is required to convert a double to an int explicitly?", "(int)", "(double)", "(boolean)", "(String)", "(int)"),
  q("What happens when an integer division operation divides 5 by 2 in Java?", "2", "2.5", "3", "Compilation error", "2"),
  q("Which wrapper class corresponds to the primitive int type?", "Integer", "Int", "NumberInt", "Long", "Integer")
]);

addTopic("Java Developer", "Operators and expressions", [
  q(
    "Which operator is used for modulus (remainder) in Java?",
    "/",
    "%",
    "//",
    "**",
    "%"
  ),
  q(
    "What is the result of 10 / 3 when both operands are integers in Java?",
    "3.33",
    "3",
    "4",
    "1",
    "3"
  ),
  q(
    "Which operator checks whether two values are equal?",
    "=",
    "==",
    "!=",
    "<=",
    "=="
  ),
  q(
    "What is the result of 5 + 3 * 2 in Java?",
    "16",
    "13",
    "11",
    "10",
    "11"
  ),
  q(
    "Which operator represents logical AND in Java?",
    "&",
    "||",
    "&&",
    "!",
    "&&"
  ),
  q(
    "What does the expression 10 != 5 evaluate to?",
    "true",
    "false",
    "10",
    "5",
    "true"
  ),
  q(
    "Which operator increments a variable by one?",
    "--",
    "++",
    "+=",
    "**",
    "++"
  ),
  q(
    "What is the result of 7 % 3?",
    "1",
    "2",
    "3",
    "0",
    "1"
  ),
  q(
    "Which operator is used for the ternary conditional expression in Java?",
    "??",
    "::",
    "?:",
    "->",
    "?:"
  ),
  q(
    "What is the value of x after executing int x = 5; x += 3;?",
    "5",
    "3",
    "8",
    "15",
    "8"
  )
]);

addTopic("Java Developer", "Conditional statements", [
  q(
    "Which statement executes a block of code only when a condition is true?",
    "if",
    "for",
    "while",
    "import",
    "if"
  ),
  q(
    "Which statement provides an alternative block when an if condition is false?",
    "else",
    "break",
    "continue",
    "return",
    "else"
  ),
  q(
    "Which keyword is used to check multiple conditions sequentially?",
    "else if",
    "otherwise",
    "repeat",
    "next",
    "else if"
  ),
  q(
    "Which data type must a Java if condition evaluate to?",
    "boolean",
    "int",
    "String",
    "char",
    "boolean"
  ),
  q(
    "Which statement is commonly used to select among multiple cases?",
    "switch",
    "while",
    "do",
    "for",
    "switch"
  ),
  q(
    "Which keyword is commonly used to exit a switch case and prevent fall-through?",
    "break",
    "continue",
    "return",
    "final",
    "break"
  ),
  q(
    "Which operator checks whether two values are equal?",
    "=",
    "==",
    "!=",
    ">",
    "=="
  ),
  q(
    "Which operator represents logical AND in Java?",
    "&&",
    "||",
    "!",
    "%",
    "&&"
  ),
  q(
    "Which operator represents logical OR in Java?",
    "&&",
    "||",
    "!",
    "^",
    "||"
  ),
  q(
    "Which operator reverses a boolean condition?",
    "!",
    "&&",
    "||",
    "==",
    "!"
  )
]);

addTopic("Java Developer", "Loops", [
  q(
    "Which loop is generally suitable when the number of iterations is known?",
    "for",
    "while",
    "do-while",
    "switch",
    "for"
  ),
  q(
    "Which loop checks its condition before executing its body?",
    "while",
    "do-while",
    "Both execute before checking",
    "Neither",
    "while"
  ),
  q(
    "Which loop guarantees that its body executes at least once?",
    "do-while",
    "while",
    "for",
    "enhanced for",
    "do-while"
  ),
  q(
    "Which loop is commonly used to traverse elements of an array without using an index?",
    "Enhanced for loop",
    "do-while loop",
    "while loop only",
    "switch loop",
    "Enhanced for loop"
  ),
  q(
    "Which keyword immediately terminates the nearest enclosing loop?",
    "break",
    "continue",
    "skip",
    "next",
    "break"
  ),
  q(
    "What does the continue statement do inside a loop?",
    "Skips the remaining statements in the current iteration",
    "Terminates the entire program",
    "Exits the loop permanently",
    "Restarts the program",
    "Skips the remaining statements in the current iteration"
  ),
  q(
    "How many times does this loop execute? for(int i = 0; i < 5; i++)",
    "5",
    "4",
    "6",
    "Infinite times",
    "5"
  ),
  q(
    "What is the output of for(int i = 1; i <= 3; i++) System.out.print(i);?",
    "123",
    "0123",
    "1234",
    "321",
    "123"
  ),
  q(
    "What can happen if a loop condition always remains true and there is no exit statement?",
    "The loop may run indefinitely",
    "The loop executes only once",
    "The compiler automatically stops the loop",
    "The loop always produces a compilation error",
    "The loop may run indefinitely"
  ),
  q(
    "How many times does the inner statement execute in the following nested loops? for(int i=0;i<2;i++) for(int j=0;j<3;j++)",
    "6",
    "5",
    "3",
    "2",
    "6"
  )
]);

// Continue with Java Developer foundation in Part 5.
// ======================================================
// 2. JAVA DEVELOPER — FOUNDATION (CONTINUED)
// ======================================================

addTopic("Java Developer", "Methods and parameters", [
  q("Which keyword specifies that a Java method does not return a value?", "void", "null", "static", "final", "void"),
  q("What is method overloading?", "Methods with the same name but different parameter lists", "Methods with different names but identical bodies", "A method calling itself", "A method declared outside a class", "Methods with the same name but different parameter lists"),
  q("What is a method parameter?", "A variable declared in the method's parameter list", "A value printed by the method", "A class constructor", "A package name", "A variable declared in the method's parameter list"),
  q("What is an argument?", "A value passed when invoking a method", "The return type of a method", "The method's access modifier", "The method's source file", "A value passed when invoking a method"),
  q("Which keyword returns a value from a method?", "return", "break", "continue", "extends", "return"),
  q("What is the return type of a method that returns an integer?", "int", "void", "String only", "boolean only", "int"),
  q("Which keyword allows a method to be called using the class name without creating an object?", "static", "private", "final", "abstract", "static"),
  q("What is recursion in Java?", "A method calling itself", "A method calling only constructors", "A method without a return type", "A method that cannot accept arguments", "A method calling itself"),
  q("Which statement about Java argument passing is correct?", "Java passes arguments by value", "Java always passes objects by reference", "Java passes primitive values by reference", "Java does not support method arguments", "Java passes arguments by value"),
  q("What happens if a non-void method can reach its end without returning a value?", "Compilation error", "It automatically returns zero", "It automatically returns null", "The JVM skips the method", "Compilation error")
]);

addTopic("Java Developer", "Arrays and strings", [
  // Arrays
  q("Which syntax correctly declares an integer array in Java?", "int[] numbers;", "array int numbers;", "int numbers array;", "numbers[] int;", "int[] numbers;"),
  q("What is the index of the first element in a Java array?", "0", "1", "-1", "Depends on array size", "0"),
  q("How do you get the length of an array named data?", "data.length", "data.length()", "data.size()", "length(data)", "data.length"),
  q("What is the last valid index of an array containing 8 elements?", "7", "8", "9", "6", "7"),
  q("Which exception occurs when accessing an invalid array index?", "ArrayIndexOutOfBoundsException", "NullPointerException", "IOException", "NumberFormatException", "ArrayIndexOutOfBoundsException"),
  q("Which statement creates an integer array of size 5?", "int[] a = new int[5];", "int a = new int(5);", "array a = int[5];", "int[5] a;", "int[] a = new int[5];"),
  q("What is the default value of elements in a newly created int array?", "0", "null", "1", "Undefined", "0"),
  q("Which loop is commonly used to visit every element in an array?", "for loop", "switch statement", "if statement", "try block", "for loop"),
  q("What is the time complexity of reading an array element by index?", "O(1)", "O(n)", "O(log n)", "O(n²)", "O(1)"),
  q("Which utility class provides the sort method for Java arrays?", "Arrays", "Collections", "Objects", "System", "Arrays"),

  // Strings
  q("Which Java class represents an immutable sequence of characters?", "String", "StringBuilder", "StringBuffer", "Character", "String"),
  q("Which method compares the contents of two Java strings?", "equals()", "==", "compareReference()", "same()", "equals()"),
  q("What does the == operator compare when used with two String references?", "Whether both references point to the same object", "Whether their contents are always equal", "Whether their lengths are equal", "Whether both strings are empty", "Whether both references point to the same object"),
  q("Which method returns the number of characters in a Java String?", "length()", "size()", "count()", "capacity()", "length()"),
  q("Which method converts a string to uppercase?", "toUpperCase()", "upper()", "uppercase()", "toCapital()", "toUpperCase()"),
  q("Which method returns the character at a specified index?", "charAt()", "getChar()", "characterAt()", "indexChar()", "charAt()"),
  q("What does String.substring(1, 4) return?", "Characters at indices 1, 2, and 3", "Characters at indices 1 through 4 inclusive", "Only the character at index 4", "The first four characters", "Characters at indices 1, 2, and 3"),
  q("Which class is preferred for efficient mutable string operations in single-threaded code?", "StringBuilder", "String", "Integer", "Character", "StringBuilder"),
  q("What does trim() do to a Java string?", "Removes leading and trailing whitespace as defined by the method", "Removes every space inside the string", "Converts the string to lowercase", "Reverses the string", "Removes leading and trailing whitespace as defined by the method"),
  q("Which method checks whether a string contains a particular sequence of characters?", "contains()", "includesText()", "has()", "findString()", "contains()")
]);

// ======================================================
// 2. JAVA DEVELOPER — CORE
// ======================================================

addTopic("Java Developer", "Object-Oriented Programming", [
  q("Which keyword is used to define a class in Java?", "class", "struct", "object", "define", "class"),
  q("Which keyword creates a new object?", "new", "this", "super", "extends", "new"),
  q("Which OOP principle restricts direct access to internal object data?", "Encapsulation", "Inheritance", "Polymorphism", "Recursion", "Encapsulation"),
  q("Which keyword refers to the immediate parent class in Java?", "super", "this", "parent", "base", "super"),
  q("Which keyword prevents a class from being subclassed?", "final", "static", "abstract", "protected", "final"),
  q("Can a Java class extend more than one class directly?", "No", "Yes, without restriction", "Only if both are abstract", "Only if both have no methods", "No"),
  q("Which keyword declares that a class implements an interface?", "implements", "extends", "inherits", "interface", "implements"),
  q("What is runtime polymorphism in Java commonly achieved through?", "Method overriding and dynamic method dispatch", "Method overloading only", "Constructor overloading only", "Variable declaration", "Method overriding and dynamic method dispatch"),
  q("Which access modifier allows access from anywhere, subject to module and enclosing-type accessibility rules?", "public", "private", "protected", "default", "public"),
  q("What is an abstract class?", "A class that cannot be instantiated directly and may declare abstract methods", "A class that contains only static variables", "A class that cannot have constructors", "A class that must be final", "A class that cannot be instantiated directly and may declare abstract methods")
]);

addTopic("Java Developer", "Constructors and access modifiers", [
  q("What is a constructor in Java?", "A special member used to initialize objects", "A method that destroys objects", "A variable declared inside a class", "An interface method", "A special member used to initialize objects"),
  q("Which statement about a constructor's name is correct?", "It must have the same name as its class", "It must always be named main", "It must start with create", "It can have any name", "It must have the same name as its class"),
  q("Does a constructor have a return type?", "No, not even void", "Yes, it must return void", "Yes, it must return an object", "Only when overloaded", "No, not even void"),
  q("When does Java provide a default no-argument constructor?", "When no constructor is declared in the class", "Whenever a class has a private field", "When a class extends another class", "Whenever main() is declared", "When no constructor is declared in the class"),
  q("What is constructor overloading?", "Defining multiple constructors with different parameter lists", "Calling a constructor repeatedly", "Overriding a constructor in a subclass", "Creating constructors outside a class", "Defining multiple constructors with different parameter lists"),
  q("Which keyword refers to the current object?", "this", "super", "static", "final", "this"),
  q("Which access modifier restricts access to members within the declaring class?", "private", "public", "protected", "static", "private"),
  q("Which access level applies when no access modifier is specified?", "Package-private", "Public", "Private", "Protected", "Package-private"),
  q("What does the protected access modifier generally allow?", "Access within the same package and through subclass access in other packages", "Access only within the declaring class", "Access only from unrelated classes in other packages", "Access only from static methods", "Access within the same package and through subclass access in other packages"),
  q("Which statement about constructors and inheritance is correct?", "Constructors are not inherited by subclasses", "Constructors are inherited like ordinary methods", "Every subclass must use a private constructor", "Constructors can be overridden", "Constructors are not inherited by subclasses")
]);

addTopic("Java Developer", "Inheritance and polymorphism", [
  q("Which keyword is used when one Java class inherits from another class?", "extends", "implements", "inherits", "super", "extends"),
  q("Which keyword refers to the immediate superclass from a subclass?", "super", "this", "parent", "base", "super"),
  q("What is method overriding?", "Redefining an inherited method with a compatible signature in a subclass", "Defining methods with different parameter lists in one class", "Defining two constructors", "Calling a method recursively", "Redefining an inherited method with a compatible signature in a subclass"),
  q("Which annotation indicates that a method is intended to override an inherited method?", "@Override", "@Inherited", "@Overload", "@Super", "@Override"),
  q("Which type of polymorphism is commonly achieved through method overloading?", "Compile-time polymorphism", "Runtime polymorphism", "Dynamic loading", "Data abstraction", "Compile-time polymorphism"),
  q("Runtime polymorphism in Java is commonly achieved through which feature?", "Method overriding", "Constructor overloading", "Static variable declaration", "Package importing", "Method overriding"),
  q("Can a Java class directly extend two classes?", "No, Java supports single class inheritance", "Yes, without restriction", "Yes, if both classes are abstract", "Yes, if both classes have constructors", "No, Java supports single class inheritance"),
  q("Which keyword prevents a class from being extended?", "final", "static", "abstract", "volatile", "final"),
  q("What is the result of assigning a subclass object to a superclass reference?", "It is allowed through upcasting", "It is always a compilation error", "The subclass object is destroyed", "The reference becomes null", "It is allowed through upcasting"),
  q("Which method is selected at runtime when an overridden instance method is called through a superclass reference?", "The implementation belonging to the actual object type", "Always the superclass implementation", "Always the first method in the file", "A random implementation", "The implementation belonging to the actual object type")
]);

addTopic("Java Developer", "Abstraction and interfaces", [
  q("What is abstraction in object-oriented programming?", "Hiding implementation details and exposing essential behaviour", "Copying all variables into another class", "Making every field public", "Creating multiple objects automatically", "Hiding implementation details and exposing essential behaviour"),
  q("Which keyword declares an abstract class in Java?", "abstract", "interface", "implements", "virtual", "abstract"),
  q("Can an abstract class be instantiated directly?", "No", "Yes, always", "Only when it has no methods", "Only when it is public", "No"),
  q("Which keyword declares an interface?", "interface", "implements", "extends", "abstractClass", "interface"),
  q("Which keyword does a class use to implement an interface?", "implements", "extends", "inherits", "super", "implements"),
  q("Can a Java class implement multiple interfaces?", "Yes", "No", "Only two interfaces", "Only if all methods are static", "Yes"),
  q("Which statement about an abstract method is correct?", "It is declared without a method body", "It must always be private", "It must contain a complete implementation", "It cannot have a return type", "It is declared without a method body"),
  q("What is the purpose of an interface?", "To define a contract that implementing classes agree to provide", "To store only local variables", "To create objects directly", "To replace every Java class", "To define a contract that implementing classes agree to provide"),
  q("What are fields declared in a Java interface implicitly?", "public static final", "private volatile", "protected transient", "public abstract", "public static final"),
  q("Which feature allows an interface to provide a method implementation that implementing classes may inherit?", "Default method", "Constructor", "Instance initializer", "Finalizer", "Default method")
]);

addTopic("Java Developer", "Collections Framework", [
  q("Which Java collection interface represents an ordered collection that allows duplicates?", "List", "Set", "Map", "Queue only", "List"),
  q("Which collection does not allow duplicate elements?", "Set", "List", "ArrayList", "LinkedList", "Set"),
  q("Which implementation provides a resizable array?", "ArrayList", "HashSet", "TreeMap", "PriorityQueue", "ArrayList"),
  q("Which implementation stores key-value pairs and generally provides average O(1) lookup?", "HashMap", "ArrayList", "LinkedList", "TreeSet", "HashMap"),
  q("Which implementation maintains elements in sorted order?", "TreeSet", "HashSet", "ArrayList", "Vector", "TreeSet"),
  q("Which interface represents a collection designed for processing elements in FIFO order?", "Queue", "Map", "Set", "List", "Queue"),
  q("Which method adds an element to an ArrayList?", "add()", "put()", "insertValue()", "appendItem()", "add()"),
  q("Which method retrieves an element at a specified index from a List?", "get()", "fetch()", "readAt()", "valueOf()", "get()"),
  q("What is the average-case time complexity of searching for a key in a well-distributed HashMap?", "O(1)", "O(n)", "O(log n)", "O(n²)", "O(1)"),
  q("Which interface is commonly used to traverse a collection one element at a time?", "Iterator", "Comparator", "Serializable", "Runnable", "Iterator")
]);

addTopic("Java Developer", "Exception handling", [
  q("Which block contains code that may throw an exception?", "try", "catch", "finally", "throw", "try"),
  q("Which block handles an exception thrown from a try block?", "catch", "finally", "throws", "import", "catch"),
  q("Which block generally executes whether an exception occurs or not?", "finally", "try", "throw", "assert", "finally"),
  q("Which keyword explicitly throws an exception?", "throw", "throws", "catch", "final", "throw"),
  q("Which keyword declares exceptions that a method may pass to its caller?", "throws", "throw", "try", "finally", "throws"),
  q("Which of the following is a checked exception?", "IOException", "NullPointerException", "ArithmeticException", "ArrayIndexOutOfBoundsException", "IOException"),
  q("Which is the parent class of most Java exception and error types?", "Throwable", "Object only", "RuntimeException", "Exception only", "Throwable"),
  q("Which exception can occur when calling a method on a null reference?", "NullPointerException", "IOException", "SQLException", "ClassNotFoundException", "NullPointerException"),
  q("What is the purpose of a custom exception?", "To represent an application-specific exceptional condition", "To replace every built-in data type", "To stop the JVM from running", "To declare a new package", "To represent an application-specific exceptional condition"),
  q("What happens if an exception is not caught by the current method or its callers?", "It can propagate to the thread's uncaught-exception handler", "It is always ignored", "It automatically becomes a checked exception", "It always returns null", "It can propagate to the thread's uncaught-exception handler")
]);

// Continue Java Developer core in Part 6.
// ==========================================
// JAVA DEVELOPER - CORE
// ==========================================

addTopic("Java Developer", "Generics", [
  q("What is the main purpose of generics in Java?", "To improve graphics", "To provide compile-time type safety", "To execute code faster", "To manage threads", "To provide compile-time type safety"),
  q("Which syntax declares a generic class with type parameter T?", "class Box(T)", "class Box[T]", "class Box<T>", "class<T> Box", "class Box<T>"),
  q("What does List<String> ensure?", "The list stores only String values through its generic type", "The list stores only integers", "The list cannot be modified", "The list is automatically sorted", "The list stores only String values through its generic type"),
  q("Which symbol represents an unknown type in Java generics?", "T", "?", "*", "#", "?"),
  q("Which wildcard allows a method to accept a list of Number or its subclasses?", "List<? super Number>", "List<? extends Number>", "List<Number?>", "List<Number*>", "List<? extends Number>"),
  q("What is type erasure?", "Converting Java code into machine code", "Removing generic type information during compilation", "Deleting unused objects at runtime", "Converting classes into interfaces", "Removing generic type information during compilation"),
  q("Which of these is NOT allowed when creating a generic type parameter?", "Using a type parameter in a method argument", "Using a type parameter as a field type", "Creating an array directly with new T[10]", "Using a type parameter in a return type", "Creating an array directly with new T[10]"),
  q("What does <T extends Comparable<T>> mean?", "T must be a subclass of String", "T must implement or inherit Comparable<T>", "T must be a primitive type", "T cannot be used in collections", "T must implement or inherit Comparable<T>"),
  q("Which declaration defines a generic method?", "void print(T value)", "<T> void print(T value)", "generic void print(value)", "void<T> print(value)", "<T> void print(T value)"),
  q("Why can't Java use primitive types directly as generic type arguments?", "Generics support reference types, not primitive types", "Primitive types cannot be stored in memory", "Java converts all primitives into Strings", "Primitive types cannot be compared", "Generics support reference types, not primitive types")
]);

addTopic("Java Developer", "File handling", [
  q("Which class is commonly used to represent a file or directory path in Java's traditional I/O API?", "File", "Scanner", "Thread", "StringBuilder", "File"),
  q("Which class reads character data from a text file?", "FileOutputStream", "FileReader", "FileWriter", "PrintStream", "FileReader"),
  q("Which class writes character data to a text file?", "FileReader", "BufferedReader", "FileWriter", "InputStream", "FileWriter"),
  q("What is the purpose of BufferedReader?", "To read text efficiently using a buffer", "To encrypt a file", "To compress images", "To create directories", "To read text efficiently using a buffer"),
  q("Which method reads a line of text from BufferedReader?", "read()", "readLine()", "nextLine()", "getLine()", "readLine()"),
  q("Which Java construct automatically closes resources that implement AutoCloseable?", "try-catch", "try-finally only", "try-with-resources", "synchronized", "try-with-resources"),
  q("Which class is suitable for reading raw bytes from a file?", "FileInputStream", "FileReader", "BufferedReader", "PrintWriter", "FileInputStream"),
  q("Which package provides the modern Path and Files APIs?", "java.io", "java.nio.file", "java.util", "java.net", "java.nio.file"),
  q("Which method checks whether a file exists using the Files utility class?", "Files.exists(path)", "Files.open(path)", "Files.check(path)", "Files.read(path)", "Files.exists(path)"),
  q("What is serialization in Java?", "Converting an object into a byte stream", "Converting a String into an integer", "Sorting objects by memory address", "Compiling a class at runtime", "Converting an object into a byte stream")
]);

addTopic("Java Developer", "Java 8+ features", [
  q("Which major feature was introduced in Java 8?", "Lambda expressions", "Pointers", "Operator overloading", "Multiple class inheritance", "Lambda expressions"),
  q("What is a functional interface?", "An interface with exactly one abstract method", "An interface with no methods", "An interface containing only static methods", "An interface that cannot be implemented", "An interface with exactly one abstract method"),
  q("Which annotation indicates that an interface is intended to be a functional interface?", "@FunctionalInterface", "@Lambda", "@SingleMethod", "@Interface", "@FunctionalInterface"),
  q("Which symbol is used in Java lambda expressions?", "->", "::", "=>", "<-", "->"),
  q("What is the primary purpose of the Java Stream API?", "To process sequences of elements using declarative operations", "To create network connections", "To manage operating system processes", "To replace all Java collections", "To process sequences of elements using declarative operations"),
  q("Which Stream operation selects elements that satisfy a condition?", "filter()", "map()", "count()", "forEach()", "filter()"),
  q("Which Stream operation transforms each element into another value?", "map()", "filter()", "limit()", "count()", "map()"),
  q("What is the purpose of Optional in Java?", "To represent a value that may or may not be present", "To declare a mandatory constructor", "To create a new thread", "To store only primitive values", "To represent a value that may or may not be present"),
  q("Which operator is used for method references in Java?", "::", "->", ".", "=>", "::"),
  q("Which Java 8 class represents a date without time or time zone information?", "LocalDate", "DateTimeZone", "TimeOnly", "CalendarDate", "LocalDate")
]);

addTopic("Java Developer", "Data Structures and algorithms", [
  q("What is the time complexity of accessing an array element by index?", "O(n)", "O(log n)", "O(1)", "O(n log n)", "O(1)"),
  q("Which data structure follows LIFO order?", "Queue", "Stack", "Linked list", "Tree", "Stack"),
  q("Which data structure follows FIFO order?", "Stack", "Heap", "Queue", "Graph", "Queue"),
  q("What is the time complexity of binary search on a sorted array?", "O(n)", "O(log n)", "O(n²)", "O(1) always", "O(log n)"),
  q("Which traversal visits the left subtree, root, and then right subtree in a binary tree?", "Preorder", "Postorder", "Inorder", "Level order", "Inorder"),
  q("Which data structure is commonly used in breadth-first search?", "Stack", "Queue", "HashSet", "Priority queue only", "Queue"),
  q("What is the average-case lookup time of a well-implemented hash table?", "O(1)", "O(n²)", "O(log n)", "O(n log n)", "O(1)"),
  q("Which sorting algorithm repeatedly selects the smallest remaining element and places it in position?", "Merge sort", "Selection sort", "Quick sort", "Insertion sort", "Selection sort"),
  q("What is the worst-case time complexity of Quick Sort?", "O(log n)", "O(n)", "O(n log n)", "O(n²)", "O(n²)"),
  q("Which technique solves a problem by combining solutions to smaller overlapping subproblems?", "Greedy method", "Dynamic programming", "Linear search", "Bubble sort", "Dynamic programming")
]);

addTopic("Java Developer", "SQL and relational databases", [
  q("Which SQL statement retrieves data from a table?", "GET", "FETCH TABLE", "SELECT", "RETRIEVE", "SELECT"),
  q("Which clause filters rows before grouping?", "HAVING", "WHERE", "ORDER BY", "GROUP BY", "WHERE"),
  q("Which clause filters grouped results?", "WHERE", "ORDER BY", "HAVING", "DISTINCT", "HAVING"),
  q("Which SQL command adds a new row to a table?", "UPDATE", "INSERT INTO", "ALTER", "CREATE", "INSERT INTO"),
  q("Which command modifies existing rows in a table?", "UPDATE", "INSERT", "DROP", "SELECT", "UPDATE"),
  q("Which constraint uniquely identifies each row and does not allow NULL values?", "FOREIGN KEY", "CHECK", "PRIMARY KEY", "DEFAULT", "PRIMARY KEY"),
  q("Which JOIN returns only rows with matching values in both tables?", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN", "INNER JOIN", "INNER JOIN"),
  q("Which function counts the number of rows?", "SUM()", "COUNT()", "AVG()", "MAX()", "COUNT()"),
  q("Which keyword removes duplicate rows from a SELECT result?", "UNIQUE", "DISTINCT", "DIFFERENT", "REMOVE", "DISTINCT"),
  q("Which SQL command permanently removes a table definition and its data?", "DELETE", "REMOVE", "DROP TABLE", "TRUNCATE ROW", "DROP TABLE"),

  q("What does DBMS stand for?", "Database Management System", "Data Backup Management Software", "Digital Base Mapping System", "Database Monitoring Service", "Database Management System"),
  q("What is a primary key?", "A column that allows duplicate values", "A column or set of columns that uniquely identifies a row", "A column used only for sorting", "A column that stores encrypted data", "A column or set of columns that uniquely identifies a row"),
  q("What is a foreign key used for?", "To uniquely identify every database", "To establish a relationship between tables", "To encrypt a database", "To create a backup", "To establish a relationship between tables"),
  q("Which ACID property ensures that a transaction is completed entirely or not at all?", "Consistency", "Isolation", "Atomicity", "Durability", "Atomicity"),
  q("Which ACID property ensures committed changes survive system failure?", "Durability", "Isolation", "Atomicity", "Consistency", "Durability"),
  q("What is database normalization primarily intended to reduce?", "Query execution", "Data redundancy and update anomalies", "The number of tables to zero", "Database security", "Data redundancy and update anomalies"),
  q("What is a database index mainly used for?", "Improving data retrieval speed", "Deleting duplicate records automatically", "Encrypting columns", "Replacing primary keys", "Improving data retrieval speed"),
  q("What is a database transaction?", "A group of operations treated as one logical unit of work", "A database backup file", "A table relationship", "A type of SQL index", "A group of operations treated as one logical unit of work"),
  q("What is the purpose of a COMMIT statement?", "Undo all changes", "Permanently save the transaction's changes", "Delete the current table", "Create a new database", "Permanently save the transaction's changes"),
  q("Which normal form requires that each column contain atomic values and no repeating groups?", "First Normal Form (1NF)", "Second Normal Form (2NF)", "Third Normal Form (3NF)", "Boyce-Codd Normal Form", "First Normal Form (1NF)")
]);

addTopic("Java Developer", "DBMS", [
  q("What does DBMS stand for?", "Database Management System", "Data Backup Management Software", "Digital Base Mapping System", "Database Monitoring Service", "Database Management System"),
  q("What is a primary key?", "A column that allows duplicate values", "A column or set of columns that uniquely identifies a row", "A column used only for sorting", "A column that stores encrypted data", "A column or set of columns that uniquely identifies a row"),
  q("What is a foreign key used for?", "To uniquely identify every database", "To establish a relationship between tables", "To encrypt a database", "To create a backup", "To establish a relationship between tables"),
  q("Which ACID property ensures that a transaction is completed entirely or not at all?", "Consistency", "Isolation", "Atomicity", "Durability", "Atomicity"),
  q("Which ACID property ensures committed changes survive system failure?", "Durability", "Isolation", "Atomicity", "Consistency", "Durability"),
  q("What is database normalization primarily intended to reduce?", "Query execution", "Data redundancy and update anomalies", "The number of tables to zero", "Database security", "Data redundancy and update anomalies"),
  q("What is a database index mainly used for?", "Improving data retrieval speed", "Deleting duplicate records automatically", "Encrypting columns", "Replacing primary keys", "Improving data retrieval speed"),
  q("What is a database transaction?", "A group of operations treated as one logical unit of work", "A database backup file", "A table relationship", "A type of SQL index", "A group of operations treated as one logical unit of work"),
  q("What is the purpose of a COMMIT statement?", "Undo all changes", "Permanently save the transaction's changes", "Delete the current table", "Create a new database", "Permanently save the transaction's changes"),
  q("Which normal form requires that each column contain atomic values and no repeating groups?", "First Normal Form (1NF)", "Second Normal Form (2NF)", "Third Normal Form (3NF)", "Boyce-Codd Normal Form", "First Normal Form (1NF)")
]);

// ==========================================
// JAVA DEVELOPER - SPECIALIZATION
// ==========================================

addTopic("Java Developer", "Spring Boot", [
  q("What is Spring Boot primarily used for?", "Building production-ready Spring applications with less configuration", "Designing database schemas only", "Replacing the Java language", "Creating mobile operating systems", "Building production-ready Spring applications with less configuration"),
  q("Which annotation is commonly used on a Spring Boot main application class?", "@SpringApplication", "@SpringBootApplication", "@EnableJava", "@BootApplicationOnly", "@SpringBootApplication"),
  q("Which annotation marks a class as a REST controller in Spring?", "@Service", "@Repository", "@RestController", "@ComponentScan", "@RestController"),
  q("Which annotation maps HTTP GET requests to a controller method?", "@PostMapping", "@PutMapping", "@DeleteMapping", "@GetMapping", "@GetMapping"),
  q("What is dependency injection?", "Creating all dependencies manually inside every method", "Providing an object with the dependencies it needs", "Converting Java into SQL", "Running multiple applications at once", "Providing an object with the dependencies it needs"),
  q("Which annotation marks a class as a service-layer component?", "@Service", "@Entity", "@Table", "@PathVariable", "@Service"),
  q("What is the default embedded servlet container commonly used by Spring Boot web applications?", "Jetty", "Tomcat", "GlassFish", "WildFly", "Tomcat"),
  q("Which file commonly stores Spring Boot application configuration in YAML format?", "pom.xml", "application.yml", "settings.java", "spring.config.js", "application.yml"),
  q("What is the purpose of Spring Boot starters?", "To provide convenient dependency bundles for common features", "To generate Java bytecode manually", "To replace Maven and Gradle", "To create database records automatically", "To provide convenient dependency bundles for common features"),
  q("Which annotation is commonly used to inject a configuration value into a field?", "@Value", "@RequestBody", "@ResponseStatus", "@BeanName", "@Value")
]);

addTopic("Java Developer", "REST APIs", [
  q("What does REST stand for?", "Remote Execution Service Technology", "Representational State Transfer", "Reliable Server Transfer", "Resource Execution Standard Type", "Representational State Transfer"),
  q("Which HTTP method is conventionally used to retrieve a resource?", "POST", "GET", "PATCH", "DELETE", "GET"),
  q("Which HTTP method is conventionally used to create a resource?", "GET", "DELETE", "POST", "HEAD", "POST"),
  q("What does HTTP status code 200 indicate?", "Created", "Not Found", "OK", "Internal Server Error", "OK"),
  q("What does HTTP status code 201 usually indicate?", "Created", "Accepted", "No Content", "Bad Request", "Created"),
  q("What does HTTP status code 404 indicate?", "Unauthorized", "Not Found", "Forbidden", "Conflict", "Not Found"),
  q("Which format is commonly used to exchange structured data in REST APIs?", "JPEG", "JSON", "MP3", "EXE", "JSON"),
  q("What is the purpose of an API endpoint?", "To identify a resource or operation exposed by an API", "To store a browser password", "To compile a server application", "To encrypt a database", "To identify a resource or operation exposed by an API"),
  q("Which HTTP method is commonly used to partially update a resource?", "GET", "PATCH", "TRACE", "OPTIONS", "PATCH"),
  q("What is the purpose of an HTTP request header?", "To carry metadata about the request", "To permanently store server data", "To replace the request URL", "To execute SQL queries", "To carry metadata about the request")
]);

addTopic("Java Developer", "JDBC", [
  q("What is JDBC used for?", "Connecting Java applications to relational databases", "Creating user interfaces", "Managing Java threads", "Building HTML pages", "Connecting Java applications to relational databases"),
  q("Which JDBC interface represents a connection to a database?", "Statement", "Connection", "ResultSet", "Driver", "Connection"),
  q("Which JDBC method is commonly used to execute a SELECT query?", "executeQuery()", "executeUpdate()", "commitQuery()", "fetchRows()", "executeQuery()"),
  q("Which JDBC method is commonly used for INSERT, UPDATE, and DELETE statements?", "executeQuery()", "executeUpdate()", "read()", "next()", "executeUpdate()"),
  q("What is the purpose of PreparedStatement?", "To execute parameterized SQL statements", "To create Java classes", "To start a web server", "To render database tables in HTML", "To execute parameterized SQL statements"),
  q("Which JDBC object holds the rows returned by a query?", "Connection", "DriverManager", "ResultSet", "PreparedStatement", "ResultSet"),
  q("Why should database connections be closed after use?", "To release database and system resources", "To delete the database", "To reset the Java compiler", "To remove all query results", "To release database and system resources"),
  q("What is connection pooling?", "Reusing a managed set of database connections", "Creating a new database for every request", "Storing SQL queries in browser cookies", "Compressing database tables", "Reusing a managed set of database connections"),
  q("What is the purpose of a transaction in database integration?", "To group related database operations into a logical unit", "To convert SQL into JavaScript", "To automatically create user accounts", "To increase the size of a database", "To group related database operations into a logical unit"),
  q("Which approach helps prevent SQL injection when passing user input into a query?", "String concatenation", "PreparedStatement with parameters", "Building SQL with user input directly", "Disabling database constraints", "PreparedStatement with parameters")
]);

addTopic("Java Developer", "Git and GitHub", [
  q("What is Git?", "A distributed version control system", "A programming language", "A database management system", "A web browser", "A distributed version control system"),
  q("Which command initializes a new Git repository?", "git start", "git init", "git create", "git new", "git init"),
  q("Which command displays the current state of the working directory and staging area?", "git log", "git status", "git show", "git branch", "git status"),
  q("Which command stages changes for the next commit?", "git add", "git push", "git pull", "git merge", "git add"),
  q("Which command records staged changes in the local repository?", "git save", "git upload", "git commit", "git record", "git commit"),
  q("Which command displays the commit history?", "git history", "git log", "git status", "git branch", "git log"),
  q("Which command creates a new branch named feature?", "git new feature", "git branch feature", "git create feature", "git fork feature", "git branch feature"),
  q("What does git merge do?", "Combines changes from one branch into another", "Deletes all repository branches", "Downloads a remote repository", "Removes the commit history", "Combines changes from one branch into another"),
  q("What is GitHub primarily used for?", "Hosting Git repositories and supporting collaboration", "Compiling Java programs", "Replacing the Java compiler", "Managing computer memory", "Hosting Git repositories and supporting collaboration"),
  q("What is a pull request on GitHub?", "A proposal to merge changes from one branch into another for review", "A command to delete a repository", "A backup of the entire computer", "A method to compile source code", "A proposal to merge changes from one branch into another for review")
]);

addTopic("Java Developer", "Authentication", [
  q("What is authentication?", "Determining what actions a user is allowed to perform", "Verifying a user's identity", "Encrypting every database row", "Creating a user interface", "Verifying a user's identity"),
  q("What is authorization?", "Verifying a user's identity", "Determining what an authenticated user is allowed to access", "Generating a password", "Creating a session ID only", "Determining what an authenticated user is allowed to access"),
  q("Why should passwords be hashed before storage?", "To make them easier to display", "To avoid storing plaintext passwords", "To allow users to retrieve the original password", "To remove the need for HTTPS", "To avoid storing plaintext passwords"),
  q("Which is a suitable password-hashing algorithm?", "MD5", "SHA-1", "bcrypt", "Base64", "bcrypt"),
  q("What is the role of a session in web authentication?", "To maintain user authentication state across requests", "To store the application's source code", "To replace the database", "To compress HTTP responses", "To maintain user authentication state across requests"),
  q("What does JWT stand for?", "Java Web Token", "JSON Web Token", "JavaScript Web Transfer", "Joined Web Transaction", "JSON Web Token"),
  q("Which HTTP header commonly carries a bearer token?", "Content-Type", "Authorization", "Accept-Language", "Cache-Control", "Authorization"),
  q("Why is HTTPS important for authentication?", "It encrypts data exchanged between client and server", "It makes passwords shorter", "It removes the need for authentication", "It stores passwords in the browser", "It encrypts data exchanged between client and server"),
  q("What is multi-factor authentication?", "Using multiple usernames", "Using two or more different types of verification factors", "Changing a password every hour", "Using the same password twice", "Using two or more different types of verification factors"),
  q("What should an application do when a user's authentication token expires?", "Continue granting access indefinitely", "Require the user to authenticate again or use a valid refresh flow", "Store the expired token as a password", "Disable authorization checks", "Require the user to authenticate again or use a valid refresh flow")
]);

addTopic("Java Developer", "Backend project development", [
  q("What is the main responsibility of the backend in a web application?", "Handling business logic, data processing, and server-side operations", "Displaying CSS animations only", "Managing the user's monitor settings", "Designing icons only", "Handling business logic, data processing, and server-side operations"),
  q("Which architectural pattern separates an application into Model, View, and Controller?", "MVC", "FIFO", "DNS", "OSI", "MVC"),
  q("What is the responsibility of a controller in a typical MVC web application?", "Handling incoming requests and coordinating responses", "Storing all database files", "Defining CSS styles", "Managing operating system processes", "Handling incoming requests and coordinating responses"),
  q("Why should business logic generally be separated from controller methods?", "To improve maintainability, reuse, and testability", "To make every request slower", "To remove the need for a database", "To prevent the use of APIs", "To improve maintainability, reuse, and testability"),
  q("What is CRUD?", "Create, Read, Update, Delete", "Compile, Run, Upload, Download", "Connect, Retrieve, Use, Deploy", "Create, Replace, Undo, Drop", "Create, Read, Update, Delete"),
  q("What is the purpose of input validation in a backend application?", "To ensure incoming data meets expected rules", "To make database queries longer", "To hide all API endpoints", "To replace authentication", "To ensure incoming data meets expected rules"),
  q("Why should sensitive configuration values be kept out of source code?", "To reduce the risk of exposing credentials and secrets", "To improve CSS performance", "To make Java compile without dependencies", "To remove the need for environment variables", "To reduce the risk of exposing credentials and secrets"),
  q("What is logging used for in backend development?", "Recording application events and errors for diagnosis", "Replacing database backups", "Encrypting all user passwords", "Rendering frontend components", "Recording application events and errors for diagnosis"),
  q("What is unit testing intended to verify?", "Small individual units of code in isolation", "The entire production network only", "The visual appearance of every browser", "The physical server's temperature", "Small individual units of code in isolation"),
  q("Why should backend APIs return appropriate HTTP status codes?", "To communicate the outcome of a request clearly to clients", "To increase the size of JSON responses", "To prevent clients from sending requests", "To replace API documentation", "To communicate the outcome of a request clearly to clients")
]);

// ==========================================
// MERN DEVELOPER - FOUNDATION
// ==========================================

addTopic("MERN Developer", "HTML", [
  q("What does HTML stand for?", "HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Markup Language", "Home Tool Markup Language", "HyperText Markup Language"),
  q("Which HTML element represents the largest heading by default?", "<h1>", "<h6>", "<head>", "<header>", "<h1>"),
  q("Which HTML element creates a hyperlink?", "<link>", "<a>", "<href>", "<url>", "<a>"),
  q("Which attribute specifies the destination of a hyperlink?", "src", "alt", "href", "target", "href"),
  q("Which HTML element is used to display an image?", "<picture>", "<img>", "<image>", "<src>", "<img>"),
  q("Which attribute provides alternative text for an image?", "title", "alt", "name", "description", "alt"),
  q("Which HTML element is used to collect user input?", "<form>", "<input>", "<label>", "<fieldset>", "<form>"),
  q("Which input type is designed for email addresses?", "text", "mail", "email", "address", "email"),
  q("Which semantic HTML element represents the main content of a page?", "<section>", "<main>", "<article>", "<aside>", "<main>"),
  q("What is the purpose of the HTML lang attribute?", "To specify the document's language", "To set the page layout", "To link a stylesheet", "To define the character encoding", "To specify the document's language")
]);

addTopic("MERN Developer", "CSS", [
  q("What does CSS stand for?", "Computer Style Sheets", "Cascading Style Sheets", "Creative Styling System", "Colorful Style Syntax", "Cascading Style Sheets"),
  q("Which CSS property changes the text color?", "font-style", "color", "background-color", "text-decoration", "color"),
  q("Which selector targets an element with id=\"header\"?", ".header", "#header", "header()", "*header", "#header"),
  q("Which selector targets all elements with class=\"card\"?", "#card", "card", ".card", "@card", ".card"),
  q("Which CSS property controls the space inside an element's border?", "margin", "padding", "outline", "gap", "padding"),
  q("Which CSS property controls the space outside an element's border?", "padding", "border-spacing", "margin", "line-height", "margin"),
  q("Which layout system is designed for arranging items in one dimension?", "CSS Grid", "Flexbox", "Float layout", "Positioning only", "Flexbox"),
  q("Which CSS property changes the display behavior of an element?", "display", "visibility-mode", "element-type", "render", "display"),
  q("What does box-sizing: border-box do?", "Includes padding and border within the declared width and height", "Removes the element's padding", "Makes every element circular", "Adds margin to the declared width", "Includes padding and border within the declared width and height"),
  q("Which CSS rule is commonly used to apply styles based on screen width?", "@font-face", "@keyframes", "@media", "@import", "@media")
]);

addTopic("MERN Developer", "JavaScript fundamentals", [
  q("Which keyword declares a block-scoped variable that can be reassigned?", "const", "let", "static", "define", "let"),
  q("Which keyword declares a variable that cannot be reassigned?", "var", "let", "const", "mutable", "const"),
  q("What is the result of typeof null in JavaScript?", "\"null\"", "\"undefined\"", "\"object\"", "\"number\"", "\"object\""),
  q("Which operator checks both value and type equality?", "==", "=", "===", "!=", "==="),
  q("Which array method adds an element to the end of an array?", "pop()", "push()", "shift()", "slice()", "push()"),
  q("Which array method creates a new array by transforming each element?", "filter()", "forEach()", "map()", "find()", "map()"),
  q("What does NaN represent in JavaScript?", "Not a Number", "New Array Name", "Null and Nothing", "Negative Number", "Not a Number"),
  q("Which function converts a JSON string into a JavaScript value?", "JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()", "JSON.parse()"),
  q("What is the result of Boolean(0) in JavaScript?", "true", "false", "0", "undefined", "false"),
  q("Which syntax defines an arrow function?", "function => {}", "() => {}", "-> function {}", "func() -> {}", "() => {}")
]);

addTopic("MERN Developer", "Git and GitHub", [
  q("What is Git primarily used for?", "Version control", "Database management", "Image editing", "Web hosting only", "Version control"),
  q("Which command initializes a Git repository?", "git start", "git init", "git create", "git new", "git init"),
  q("Which command displays the current working tree status?", "git log", "git status", "git show", "git branch", "git status"),
  q("Which command stages changes for the next commit?", "git add", "git push", "git fetch", "git clone", "git add"),
  q("Which command creates a commit?", "git save", "git commit", "git upload", "git stage", "git commit"),
  q("Which command downloads a remote repository as a local copy?", "git pull", "git clone", "git merge", "git reset", "git clone"),
  q("Which command sends local commits to a remote repository?", "git push", "git status", "git init", "git diff", "git push"),
  q("What is a Git branch used for?", "Developing changes independently from another line of work", "Deleting the repository history", "Compressing source files", "Running automated tests", "Developing changes independently from another line of work"),
  q("Which command retrieves remote changes and integrates them into the current branch?", "git push", "git pull", "git init", "git clean", "git pull"),
  q("What is GitHub?", "A cloud-based platform for hosting and collaborating on Git repositories", "A programming language", "A database engine", "A JavaScript framework", "A cloud-based platform for hosting and collaborating on Git repositories")
]);

// ==========================================
// MERN DEVELOPER - CORE
// ==========================================

addTopic("MERN Developer", "React fundamentals", [
  q("What is React primarily used for?", "Building user interfaces", "Managing relational databases", "Creating operating systems", "Configuring network routers", "Building user interfaces"),
  q("Which function is commonly used to create a React component?", "A JavaScript function returning JSX", "A SQL query", "A CSS selector", "An HTML comment", "A JavaScript function returning JSX"),
  q("What is JSX?", "A syntax extension that lets developers write HTML-like markup in JavaScript", "A database query language", "A CSS preprocessor", "A JavaScript testing framework", "A syntax extension that lets developers write HTML-like markup in JavaScript"),
  q("Which React hook manages state in a function component?", "useEffect", "useState", "useRef", "useMemo", "useState"),
  q("What is the purpose of ReactDOM.createRoot()?", "To create a React root for rendering an application", "To create a database connection", "To define a CSS theme", "To start an Express server", "To create a React root for rendering an application"),
  q("What does React use to efficiently update the user interface?", "Virtual DOM and reconciliation", "SQL indexing", "Server-side file scanning", "CSS compilation only", "Virtual DOM and reconciliation"),
  q("Why should React list elements have stable keys?", "To help React identify items between renders", "To encrypt list values", "To sort the list alphabetically", "To prevent all state updates", "To help React identify items between renders"),
  q("What is the purpose of useEffect?", "To perform side effects in function components", "To declare CSS variables", "To create HTML elements directly", "To replace all event handlers", "To perform side effects in function components"),
  q("How can a React component receive data from its parent?", "Through props", "Through SQL tables", "Through CSS classes", "Through package.json", "Through props"),
  q("What does conditional rendering mean in React?", "Rendering different UI based on a condition", "Rendering every component twice", "Preventing all component updates", "Converting JSX into CSS", "Rendering different UI based on a condition")
]);

addTopic("MERN Developer", "Components", [
  q("What is a React component?", "A reusable piece of UI", "A database table", "A CSS property", "A browser extension", "A reusable piece of UI"),
  q("Which naming convention should be used for React component names?", "camelCase", "PascalCase", "snake_case", "UPPER_SNAKE_CASE", "PascalCase"),
  q("Which statement about function components is correct?", "They must extend React.Component", "They are JavaScript functions that return React elements or renderable values", "They cannot receive props", "They cannot use hooks", "They are JavaScript functions that return React elements or renderable values"),
  q("Why should a component generally return a single parent element or fragment?", "JSX requires one enclosing root element", "React does not support nested elements", "CSS requires it", "Components cannot contain text", "JSX requires one enclosing root element"),
  q("Which syntax creates a React fragment?", "<fragment></fragment>", "<></>", "<group></group>", "<root></root>", "<></>"),
  q("What is component composition?", "Building complex UIs by combining smaller components", "Combining CSS files into one image", "Converting React into Java", "Merging database tables", "Building complex UIs by combining smaller components"),
  q("What is the purpose of exporting a component?", "To make it available for import in other modules", "To automatically deploy it", "To convert it into HTML", "To store its state permanently", "To make it available for import in other modules"),
  q("Which syntax imports a default-exported component named Header?", "import { Header } from './Header'", "import Header from './Header'", "include Header from './Header'", "require Header './Header'", "import Header from './Header'"),
  q("What is a controlled React input?", "An input whose value is controlled by React state", "An input that cannot be changed", "An input controlled only by CSS", "An input that submits automatically", "An input whose value is controlled by React state"),
  q("Why should large React applications be divided into components?", "To improve reuse, organization, and maintainability", "To increase duplicate code", "To remove the need for JavaScript", "To prevent routing", "To improve reuse, organization, and maintainability")
]);

addTopic("MERN Developer", "Props and state", [
  q("What are props in React?", "Data passed from a parent component to a child", "Local variables stored in CSS", "Database credentials", "Browser history entries", "Data passed from a parent component to a child"),
  q("Are React props intended to be modified by the receiving component?", "Yes, directly", "No, they should be treated as read-only", "Only when using useEffect", "Only when using class components", "No, they should be treated as read-only"),
  q("What does useState return?", "A state value and a setter function", "A component and its CSS", "A promise and a callback", "A DOM node and an event", "A state value and a setter function"),
  q("What happens when a state setter updates state?", "React schedules a re-render when appropriate", "The browser closes", "The component is permanently deleted", "The page always reloads", "React schedules a re-render when appropriate"),
  q("Why should state not be mutated directly?", "React may not detect the change correctly and it breaks state update patterns", "JavaScript does not support objects", "State can only contain numbers", "It automatically deletes the component", "React may not detect the change correctly and it breaks state update patterns"),
  q("Which is the correct way to update a counter using its previous state?", "setCount(count + 1)", "setCount = count + 1", "setCount(prev => prev + 1)", "count++", "setCount(prev => prev + 1)"),
  q("What is lifting state up in React?", "Moving shared state to the closest common parent", "Moving CSS into a child component", "Storing state in localStorage only", "Moving all components into one file", "Moving shared state to the closest common parent"),
  q("Can a React component have multiple state variables?", "No", "Yes", "Only in class components", "Only when using Redux", "Yes"),
  q("What is the purpose of passing a callback function as a prop?", "To allow a child component to notify or trigger behavior in its parent", "To prevent the child from rendering", "To convert props into CSS", "To store passwords", "To allow a child component to notify or trigger behavior in its parent"),
  q("When should related values be grouped into one state object?", "When they represent related state that is updated together", "Whenever a component has any state", "Only when using arrays", "Never", "When they represent related state that is updated together")
]);

addTopic("MERN Developer", "Routing", [
  q("What is client-side routing?", "Changing displayed views based on the URL without a full page reload for each navigation", "Routing network packets between routers", "Connecting a database to SQL", "Changing CSS colors based on time", "Changing displayed views based on the URL without a full page reload for each navigation"),
  q("Which popular library provides routing for React applications?", "React Router", "Express SQL", "Mongoose Router", "Node Navigator", "React Router"),
  q("Which component is commonly used to declare a route in React Router?", "Route", "RouterLinkOnly", "Path", "NavigateTo", "Route"),
  q("Which component is commonly used to create navigation links in React Router?", "AnchorRoute", "Link", "RedirectURL", "Href", "Link"),
  q("What is the purpose of a URL parameter such as /users/:id?", "To capture a dynamic value from the URL", "To define a CSS class", "To store a password", "To create a database index", "To capture a dynamic value from the URL"),
  q("Which React Router hook reads parameters from the current route?", "useState", "useParams", "useEffect", "useRef", "useParams"),
  q("What is a nested route?", "A route rendered within another route's layout", "A route that has no URL", "A route stored in a database", "A route that only works offline", "A route rendered within another route's layout"),
  q("What is the purpose of a catch-all route?", "To handle URLs that do not match other defined routes", "To collect form data", "To cache API responses", "To create a database table", "To handle URLs that do not match other defined routes"),
  q("Which component provides a location for matched child routes in React Router?", "Outlet", "Fragment", "Portal", "Provider", "Outlet"),
  q("What is programmatic navigation?", "Navigating to another route through code", "Typing a URL manually", "Changing the page title only", "Refreshing the browser cache", "Navigating to another route through code")
]);

addTopic("MERN Developer", "API integration", [
  q("What is an API?", "A defined interface through which software systems communicate", "A type of CSS animation", "A database backup format", "A programming language", "A defined interface through which software systems communicate"),
  q("Which browser API is commonly used to make HTTP requests from JavaScript?", "fetch()", "console.log()", "setTimeout()", "querySelector()", "fetch()"),
  q("What does fetch() return?", "A Promise", "A String only", "A DOM element", "A CSS object", "A Promise"),
  q("Which method converts a JSON response body into a JavaScript value?", "response.text()", "response.json()", "response.parse()", "response.object()", "response.json()"),
  q("Why should code check response.ok after a fetch request?", "Fetch does not reject its promise for ordinary HTTP error status codes", "Fetch always returns invalid JSON", "It converts the response into HTML", "It automatically retries every request", "Fetch does not reject its promise for ordinary HTTP error status codes"),
  q("What is CORS?", "A browser security mechanism controlling cross-origin requests", "A JavaScript data type", "A database query language", "A React state hook", "A browser security mechanism controlling cross-origin requests"),
  q("Which HTTP method is commonly used to retrieve data from an API?", "POST", "GET", "DELETE", "PATCH", "GET"),
  q("What is the purpose of the Content-Type: application/json header?", "It indicates that the request body contains JSON", "It encrypts the request", "It identifies the user's browser", "It sets the API endpoint", "It indicates that the request body contains JSON"),
  q("What is an API response status code used for?", "To indicate the result of the HTTP request", "To store user credentials", "To select a CSS framework", "To define a database schema", "To indicate the result of the HTTP request"),
  q("Where should loading and error states usually be handled when fetching data in React?", "In component state or an appropriate data-fetching layer", "Only in CSS", "Inside package.json", "In the HTML title element", "In component state or an appropriate data-fetching layer")
]);

addTopic("MERN Developer", "Node.js", [
  q("What is Node.js?", "A JavaScript runtime built on the V8 engine", "A JavaScript CSS framework", "A relational database", "A browser-only library", "A JavaScript runtime built on the V8 engine"),
  q("Which engine executes JavaScript in Node.js?", "SpiderMonkey", "V8", "Chakra only", "WebKit", "V8"),
  q("Which command commonly runs a JavaScript file with Node.js?", "node app.js", "npm app.js", "run app.js", "javascript app.js", "node app.js"),
  q("What is npm primarily used for?", "Managing JavaScript packages and project scripts", "Managing operating system users", "Creating SQL databases", "Designing HTML layouts", "Managing JavaScript packages and project scripts"),
  q("Which file commonly contains Node.js project metadata and dependencies?", "index.html", "package.json", "style.css", "config.xml", "package.json"),
  q("Which Node.js module provides file system operations?", "http", "fs", "pathway", "eventsOnly", "fs"),
  q("Which module is built into Node.js for creating HTTP servers?", "http", "react", "mongoose", "express-core", "http"),
  q("What does non-blocking I/O mean in Node.js?", "I/O operations can proceed without blocking the main event loop while waiting", "All operations run in separate JavaScript threads", "Node.js cannot read files", "Every request must wait for the previous request to finish", "I/O operations can proceed without blocking the main event loop while waiting"),
  q("What is the purpose of module.exports in CommonJS?", "To expose values from a module", "To install npm packages", "To create a database", "To start the browser", "To expose values from a module"),
  q("Which object provides information about the current Node.js process?", "window", "document", "process", "navigator", "process")
]);

addTopic("MERN Developer", "Express.js", [
  q("What is Express.js?", "A web framework for Node.js", "A database management system", "A JavaScript compiler", "A frontend styling language", "A web framework for Node.js"),
  q("How do you create an Express application?", "express.create()", "const app = express()", "new NodeServer()", "http.express()", "const app = express()"),
  q("Which method defines a GET route in Express?", "app.fetch()", "app.get()", "app.routeGet()", "app.request()", "app.get()"),
  q("What is Express middleware?", "A function that can access the request, response, and next middleware function", "A database table", "A CSS preprocessor", "A JavaScript variable type", "A function that can access the request, response, and next middleware function"),
  q("What does calling next() in middleware usually do?", "Passes control to the next middleware or route handler", "Ends the Node.js process", "Restarts the server", "Deletes the request", "Passes control to the next middleware or route handler"),
  q("Which Express method is commonly used to parse incoming JSON request bodies?", "express.json()", "express.html()", "express.parseURL()", "express.bodyText()", "express.json()"),
  q("Which response method sends a JSON response?", "res.json()", "res.fetch()", "res.parse()", "res.request()", "res.json()"),
  q("Where should a route parameter such as /users/:id be read from?", "req.params", "req.body", "req.headers only", "res.locals only", "req.params"),
  q("Which method is commonly used to define middleware for an Express application?", "app.use()", "app.import()", "app.renderOnly()", "app.listenTo()", "app.use()"),
  q("What is the purpose of centralized error-handling middleware in Express?", "To handle errors consistently across routes and middleware", "To create database schemas", "To render CSS styles", "To install Node.js packages", "To handle errors consistently across routes and middleware")
]);

addTopic("MERN Developer", "MongoDB", [
  q("What type of database is MongoDB?", "Relational database", "Document-oriented NoSQL database", "Graph-only database", "Key-value cache only", "Document-oriented NoSQL database"),
  q("What is the basic data unit stored in a MongoDB collection?", "Row", "Document", "Worksheet", "Class", "Document"),
  q("Which format is used internally by MongoDB to store documents?", "BSON", "CSV", "HTML", "XML only", "BSON"),
  q("What is a collection in MongoDB?", "A group of documents", "A group of databases", "A single field", "A database connection string", "A group of documents"),
  q("Which method inserts one document into a MongoDB collection?", "insertOne()", "addRow()", "createTable()", "pushDocument()", "insertOne()"),
  q("Which method finds documents in a MongoDB collection?", "search()", "find()", "selectRows()", "getAll()", "find()"),
  q("Which field commonly serves as the unique identifier for a MongoDB document?", "id", "_id", "key", "primary", "_id"),
  q("Which MongoDB operator is used to update a field's value?", "$set", "$change", "$modify", "$replaceFieldOnly", "$set"),
  q("What is the purpose of a MongoDB index?", "To improve query performance for supported queries", "To convert documents into SQL tables", "To encrypt every document", "To remove all duplicate collections", "To improve query performance for supported queries"),
  q("What is Mongoose?", "An ODM library for MongoDB and Node.js", "A CSS framework", "A JavaScript runtime", "A relational database server", "An ODM library for MongoDB and Node.js")
]);

// ==========================================
// MERN DEVELOPER - SPECIALIZATION
// ==========================================

addTopic("MERN Developer", "Authentication", [
  q("What is authentication in a web application?", "Verifying a user's identity", "Deciding what database tables a user can modify", "Rendering a login page", "Creating a new API endpoint", "Verifying a user's identity"),
  q("Why should passwords be hashed before storing them?", "To avoid storing passwords in plaintext", "To make passwords visible to administrators", "To reduce database table count", "To allow passwords to be recovered directly", "To avoid storing passwords in plaintext"),
  q("Which is a suitable password-hashing algorithm?", "Base64", "MD5", "bcrypt", "Plain SHA-1", "bcrypt"),
  q("What does JWT stand for?", "Java Web Transfer", "JSON Web Token", "JavaScript Web Transaction", "Joined Web Ticket", "JSON Web Token"),
  q("Where should a JWT be verified in a typical protected API?", "On the server", "Only in CSS", "Only in the browser's URL bar", "Inside the database schema", "On the server"),
  q("Which HTTP header commonly carries a bearer token?", "Content-Type", "Authorization", "Accept", "Cache-Control", "Authorization"),
  q("What is the purpose of a login endpoint?", "To verify credentials and establish an authenticated session or token", "To register a new database table", "To return the frontend source code", "To disable all user permissions", "To verify credentials and establish an authenticated session or token"),
  q("What is a refresh token commonly used for?", "Obtaining a new access token without requiring the user to log in again immediately", "Replacing password hashing", "Storing profile pictures", "Making API requests public", "Obtaining a new access token without requiring the user to log in again immediately"),
  q("Why is HTTPS important when sending authentication credentials?", "It protects data in transit using encryption", "It makes passwords unnecessary", "It stores tokens permanently in the browser", "It prevents all server-side attacks", "It protects data in transit using encryption"),
  q("What should happen when a protected API receives an invalid or expired access token?", "It should grant access anyway", "It should reject the request with an appropriate authentication error", "It should delete the server database", "It should return the user's password", "It should reject the request with an appropriate authentication error")
]);

addTopic("MERN Developer", "Authorization", [
  q("What is authorization?", "Verifying a user's identity", "Determining what an authenticated user is permitted to do", "Creating a password hash", "Generating a JWT", "Determining what an authenticated user is permitted to do"),
  q("What does role-based access control (RBAC) use to assign permissions?", "User roles", "Browser themes", "Database file sizes", "Network addresses only", "User roles"),
  q("A user has successfully logged in but lacks permission to access an admin route. What should the server do?", "Return the protected data anyway", "Reject access with an appropriate authorization error", "Delete the user's account", "Redirect every request to the database", "Reject access with an appropriate authorization error"),
  q("Which HTTP status code commonly represents an authenticated user lacking permission?", "200", "301", "403", "500", "403"),
  q("Which status code commonly indicates that authentication is required or invalid?", "401", "201", "204", "304", "401"),
  q("Where should authorization checks for protected data be enforced?", "Only in frontend components", "On the server before performing protected operations", "Only in CSS", "Only in the browser address bar", "On the server before performing protected operations"),
  q("What is the principle of least privilege?", "Giving every user administrator access", "Giving users only the permissions needed for their tasks", "Sharing one account among all users", "Disabling authentication", "Giving users only the permissions needed for their tasks"),
  q("Why is hiding an admin button in React not sufficient authorization?", "Users can still directly call the backend API", "React cannot render buttons", "CSS overrides server permissions", "The browser automatically encrypts the route", "Users can still directly call the backend API"),
  q("What is resource-level authorization?", "Checking whether a user can access or modify a particular resource", "Checking whether a page uses CSS", "Checking whether a database is online", "Checking the size of an API response", "Checking whether a user can access or modify a particular resource"),
  q("What should a backend do when a user tries to update another user's private record without permission?", "Allow the update if the ID is valid", "Verify ownership or permissions and reject unauthorized access", "Trust the frontend to prevent it", "Return all records instead", "Verify ownership or permissions and reject unauthorized access")
]);

addTopic("MERN Developer", "Application architecture", [
  q("What is the main benefit of separating routes, controllers, and models in a backend application?", "Improved organization and separation of responsibilities", "Automatic elimination of all bugs", "Removal of the need for testing", "Faster internet connectivity", "Improved organization and separation of responsibilities"),
  q("What is the responsibility of a model in a typical backend application?", "Representing and interacting with application data", "Handling CSS animations", "Displaying browser notifications", "Managing keyboard shortcuts", "Representing and interacting with application data"),
  q("What is the responsibility of a controller?", "Handling request logic and coordinating application operations", "Defining database hardware", "Styling the frontend", "Managing Git branches", "Handling request logic and coordinating application operations"),
  q("What is the purpose of a service layer?", "To keep reusable business logic separate from request-handling code", "To replace all database models", "To store browser cookies only", "To define HTML elements", "To keep reusable business logic separate from request-handling code"),
  q("What does REST encourage when designing APIs?", "Using resources and standard HTTP methods", "Using one endpoint for every operation", "Embedding database passwords in URLs", "Avoiding HTTP status codes", "Using resources and standard HTTP methods"),
  q("Why should environment variables be used for secrets and environment-specific configuration?", "To avoid hardcoding sensitive or deployment-specific values in source code", "To make all variables globally accessible in the browser", "To remove the need for configuration", "To automatically encrypt the database", "To avoid hardcoding sensitive or deployment-specific values in source code"),
  q("What is the purpose of centralized error handling?", "To provide consistent error responses and logging", "To hide every server error from developers", "To make all API requests successful", "To remove input validation", "To provide consistent error responses and logging"),
  q("What does scalability mean in application architecture?", "The ability to handle increased workload by adding or adjusting resources", "The ability to change a button's color", "The ability to compile JavaScript into CSS", "The ability to remove all databases", "The ability to handle increased workload by adding or adjusting resources"),
  q("Why should database access logic be kept separate from frontend components?", "To maintain clear boundaries between client and server responsibilities", "Because React cannot display data", "Because databases only work with CSS", "To avoid using APIs", "To maintain clear boundaries between client and server responsibilities"),
  q("What is a common purpose of API versioning?", "To evolve an API while maintaining compatibility for existing clients", "To increase password length", "To replace database backups", "To prevent all API testing", "To evolve an API while maintaining compatibility for existing clients")
]);

addTopic("MERN Developer", "Deployment", [
  q("What does deployment mean in web development?", "Making an application available in a target environment for users", "Writing code without running it", "Deleting the source repository", "Converting JavaScript into SQL", "Making an application available in a target environment for users"),
  q("What is a production build of a React application?", "An optimized version prepared for deployment", "A development-only debugging session", "A database export", "A Git branch", "An optimized version prepared for deployment"),
  q("Why should secrets not be committed to a public Git repository?", "They could be exposed and misused", "Git cannot store text files", "It prevents React from compiling", "It makes CSS invalid", "They could be exposed and misused"),
  q("What is the purpose of environment variables during deployment?", "To provide configuration values specific to the deployment environment", "To replace all application source code", "To create frontend components", "To automatically test every API", "To provide configuration values specific to the deployment environment"),
  q("What is a domain name used for?", "Providing a human-readable address for accessing a service", "Storing application source code", "Encrypting database records", "Managing React state", "Providing a human-readable address for accessing a service"),
  q("What is HTTPS used for in a deployed web application?", "Encrypting communication between the client and server", "Compressing JavaScript files only", "Replacing application authentication", "Creating database indexes", "Encrypting communication between the client and server"),
  q("What is the purpose of a deployment platform's build command?", "To run the steps needed to prepare the application for hosting", "To delete the source repository", "To create user passwords", "To change the domain name", "To run the steps needed to prepare the application for hosting"),
  q("Why must a deployed frontend use the correct backend API URL?", "So requests reach the intended backend service", "So React can compile CSS", "So the browser can install Node.js", "So Git can create commits", "So requests reach the intended backend service"),
  q("What is a common purpose of application logs in production?", "Diagnosing errors and monitoring application behavior", "Replacing source control", "Storing plaintext passwords", "Creating frontend routes", "Diagnosing errors and monitoring application behavior"),
  q("What should be checked after deploying a full-stack application?", "Frontend loading, API connectivity, database access, and key user flows", "Only the website logo", "Only the GitHub profile picture", "Only the local development server", "Frontend loading, API connectivity, database access, and key user flows")
]);

addTopic("MERN Developer", "Testing", [
  q("What is the purpose of unit testing?", "Testing small units of code in isolation", "Testing only the production server's hardware", "Checking website colors manually", "Deploying an application", "Testing small units of code in isolation"),
  q("What is an integration test?", "A test that checks whether multiple components or modules work together", "A test that checks one variable only", "A test that installs npm packages", "A test that changes CSS", "A test that checks whether multiple components or modules work together"),
  q("Which library is commonly used to test React components?", "React Testing Library", "Mongoose", "Express", "Nodemon", "React Testing Library"),
  q("What is Jest commonly used for?", "JavaScript testing", "Database hosting", "CSS layout design", "HTTP server deployment", "JavaScript testing"),
  q("What is a mock in testing?", "A controlled substitute for a real dependency", "A production database backup", "A CSS animation", "A Git merge conflict", "A controlled substitute for a real dependency"),
  q("Why should API endpoints be tested?", "To verify request handling, responses, validation, and error behavior", "To change the frontend theme", "To generate database passwords", "To replace documentation", "To verify request handling, responses, validation, and error behavior"),
  q("What is a test assertion?", "A statement that checks whether an expected condition is true", "A command that starts a server", "A method for installing packages", "A database connection", "A statement that checks whether an expected condition is true"),
  q("What is regression testing?", "Testing to ensure new changes have not broken existing functionality", "Testing only a new feature once", "Testing network cables", "Testing without expected results", "Testing to ensure new changes have not broken existing functionality"),
  q("Why should tests include error cases?", "To verify the application handles invalid input and failures correctly", "To make every test pass without execution", "To avoid testing successful requests", "To remove error handling", "To verify the application handles invalid input and failures correctly"),
  q("What is end-to-end testing?", "Testing complete user workflows across the application", "Testing a single function in isolation", "Checking only code formatting", "Testing only database indexes", "Testing complete user workflows across the application")
]);

// ==========================================
// FRONTEND DEVELOPER - FOUNDATION
// ==========================================

addTopic("Frontend Developer", "HTML", [
  q("What does HTML stand for?", "HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Markup Language", "Home Tool Markup Language", "HyperText Markup Language"),
  q("Which element defines the document's main heading?", "<h1>", "<head>", "<title>", "<header>", "<h1>"),
  q("Which element creates a hyperlink?", "<link>", "<a>", "<href>", "<url>", "<a>"),
  q("Which attribute specifies an image's alternative text?", "src", "alt", "title", "href", "alt"),
  q("Which element is used to create an unordered list?", "<ol>", "<ul>", "<li>", "<dl>", "<ul>"),
  q("Which element represents a table row?", "<td>", "<th>", "<tr>", "<table-row>", "<tr>"),
  q("Which attribute connects a label to a form control?", "for", "name", "action", "method", "for"),
  q("Which semantic element represents navigation links?", "<nav>", "<aside>", "<footer>", "<figure>", "<nav>"),
  q("Which element is used to embed JavaScript in an HTML document?", "<style>", "<script>", "<javascript>", "<code>", "<script>"),
  q("Which declaration tells the browser to use HTML5?", "<html5>", "<!DOCTYPE html>", "<doctype=5>", "<head html5>", "<!DOCTYPE html>")
]);

addTopic("Frontend Developer", "CSS", [
  q("Which CSS property changes an element's text color?", "background", "color", "font-weight", "text-align", "color"),
  q("Which selector targets elements with class=\"box\"?", "#box", ".box", "box()", "*box", ".box"),
  q("Which selector targets an element with id=\"menu\"?", ".menu", "menu", "#menu", "@menu", "#menu"),
  q("Which property controls the space inside an element's border?", "margin", "padding", "outline", "gap", "padding"),
  q("Which property controls the space outside an element's border?", "padding", "margin", "border-width", "line-height", "margin"),
  q("Which CSS layout system is designed for two-dimensional rows and columns?", "Flexbox", "CSS Grid", "Float", "Inline layout", "CSS Grid"),
  q("Which property changes the positioning method of an element?", "position", "display", "overflow", "visibility", "position"),
  q("Which position value places an element relative to the nearest positioned ancestor?", "static", "fixed", "absolute", "sticky", "absolute"),
  q("Which pseudo-class applies styles when a pointer is over an element?", ":focus", ":hover", ":active-link", ":visited", ":hover"),
  q("Which CSS property controls the stacking order of positioned elements?", "opacity", "z-index", "order", "visibility", "z-index")
]);

addTopic("Frontend Developer", "JavaScript", [
  q("Which keyword declares a block-scoped variable that can be reassigned?", "const", "let", "static", "define", "let"),
  q("Which operator checks equality without type conversion?", "==", "=", "===", "!=", "==="),
  q("Which array method adds an item to the end of an array?", "pop()", "push()", "shift()", "slice()", "push()"),
  q("Which method removes the last element from an array?", "push()", "shift()", "pop()", "unshift()", "pop()"),
  q("Which method creates a new array containing elements that pass a condition?", "map()", "filter()", "forEach()", "join()", "filter()"),
  q("What does JSON.parse() do?", "Converts a JavaScript value into a JSON string", "Converts a JSON string into a JavaScript value", "Validates CSS syntax", "Creates a new Promise", "Converts a JSON string into a JavaScript value"),
  q("What does === compare?", "Only the values after conversion", "Value and type", "Only object references", "Only variable names", "Value and type"),
  q("What is a closure in JavaScript?", "A function retaining access to variables from its lexical scope", "A method that closes a browser tab", "A function without parameters", "A loop that never ends", "A function retaining access to variables from its lexical scope"),
  q("Which keyword is used to declare a JavaScript class?", "object", "class", "struct", "interface", "class"),
  q("What is the result of typeof undefined?", "\"null\"", "\"object\"", "\"undefined\"", "\"boolean\"", "\"undefined\"")
]);

addTopic("Frontend Developer", "Responsive design", [
  q("What is responsive web design?", "Designing layouts that adapt to different screen sizes and devices", "Designing only for desktop screens", "Making every element fixed in pixels", "Using only JavaScript for styling", "Designing layouts that adapt to different screen sizes and devices"),
  q("Which HTML element helps control the viewport on mobile devices?", "<meta name=\"viewport\">", "<meta name=\"screen\">", "<mobile-view>", "<device>", "<meta name=\"viewport\">"),
  q("Which CSS feature applies styles based on viewport characteristics?", "@keyframes", "@media", "@font-face", "@supports only", "@media"),
  q("Which unit is relative to the root element's font size?", "px", "rem", "vh", "%", "rem"),
  q("Which unit is relative to the viewport width?", "vw", "em", "rem", "pt", "vw"),
  q("What is a mobile-first design approach?", "Designing for smaller screens first, then enhancing for larger screens", "Designing only for mobile phones", "Removing desktop layouts", "Using mobile JavaScript libraries only", "Designing for smaller screens first, then enhancing for larger screens"),
  q("Which CSS property helps images scale within their containers without distortion?", "object-fit", "font-style", "text-transform", "z-index", "object-fit"),
  q("What does max-width: 100% commonly help prevent?", "An element from overflowing its containing width", "Text from wrapping", "A page from loading", "A browser from executing JavaScript", "An element from overflowing its containing width"),
  q("Which layout approach is generally suitable for flexible navigation items in one row?", "Flexbox", "Fixed absolute positioning for every item", "Table layout only", "Float on every item", "Flexbox"),
  q("Why should responsive layouts be tested at multiple viewport sizes?", "To identify overflow, wrapping, and layout problems", "To increase the number of HTML tags", "To remove all media queries", "To ensure every screen has identical dimensions", "To identify overflow, wrapping, and layout problems")
]);

addTopic("Frontend Developer", "Git", [
  q("What is Git?", "A distributed version control system", "A JavaScript framework", "A database server", "A web browser", "A distributed version control system"),
  q("Which command creates a new local Git repository?", "git start", "git init", "git new", "git create", "git init"),
  q("Which command shows modified and staged files?", "git status", "git push", "git clone", "git branch", "git status"),
  q("Which command stages a file?", "git commit", "git add", "git pull", "git log", "git add"),
  q("Which command records staged changes in repository history?", "git save", "git commit", "git upload", "git stage", "git commit"),
  q("Which command downloads a remote repository as a local copy?", "git clone", "git merge", "git reset", "git diff", "git clone"),
  q("Which command uploads local commits to a remote repository?", "git fetch", "git push", "git init", "git status", "git push"),
  q("What is the purpose of a branch?", "To work on changes independently", "To delete commit history", "To store database records", "To run a web server", "To work on changes independently"),
  q("Which command displays commit history?", "git history", "git log", "git status", "git branch", "git log"),
  q("What is a merge conflict?", "A situation where Git cannot automatically combine competing changes", "A successful deployment", "A missing npm package", "A database connection error", "A situation where Git cannot automatically combine competing changes")
]);

// ==========================================
// FRONTEND DEVELOPER - CORE
// ==========================================

addTopic("Frontend Developer", "DOM", [
  q("What does DOM stand for?", "Document Object Model", "Data Object Management", "Document Oriented Module", "Dynamic Output Method", "Document Object Model"),
  q("What does the DOM represent?", "The document as a tree of objects", "The browser's network settings", "A database schema", "A CSS compiler", "The document as a tree of objects"),
  q("Which method selects an element by its ID?", "getElementsByClassName()", "getElementById()", "querySelectorAllById()", "findElement()", "getElementById()"),
  q("What does document.querySelector() return?", "The first element matching a CSS selector", "Every matching element", "Only a text node", "A new HTML document", "The first element matching a CSS selector"),
  q("Which property changes the text content of an element?", "textContent", "className", "styleSheet", "nodeType", "textContent"),
  q("Which method adds an event listener to an element?", "attach()", "addEventListener()", "onEvent()", "listenEvent()", "addEventListener()"),
  q("Which event occurs when a user clicks an element?", "change", "submit", "click", "load", "click"),
  q("Which method creates a new HTML element through the DOM API?", "document.createElement()", "document.newNode()", "document.addHTML()", "document.makeElement()", "document.createElement()"),
  q("What does event.preventDefault() do?", "Prevents the browser's default action for an event", "Stops JavaScript execution permanently", "Removes the event listener", "Deletes the event target", "Prevents the browser's default action for an event"),
  q("What is event bubbling?", "An event propagating from the target element toward its ancestors", "An event moving only to child elements", "An event being removed automatically", "An event running only on the document root", "An event propagating from the target element toward its ancestors")
]);

addTopic("Frontend Developer", "Modern JavaScript", [
  q("Which syntax is used for template literals?", "Single quotes", "Double quotes", "Backticks", "Parentheses", "Backticks"),
  q("Which operator provides a default value only when the left side is null or undefined?", "||", "??", "&&", "==", "??"),
  q("What does array destructuring do?", "Extracts values from an array into variables", "Sorts an array", "Converts an array into JSON", "Removes duplicate elements", "Extracts values from an array into variables"),
  q("Which syntax spreads the elements of an array?", "...", "=>", "??", "::", "..."),
  q("What does the optional chaining operator ?. help with?", "Safely accessing properties when an intermediate value may be null or undefined", "Declaring private variables", "Creating a Promise", "Comparing two arrays", "Safely accessing properties when an intermediate value may be null or undefined"),
  q("Which declaration creates a JavaScript class?", "class", "struct", "object", "define", "class"),
  q("What does a JavaScript module export statement do?", "Makes values available to other modules", "Starts an HTTP server", "Creates a browser event", "Converts JavaScript to HTML", "Makes values available to other modules"),
  q("Which method combines two or more arrays into a new array?", "concat()", "pushOnly()", "spliceAll()", "joinObjects()", "concat()"),
  q("What does Object.keys() return?", "An array of an object's own enumerable string-keyed property names", "An array of property values only", "A JSON string", "A copy of the entire prototype chain", "An array of an object's own enumerable string-keyed property names"),
  q("Which syntax provides a fallback value while destructuring an object property?", "const { name = 'Guest' } = user", "const { name ?? 'Guest' } = user", "const name := user", "const name default user", "const { name = 'Guest' } = user")
]);

addTopic("Frontend Developer", "Asynchronous JavaScript", [
  q("What is a Promise in JavaScript?", "An object representing the eventual completion or failure of an asynchronous operation", "A synchronous loop", "A DOM element", "A CSS animation", "An object representing the eventual completion or failure of an asynchronous operation"),
  q("Which method handles a fulfilled Promise?", "catch()", "then()", "finallyError()", "resolveOnly()", "then()"),
  q("Which method handles a rejected Promise?", "then()", "catch()", "map()", "filter()", "catch()"),
  q("What does async do when placed before a function declaration?", "Makes the function return a Promise", "Makes the function run in a separate thread automatically", "Prevents the function from returning a value", "Converts the function into a class", "Makes the function return a Promise"),
  q("Which keyword waits for a Promise inside an async function?", "wait", "await", "pause", "defer", "await"),
  q("What is the purpose of Promise.all()?", "Waits for all supplied promises to fulfill, or rejects when one rejects", "Runs promises one by one only", "Cancels all promises", "Converts promises into callbacks", "Waits for all supplied promises to fulfill, or rejects when one rejects"),
  q("What does setTimeout() do?", "Schedules a callback to run after at least the specified delay", "Runs a callback immediately and repeatedly", "Blocks the JavaScript thread for the delay", "Cancels all pending timers", "Schedules a callback to run after at least the specified delay"),
  q("What is the event loop responsible for?", "Coordinating execution of queued callbacks and asynchronous tasks", "Compiling CSS", "Managing database indexes", "Creating HTML elements", "Coordinating execution of queued callbacks and asynchronous tasks"),
  q("Which block is commonly used to handle errors from an awaited Promise?", "if-else", "try-catch", "switch-case", "for-in", "try-catch"),
  q("What does Promise.race() settle based on?", "The first input promise that settles", "The last input promise", "Only fulfilled promises", "All promises completing successfully", "The first input promise that settles")
]);

addTopic("Frontend Developer", "API requests", [
  q("Which browser API is commonly used to send HTTP requests?", "fetch()", "querySelector()", "setInterval()", "alert()", "fetch()"),
  q("What does fetch() return?", "A Promise", "An HTML element", "A plain JSON object immediately", "A CSS declaration", "A Promise"),
  q("Which HTTP method is commonly used to retrieve API data?", "POST", "GET", "DELETE", "PATCH", "GET"),
  q("Which method parses a JSON response body?", "response.json()", "response.parse()", "JSON.response()", "response.object()", "response.json()"),
  q("Why should a fetch request check response.ok?", "HTTP error status codes do not automatically reject the fetch Promise", "It converts the response to XML", "It automatically retries failed requests", "It prevents all network errors", "HTTP error status codes do not automatically reject the fetch Promise"),
  q("What does a 500 HTTP status code indicate?", "Successful response", "Client-side redirect", "Server error", "Resource created", "Server error"),
  q("What does CORS control?", "Whether a browser permits certain cross-origin requests", "How JavaScript variables are scoped", "How CSS selectors are matched", "How a database stores records", "Whether a browser permits certain cross-origin requests"),
  q("Which request header commonly indicates that the body contains JSON?", "Authorization: Bearer", "Content-Type: application/json", "Accept-Language: en", "Cache-Control: no-cache", "Content-Type: application/json"),
  q("What is the purpose of API error handling in a frontend application?", "To present appropriate feedback when a request fails", "To hide all loading indicators permanently", "To make failed requests successful", "To remove the backend", "To present appropriate feedback when a request fails"),
  q("What should a frontend generally do while waiting for an API response?", "Show an appropriate loading state", "Assume the request has succeeded", "Send the same request continuously", "Clear all application state", "Show an appropriate loading state")
]);

addTopic("Frontend Developer", "Frontend framework", [
  q("What is the primary purpose of a frontend framework or library?", "To help structure and build interactive user interfaces", "To manage physical network cables", "To replace all backend services", "To store relational database tables", "To help structure and build interactive user interfaces"),
  q("Which of the following is a JavaScript UI library?", "React", "MySQL", "Nginx", "PostgreSQL", "React"),
  q("What is a component-based architecture?", "Building interfaces from reusable independent UI units", "Writing the entire application in one HTML element", "Storing all styles in a database", "Avoiding code reuse", "Building interfaces from reusable independent UI units"),
  q("What is the purpose of a framework's state management mechanism?", "To manage data that affects the user interface", "To compile operating system kernels", "To configure DNS records", "To replace HTML semantics", "To manage data that affects the user interface"),
  q("Why are keys useful when rendering lists in React?", "They help React identify list items across updates", "They encrypt list data", "They automatically sort items", "They prevent API requests", "They help React identify list items across updates"),
  q("What is declarative UI development?", "Describing what the interface should look like for a given state", "Manually changing every DOM node for each update", "Writing only CSS without markup", "Building every screen as an image", "Describing what the interface should look like for a given state"),
  q("What is the purpose of a frontend build tool such as Vite?", "To provide development tooling and build optimized application assets", "To manage SQL transactions", "To host a production database", "To replace the browser", "To provide development tooling and build optimized application assets"),
  q("What is hot module replacement used for during development?", "Updating changed modules without a full page reload where supported", "Encrypting application modules", "Replacing the production server", "Removing unused database records", "Updating changed modules without a full page reload where supported"),
  q("What is the purpose of a frontend package manager?", "Installing and managing project dependencies", "Designing page layouts", "Creating HTTP status codes", "Managing browser tabs", "Installing and managing project dependencies"),
  q("Why should developers choose a framework based on project requirements?", "Different frameworks have different ecosystems, capabilities, and trade-offs", "Every framework behaves identically", "Framework choice determines the programming language automatically", "Frameworks eliminate the need for testing", "Different frameworks have different ecosystems, capabilities, and trade-offs")
]);

addTopic("Frontend Developer", "Component-based development", [
  q("What is the main benefit of reusable UI components?", "Reducing duplication and improving maintainability", "Increasing repeated code", "Preventing all rendering", "Replacing the backend", "Reducing duplication and improving maintainability"),
  q("What is component composition?", "Combining smaller components to create larger interfaces", "Combining database rows", "Converting CSS into Java", "Merging Git repositories", "Combining smaller components to create larger interfaces"),
  q("What does separation of concerns mean in frontend development?", "Keeping different responsibilities in appropriately separated parts of the application", "Putting all code in one component", "Avoiding reusable components", "Writing styles inside every event handler", "Keeping different responsibilities in appropriately separated parts of the application"),
  q("Why should a component have a clear responsibility?", "To make it easier to understand, test, and maintain", "To prevent it from receiving props", "To make the bundle size always larger", "To avoid using JavaScript", "To make it easier to understand, test, and maintain"),
  q("What is prop drilling?", "Passing props through multiple component levels to reach a deeply nested component", "Passing data directly to a database", "Sending HTTP requests repeatedly", "Creating too many CSS classes", "Passing props through multiple component levels to reach a deeply nested component"),
  q("Which React feature can help share values across a component tree without passing props at every level?", "Context", "Fragment", "StrictMode", "Suspense only", "Context"),
  q("What is a presentational component generally responsible for?", "Displaying UI based on the data and callbacks it receives", "Directly managing every database transaction", "Configuring server infrastructure", "Managing Git history", "Displaying UI based on the data and callbacks it receives"),
  q("Why should list-rendering components use stable keys?", "To help the framework track item identity when lists change", "To encrypt the rendered elements", "To force every item to reload", "To create unique CSS files", "To help the framework track item identity when lists change"),
  q("What is a controlled component in React?", "A component whose important form value is driven by React state", "A component that cannot receive props", "A component rendered only on the server", "A component with no event handlers", "A component whose important form value is driven by React state"),
  q("What is the purpose of extracting repeated UI into a component?", "To reuse the same structure and behavior in multiple places", "To duplicate the same code in every page", "To prevent styling", "To disable routing", "To reuse the same structure and behavior in multiple places")
]);

// ==========================================
// FRONTEND DEVELOPER - SPECIALIZATION
// ==========================================

addTopic("Frontend Developer", "React or another frontend framework", [
  q("Which React hook is used to manage local component state?", "useEffect", "useState", "useRef", "useId", "useState"),
  q("Which React hook is used to synchronize a component with an external system?", "useEffect", "useState", "useMemo", "useContext", "useEffect"),
  q("What is JSX?", "A syntax extension for describing UI using JavaScript", "A database query language", "A CSS layout engine", "A JavaScript package manager", "A syntax extension for describing UI using JavaScript"),
  q("What is the purpose of props?", "Passing data from a parent component to a child", "Storing browser cookies automatically", "Creating CSS media queries", "Making API calls automatically", "Passing data from a parent component to a child"),
  q("What is the purpose of a React key in a rendered list?", "Identifying list items between renders", "Encrypting list items", "Sorting the list", "Preventing state changes", "Identifying list items between renders"),
  q("What is a React fragment used for?", "Grouping elements without adding an extra DOM element", "Creating a network request", "Storing component state", "Defining a route", "Grouping elements without adding an extra DOM element"),
  q("What is the purpose of useMemo?", "Memoizing a calculated value between renders when dependencies are unchanged", "Making an API request", "Creating a new route", "Updating the DOM manually", "Memoizing a calculated value between renders when dependencies are unchanged"),
  q("What is the purpose of useCallback?", "Memoizing a function reference between renders when dependencies are unchanged", "Creating a database connection", "Replacing all event handlers", "Rendering a component only once", "Memoizing a function reference between renders when dependencies are unchanged"),
  q("What does React's reconciliation process do?", "Determines the necessary UI updates when the rendered element tree changes", "Compiles CSS into HTML", "Creates API endpoints", "Stores component state in a database", "Determines the necessary UI updates when the rendered element tree changes"),
  q("Why should hooks be called at the top level of React function components?", "So React can preserve hook call order between renders", "So hooks run only in CSS", "So components cannot receive props", "So every hook executes asynchronously", "So React can preserve hook call order between renders")
]);

addTopic("Frontend Developer", "State management", [
  q("What is state management in frontend development?", "Managing application data that can change and affect the UI", "Managing CSS file names", "Managing server hardware", "Managing domain registrations", "Managing application data that can change and affect the UI"),
  q("Which React hook provides access to a context value?", "useContext", "useState", "useRef", "useId", "useContext"),
  q("What is the main purpose of React Context?", "Sharing values across a component tree without passing props through every level", "Making every component render only once", "Replacing all local state", "Automatically saving data to a database", "Sharing values across a component tree without passing props through every level"),
  q("What is Redux commonly used for?", "Managing shared application state", "Creating CSS animations", "Hosting frontend websites", "Managing SQL tables", "Managing shared application state"),
  q("What is an action in Redux?", "An object describing an event or requested state change", "A CSS selector", "A database connection", "A React component", "An object describing an event or requested state change"),
  q("What is a reducer in Redux?", "A function that calculates the next state from the current state and an action", "A component that renders HTML only", "A function that sends every API request", "A CSS optimization tool", "A function that calculates the next state from the current state and an action"),
  q("Why should state updates be predictable?", "To make application behavior easier to understand and debug", "To prevent users from interacting with the UI", "To avoid rendering components", "To remove all application data", "To make application behavior easier to understand and debug"),
  q("When is local component state generally appropriate?", "When data is only needed within that component or a small nearby component group", "When data must be shared across every application", "When storing permanent server records", "When managing DNS settings", "When data is only needed within that component or a small nearby component group"),
  q("What is derived state?", "A value calculated from existing props or state", "A value copied from a CSS file", "A value stored only in a database", "A value generated by the browser URL", "A value calculated from existing props or state"),
  q("Why should unnecessary duplicated state be avoided?", "It can become inconsistent with the original source of truth", "It makes the application impossible to style", "It prevents JavaScript from running", "It automatically causes a network error", "It can become inconsistent with the original source of truth")
]);

addTopic("Frontend Developer", "Routing", [
  q("What is routing in a frontend application?", "Mapping URLs to the views or components displayed to users", "Mapping database rows to columns", "Routing network packets", "Mapping CSS properties to HTML tags", "Mapping URLs to the views or components displayed to users"),
  q("Which library is commonly used for routing in React applications?", "React Router", "Mongoose", "Express", "Jest", "React Router"),
  q("Which React Router component declares a route?", "Route", "LinkOnly", "Path", "BrowserPage", "Route"),
  q("Which component is commonly used to navigate between routes without a full page reload?", "Link", "Form", "Script", "Image", "Link"),
  q("What is a dynamic route parameter?", "A variable part of a URL such as /products/:id", "A CSS variable", "A database index", "A JavaScript import path", "A variable part of a URL such as /products/:id"),
  q("Which React Router hook reads the current route parameters?", "useLocation", "useParams", "useNavigate", "useState", "useParams"),
  q("Which hook is commonly used for navigation through code in React Router?", "useNavigate", "useParams", "useEffect", "useMemo", "useNavigate"),
  q("What does a nested route represent?", "A route rendered within another route's layout", "A route without a URL", "A route stored inside CSS", "A route that only works on mobile", "A route rendered within another route's layout"),
  q("What is a 404 page used for in a frontend application?", "Showing a not-found view when a route does not match", "Showing a successful login", "Displaying a database backup", "Showing a loading spinner forever", "Showing a not-found view when a route does not match"),
  q("Why is direct URL access important to test after deployment?", "The server must correctly support the application's routing strategy", "It changes the React component names", "It removes the need for API calls", "It automatically creates database records", "The server must correctly support the application's routing strategy")
]);

addTopic("Frontend Developer", "Forms", [
  q("Which HTML element groups user input controls for submission?", "<form>", "<fieldset>", "<label>", "<input>", "<form>"),
  q("Which input type provides built-in email format validation?", "text", "email", "url", "search", "email"),
  q("What does the required attribute do on a form control?", "Requires the user to provide a value before successful submission", "Makes the field read-only", "Hides the field", "Automatically fills the field", "Requires the user to provide a value before successful submission"),
  q("Which JavaScript event is commonly handled when a form is submitted?", "click", "submit", "mouseover", "keydown", "submit"),
  q("What does event.preventDefault() commonly do in a JavaScript form handler?", "Prevents the browser's default form submission behavior", "Clears all form fields", "Validates every field automatically", "Sends a request to the database", "Prevents the browser's default form submission behavior"),
  q("What is client-side validation?", "Checking input values in the browser before sending them to the server", "Validating only database backups", "Checking source code formatting", "Validating only the server's operating system", "Checking input values in the browser before sending them to the server"),
  q("Why is server-side validation still necessary?", "Client-side validation can be bypassed", "Browsers cannot read text inputs", "HTML forms cannot submit data", "CSS validation is unreliable", "Client-side validation can be bypassed"),
  q("What is a controlled form input in React?", "An input whose value is managed by React state", "An input that cannot be edited", "An input managed only by CSS", "An input that submits without user interaction", "An input whose value is managed by React state"),
  q("What is the purpose of displaying validation errors beside form fields?", "To help users understand and correct invalid input", "To prevent users from editing fields", "To replace server-side validation", "To hide the form submission result", "To help users understand and correct invalid input"),
  q("Why should a form's submit button be disabled while a request is being processed when appropriate?", "To reduce accidental duplicate submissions", "To remove the need for error handling", "To make the request execute synchronously", "To clear the backend database", "To reduce accidental duplicate submissions")
]);

addTopic("Frontend Developer", "Authentication", [
  q("What is authentication?", "Verifying a user's identity", "Deciding which database rows a user can edit", "Styling a login form", "Creating a frontend route", "Verifying a user's identity"),
  q("What is authorization?", "Verifying a user's identity", "Determining what an authenticated user can access", "Hashing a password", "Creating a session cookie", "Determining what an authenticated user can access"),
  q("What is the purpose of a login form?", "To collect credentials for authentication", "To create a database schema", "To deploy the application", "To define CSS variables", "To collect credentials for authentication"),
  q("Why should sensitive authentication tokens not be placed in URLs?", "URLs may be exposed through browser history, logs, or referrer data", "URLs cannot contain text", "Tokens only work in CSS", "Browsers automatically delete all URLs", "URLs may be exposed through browser history, logs, or referrer data"),
  q("What is a common purpose of an HTTP-only cookie?", "Preventing JavaScript from reading the cookie directly", "Making a cookie accessible to every website", "Storing frontend source code", "Replacing HTTPS", "Preventing JavaScript from reading the cookie directly"),
  q("Why is the Secure cookie attribute useful?", "It restricts cookie transmission to secure HTTPS connections", "It encrypts the entire database", "It makes the cookie permanent", "It prevents all cross-site scripting", "It restricts cookie transmission to secure HTTPS connections"),
  q("What is the purpose of a logout action?", "Ending or invalidating the user's authenticated session or token state", "Deleting the user's database permanently", "Changing the user's password automatically", "Disabling all application routes", "Ending or invalidating the user's authenticated session or token state"),
  q("Why should a frontend not be the only place that checks user permissions?", "Users can bypass frontend restrictions and call APIs directly", "Frontend code cannot display messages", "React does not support conditional rendering", "Browsers do not support authentication", "Users can bypass frontend restrictions and call APIs directly"),
  q("What should a frontend do when an API indicates that the user's session has expired?", "Prompt for re-authentication or follow a secure refresh flow", "Continue showing protected data indefinitely", "Expose the user's password", "Disable all server checks", "Prompt for re-authentication or follow a secure refresh flow"),
  q("What is multi-factor authentication?", "Using two or more different types of verification factors", "Using multiple usernames", "Changing a username twice", "Using the same password on multiple websites", "Using two or more different types of verification factors")
]);

addTopic("Frontend Developer", "Testing", [
  q("What is unit testing?", "Testing a small unit of code in isolation", "Testing only the entire production network", "Deploying an application", "Checking only website colors", "Testing a small unit of code in isolation"),
  q("Which library is commonly used to test React components?", "React Testing Library", "Mongoose", "Express", "Vite", "React Testing Library"),
  q("What is Jest?", "A JavaScript testing framework", "A database engine", "A CSS framework", "A web hosting provider", "A JavaScript testing framework"),
  q("What is an assertion in a test?", "A check that an expected condition is true", "A command that installs dependencies", "A browser navigation event", "A database backup", "A check that an expected condition is true"),
  q("What is a mock function used for?", "Replacing a dependency with controlled test behavior", "Deploying an application", "Styling a component", "Creating a database table", "Replacing a dependency with controlled test behavior"),
  q("What should a frontend component test generally verify?", "User-visible behavior and relevant interactions", "Only the component's file name", "Only the developer's operating system", "The database server's physical location", "User-visible behavior and relevant interactions"),
  q("What is snapshot testing intended to compare?", "A rendered output against a previously stored snapshot", "Two database passwords", "Two Git branches", "Two network addresses", "A rendered output against a previously stored snapshot"),
  q("What is end-to-end testing?", "Testing complete user workflows through the application", "Testing one function in isolation", "Checking only CSS syntax", "Testing only package installation", "Testing complete user workflows through the application"),
  q("Why should tests cover error and loading states?", "To verify the UI behaves correctly beyond successful responses", "To prevent successful requests", "To remove the need for API handling", "To avoid rendering components", "To verify the UI behaves correctly beyond successful responses"),
  q("What is regression testing?", "Checking that existing functionality still works after changes", "Testing a feature before it is written", "Testing only network speed", "Replacing all previous test cases", "Checking that existing functionality still works after changes")
]);

// ==========================================
// BACKEND DEVELOPER - FOUNDATION
// ==========================================

addTopic("Backend Developer", "Programming fundamentals", [
  q("What is an algorithm?", "A finite sequence of steps to solve a problem", "A programming language", "A database table", "A computer component", "A finite sequence of steps to solve a problem"),
  q("What is a variable?", "A named storage location for a value", "A function that runs automatically", "A type of loop", "A database connection", "A named storage location for a value"),
  q("Which programming construct is used to make decisions?", "Loop", "Conditional statement", "Array", "Class constructor", "Conditional statement"),
  q("What is a loop used for?", "Repeating a block of code", "Defining a database", "Declaring a constant only", "Importing a module", "Repeating a block of code"),
  q("What is a function?", "A reusable block of code designed to perform a task", "A database row", "A CSS selector", "A network protocol", "A reusable block of code designed to perform a task"),
  q("What is an array?", "An ordered collection of elements", "A single Boolean value", "A database server", "A conditional statement", "An ordered collection of elements"),
  q("What is recursion?", "A function calling itself directly or indirectly", "A loop that cannot stop", "A function without a return value", "A variable changing its data type", "A function calling itself directly or indirectly"),
  q("What does debugging mean?", "Finding and fixing errors in a program", "Deploying a website", "Installing a database", "Writing documentation only", "Finding and fixing errors in a program"),
  q("What is the purpose of a data structure?", "Organizing data for efficient access and modification", "Converting source code into HTML", "Encrypting every variable", "Replacing algorithms", "Organizing data for efficient access and modification"),
  q("What does time complexity describe?", "How an algorithm's running time grows with input size", "The clock speed of the processor only", "The size of a source code file", "The time required to install an editor", "How an algorithm's running time grows with input size")
]);

addTopic("Backend Developer", "Choose one backend language", [
  q("Which of the following is commonly used to build backend applications?", "Python", "HTML", "CSS", "XML", "Python"),
  q("Which language is commonly used with Node.js for backend development?", "JavaScript", "CSS", "SQL only", "HTML", "JavaScript"),
  q("Which Python framework is commonly used to build web APIs?", "Django", "Bootstrap", "React", "Tailwind CSS", "Django"),
  q("Which Java framework is commonly used for backend application development?", "Spring Boot", "Angular", "jQuery", "Sass", "Spring Boot"),
  q("What is a major benefit of choosing one backend language and learning it deeply?", "Developing stronger fundamentals and practical expertise", "Avoiding the need to learn databases", "Eliminating the need for testing", "Making all languages identical", "Developing stronger fundamentals and practical expertise"),
  q("What is a runtime environment?", "An environment that executes a program", "A database table", "A CSS layout system", "A version control branch", "An environment that executes a program"),
  q("What is a package manager used for?", "Installing and managing project dependencies", "Designing user interfaces", "Creating database indexes", "Routing HTTP requests automatically", "Installing and managing project dependencies"),
  q("What is exception handling used for?", "Handling runtime errors and exceptional conditions", "Styling web pages", "Creating Git commits", "Compressing images", "Handling runtime errors and exceptional conditions"),
  q("What is a library in programming?", "Reusable code that an application can use", "A physical computer component", "A database record", "A network address", "Reusable code that an application can use"),
  q("What should guide the choice of a backend language for a project?", "Project requirements, ecosystem, team skills, and maintainability", "The number of characters in its name", "The color of its logo", "The size of the source file only", "Project requirements, ecosystem, team skills, and maintainability")
]);

addTopic("Backend Developer", "Git", [
  q("What is Git?", "A distributed version control system", "A database language", "A web server", "A JavaScript framework", "A distributed version control system"),
  q("Which command initializes a repository?", "git start", "git init", "git new", "git create", "git init"),
  q("Which command shows the current repository status?", "git log", "git status", "git push", "git clone", "git status"),
  q("Which command stages changes?", "git add", "git commit", "git pull", "git merge", "git add"),
  q("Which command records staged changes?", "git upload", "git commit", "git stage", "git save", "git commit"),
  q("Which command creates a local copy of a remote repository?", "git clone", "git push", "git reset", "git diff", "git clone"),
  q("Which command sends local commits to a remote repository?", "git fetch", "git push", "git init", "git status", "git push"),
  q("What is a branch used for?", "Developing changes independently", "Deleting all repository history", "Storing database credentials", "Running unit tests", "Developing changes independently"),
  q("Which command displays commit history?", "git status", "git log", "git add", "git clean", "git log"),
  q("What is the purpose of a .gitignore file?", "To specify untracked files and directories Git should ignore", "To store commit messages", "To define database tables", "To configure HTTP routes", "To specify untracked files and directories Git should ignore")
]);

addTopic("Backend Developer", "Basic networking", [
  q("What does IP stand for in networking?", "Internet Protocol", "Internal Program", "Integrated Process", "Internet Program", "Internet Protocol"),
  q("What is the primary purpose of DNS?", "Translating domain names into IP addresses", "Encrypting database records", "Compiling JavaScript", "Managing user passwords", "Translating domain names into IP addresses"),
  q("What is an IP address used for?", "Identifying a device or network interface on an IP network", "Identifying a programming language", "Storing a website's HTML", "Defining a database table", "Identifying a device or network interface on an IP network"),
  q("Which protocol provides reliable, connection-oriented transport?", "UDP", "TCP", "DNS", "HTTP", "TCP"),
  q("Which protocol is connectionless and does not guarantee delivery?", "TCP", "UDP", "HTTPS", "FTP", "UDP"),
  q("What is the default port for HTTP?", "21", "25", "80", "443", "80"),
  q("What is the default port for HTTPS?", "80", "110", "443", "8080", "443"),
  q("What is a client-server architecture?", "A model where clients request services from servers", "A model where every device must be a database", "A model that avoids network communication", "A model used only for image editing", "A model where clients request services from servers"),
  q("What is latency in networking?", "The time taken for data to travel between endpoints", "The amount of data stored on a disk", "The number of files in a server", "The maximum size of an HTML page", "The time taken for data to travel between endpoints"),
  q("What is a firewall used for?", "Controlling network traffic according to security rules", "Creating frontend components", "Compressing database tables", "Compiling backend code", "Controlling network traffic according to security rules")
]);

// ==========================================
// BACKEND DEVELOPER - CORE
// ==========================================

addTopic("Backend Developer", "HTTP", [
  q("What does HTTP stand for?", "HyperText Transfer Protocol", "High Transfer Text Process", "Hyperlink Transmission Program", "Host Transfer Technology Protocol", "HyperText Transfer Protocol"),
  q("Which HTTP method is conventionally used to retrieve a resource?", "POST", "GET", "PATCH", "DELETE", "GET"),
  q("Which HTTP method is conventionally used to create a resource?", "GET", "POST", "HEAD", "OPTIONS", "POST"),
  q("Which status code indicates a successful request?", "200", "301", "404", "500", "200"),
  q("Which status code indicates that a resource was successfully created?", "200", "201", "400", "503", "201"),
  q("Which status code means the requested resource was not found?", "401", "403", "404", "500", "404"),
  q("Which status code indicates an internal server error?", "200", "301", "404", "500", "500"),
  q("What is the purpose of HTTP headers?", "To carry metadata about requests and responses", "To store server source code", "To replace URLs", "To create database tables", "To carry metadata about requests and responses"),
  q("What does HTTP being stateless mean?", "Each request is independent by default; application state must be managed separately", "HTTP cannot send data", "HTTP always uses encryption", "HTTP requests cannot contain headers", "Each request is independent by default; application state must be managed separately"),
  q("What does the Content-Type header describe?", "The media type of the message body", "The client's IP address", "The server's operating system", "The request's network route", "The media type of the message body")
]);

addTopic("Backend Developer", "REST APIs", [
  q("What does REST stand for?", "Representational State Transfer", "Remote Server Transfer", "Reliable Execution Service Technology", "Resource Encoding Standard Type", "Representational State Transfer"),
  q("In REST, what does a resource represent?", "An identifiable item or entity exposed by the API", "A CSS class", "A server process only", "A database password", "An identifiable item or entity exposed by the API"),
  q("Which HTTP method is generally considered safe because it does not request a state change?", "POST", "GET", "DELETE", "PATCH", "GET"),
  q("Which HTTP method is generally used to replace a resource representation?", "PUT", "GET", "HEAD", "OPTIONS", "PUT"),
  q("Which HTTP method is commonly used for a partial update?", "PATCH", "TRACE", "GET", "CONNECT", "PATCH"),
  q("What does statelessness mean in REST?", "Each request contains the information needed to process it without relying on stored client session state by default", "The server cannot store any data", "The API cannot use a database", "The client cannot send authentication information", "Each request contains the information needed to process it without relying on stored client session state by default"),
  q("Which response format is commonly used by REST APIs?", "JSON", "MP3", "JPEG", "EXE", "JSON"),
  q("What is API versioning used for?", "Evolving an API while managing compatibility with existing clients", "Changing the server's IP address", "Encrypting all API responses", "Removing HTTP methods", "Evolving an API while managing compatibility with existing clients"),
  q("What is pagination used for in an API?", "Returning large result sets in manageable portions", "Encrypting request bodies", "Creating new user accounts", "Replacing authentication", "Returning large result sets in manageable portions"),
  q("Why should REST APIs use meaningful HTTP status codes?", "To communicate the result of a request consistently", "To make URLs shorter", "To prevent all server errors", "To replace response bodies", "To communicate the result of a request consistently")
]);

addTopic("Backend Developer", "SQL", [
  q("Which SQL statement retrieves rows from a table?", "INSERT", "SELECT", "UPDATE", "DROP", "SELECT"),
  q("Which clause filters rows before grouping?", "HAVING", "WHERE", "ORDER BY", "GROUP BY", "WHERE"),
  q("Which clause filters groups after GROUP BY?", "WHERE", "HAVING", "LIMIT", "DISTINCT", "HAVING"),
  q("Which statement inserts a new row?", "UPDATE", "INSERT INTO", "ALTER TABLE", "SELECT", "INSERT INTO"),
  q("Which statement changes existing rows?", "INSERT", "UPDATE", "CREATE", "DROP", "UPDATE"),
  q("Which JOIN returns only matching rows from both tables?", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN", "INNER JOIN", "INNER JOIN"),
  q("Which aggregate function calculates the average of numeric values?", "SUM()", "COUNT()", "AVG()", "MIN()", "AVG()"),
  q("Which keyword removes duplicate rows from a query result?", "UNIQUE", "DISTINCT", "REMOVE", "ONLY", "DISTINCT"),
  q("Which constraint ensures values in a column are unique?", "CHECK", "UNIQUE", "DEFAULT", "NOT NULL", "UNIQUE"),
  q("Which SQL command removes all rows matching a condition?", "DROP", "DELETE", "ALTER", "CREATE", "DELETE")
]);

addTopic("Backend Developer", "DBMS", [
  q("What does DBMS stand for?", "Database Management System", "Data Backup Management Service", "Digital Base Mapping Software", "Database Monitoring System", "Database Management System"),
  q("What is a primary key?", "A column or set of columns that uniquely identifies a row", "A column that always contains duplicate values", "A column used only for sorting", "A column that stores passwords", "A column or set of columns that uniquely identifies a row"),
  q("What is a foreign key?", "A key used to reference a key in another or the same table", "A key used only for encryption", "A key that allows duplicate primary keys", "A key that stores database backups", "A key used to reference a key in another or the same table"),
  q("Which ACID property ensures all operations in a transaction succeed or none do?", "Consistency", "Isolation", "Atomicity", "Durability", "Atomicity"),
  q("Which ACID property ensures committed changes persist after a failure?", "Atomicity", "Consistency", "Isolation", "Durability", "Durability"),
  q("What is normalization intended to reduce?", "Data redundancy and update anomalies", "The number of database users", "The need for SQL", "The number of queries to zero", "Data redundancy and update anomalies"),
  q("What is an index used for in a database?", "Improving the speed of supported data retrieval operations", "Encrypting every table", "Automatically deleting duplicate rows", "Replacing all constraints", "Improving the speed of supported data retrieval operations"),
  q("What is a transaction?", "A logical unit of database work", "A type of database column", "A backup file format", "A query language", "A logical unit of database work"),
  q("What does a COMMIT operation do?", "Saves the transaction's changes", "Undoes the transaction's changes", "Deletes the database", "Creates a new table", "Saves the transaction's changes"),
  q("What is a database deadlock?", "A situation where transactions wait indefinitely for resources held by one another", "A successful database backup", "A type of SQL index", "A query that returns no rows", "A situation where transactions wait indefinitely for resources held by one another")
]);

addTopic("Backend Developer", "CRUD operations", [
  q("What does CRUD stand for?", "Create, Read, Update, Delete", "Connect, Retrieve, Upload, Download", "Create, Replace, Undo, Deploy", "Compile, Run, Update, Debug", "Create, Read, Update, Delete"),
  q("Which HTTP method is commonly used to retrieve a record?", "POST", "GET", "DELETE", "PATCH", "GET"),
  q("Which HTTP method is commonly used to create a record?", "GET", "POST", "HEAD", "OPTIONS", "POST"),
  q("Which HTTP method is commonly used to remove a record?", "PUT", "PATCH", "DELETE", "GET", "DELETE"),
  q("Which HTTP method is commonly used to partially modify a record?", "GET", "PATCH", "TRACE", "CONNECT", "PATCH"),
  q("What should an API usually return after successfully creating a resource?", "A suitable success status, often 201 Created", "500 Internal Server Error", "404 Not Found", "401 Unauthorized", "A suitable success status, often 201 Created"),
  q("Why should an API validate data before creating a database record?", "To prevent invalid or unexpected data from being stored", "To make every record identical", "To avoid using HTTP methods", "To disable database constraints", "To prevent invalid or unexpected data from being stored"),
  q("What is the purpose of a unique identifier in a CRUD API?", "To identify a specific resource for retrieval, update, or deletion", "To encrypt the resource", "To determine the browser's screen size", "To replace authentication", "To identify a specific resource for retrieval, update, or deletion"),
  q("What should an API do when a requested record does not exist?", "Return an appropriate not-found response", "Create a random replacement", "Return the entire database", "Ignore the request silently", "Return an appropriate not-found response"),
  q("Why should deletion endpoints verify authorization?", "To prevent unauthorized users from deleting protected data", "To increase response size", "To disable database transactions", "To make every record public", "To prevent unauthorized users from deleting protected data")
]);

addTopic("Backend Developer", "Authentication", [
  q("What is authentication?", "Verifying a user's identity", "Determining which records a user can edit", "Creating an API endpoint", "Encrypting an entire database", "Verifying a user's identity"),
  q("What is authorization?", "Verifying a user's identity", "Determining what an authenticated user is allowed to access", "Generating a password hash", "Creating a session identifier", "Determining what an authenticated user is allowed to access"),
  q("Why should passwords be hashed before storing them?", "To avoid storing plaintext passwords", "To make passwords easy to retrieve", "To shorten database queries", "To replace HTTPS", "To avoid storing plaintext passwords"),
  q("Which algorithm is commonly recommended for password hashing?", "MD5", "bcrypt", "Base64", "Plain SHA-1", "bcrypt"),
  q("What is a session used for?", "Maintaining authentication state across multiple requests", "Storing frontend CSS", "Replacing the database", "Creating a Git branch", "Maintaining authentication state across multiple requests"),
  q("What does JWT stand for?", "Java Web Transfer", "JSON Web Token", "JavaScript Web Transaction", "Joined Web Ticket", "JSON Web Token"),
  q("Which HTTP header commonly carries a bearer token?", "Content-Type", "Authorization", "Accept-Language", "Cache-Control", "Authorization"),
  q("Why is HTTPS important for authentication?", "It protects credentials and tokens while they travel over the network", "It removes the need for password hashing", "It stores credentials permanently", "It automatically verifies user roles", "It protects credentials and tokens while they travel over the network"),
  q("What is multi-factor authentication?", "Using two or more different types of verification factors", "Using two usernames", "Changing a password twice", "Using the same password on two devices", "Using two or more different types of verification factors"),
  q("What should happen when a login attempt has invalid credentials?", "The server should reject the attempt without revealing sensitive account details", "The server should return the stored password", "The server should grant administrator access", "The server should disable all validation", "The server should reject the attempt without revealing sensitive account details")
]);

// ==========================================
// BACKEND DEVELOPER - SPECIALIZATION
// ==========================================

addTopic("Backend Developer", "Choose a backend framework", [
  q("Which framework is commonly used with Node.js to build web APIs?", "Express.js", "React", "Bootstrap", "Tailwind CSS", "Express.js"),
  q("Which framework is commonly used to build Java backend applications?", "Spring Boot", "Vue", "Sass", "jQuery", "Spring Boot"),
  q("Which Python framework is commonly used for full-featured web applications?", "Django", "React", "Express.js", "Bootstrap", "Django"),
  q("What is middleware in a web framework?", "Code that runs during request-response processing", "A database table", "A CSS selector", "A programming language", "Code that runs during request-response processing"),
  q("What is dependency injection?", "Providing a component with the dependencies it needs", "Creating every dependency manually inside each method", "Converting dependencies into CSS", "Removing all external libraries", "Providing a component with the dependencies it needs"),
  q("What is routing in a backend framework?", "Mapping incoming requests to appropriate handlers", "Mapping database rows to CSS classes", "Creating user passwords", "Managing frontend animations", "Mapping incoming requests to appropriate handlers"),
  q("What is the purpose of a framework's validation feature?", "Checking whether incoming data meets defined rules", "Creating Git commits", "Replacing authentication", "Encrypting every response automatically", "Checking whether incoming data meets defined rules"),
  q("Why should developers learn the conventions of their chosen framework?", "To build applications consistently and use its features effectively", "To avoid understanding HTTP", "To eliminate the need for databases", "To make every framework identical", "To build applications consistently and use its features effectively"),
  q("What is a framework's ORM commonly used for?", "Mapping application objects to relational database structures", "Styling frontend components", "Managing network routers", "Compiling JavaScript", "Mapping application objects to relational database structures"),
  q("What should influence the choice of a backend framework?", "Project needs, ecosystem, performance, maintainability, and team familiarity", "The framework's logo color", "The number of letters in its name", "The file extension of the developer's editor", "Project needs, ecosystem, performance, maintainability, and team familiarity")
]);

addTopic("Backend Developer", "Build APIs", [
  q("What is an API endpoint?", "A URL or route through which a client accesses an API operation or resource", "A database backup", "A CSS class", "A Git commit", "A URL or route through which a client accesses an API operation or resource"),
  q("Which HTTP method is normally used to retrieve a resource?", "POST", "GET", "PATCH", "DELETE", "GET"),
  q("What is request validation?", "Checking incoming request data before processing it", "Checking the browser's CSS", "Testing the server's physical hardware", "Creating a database backup", "Checking incoming request data before processing it"),
  q("What is the purpose of API documentation?", "Explaining available endpoints, parameters, request formats, and responses", "Storing application passwords", "Replacing source code", "Managing database indexes", "Explaining available endpoints, parameters, request formats, and responses"),
  q("What is pagination used for?", "Dividing large result sets into smaller responses", "Encrypting API routes", "Creating user sessions", "Replacing HTTP status codes", "Dividing large result sets into smaller responses"),
  q("Why should API responses use consistent structures?", "To make client integration and error handling more predictable", "To make every response identical in content", "To prevent clients from parsing JSON", "To remove the need for status codes", "To make client integration and error handling more predictable"),
  q("What is rate limiting?", "Restricting how frequently a client can make requests", "Increasing database table size", "Encrypting API documentation", "Changing the HTTP method", "Restricting how frequently a client can make requests"),
  q("What is an API contract?", "An agreement describing how clients and servers communicate", "A legal contract for buying a server", "A database backup plan", "A frontend design template", "An agreement describing how clients and servers communicate"),
  q("Why should an API return appropriate error responses?", "So clients can understand and handle failures correctly", "To expose server stack traces to every user", "To avoid logging errors", "To make invalid requests successful", "So clients can understand and handle failures correctly"),
  q("What should be considered when designing a public API?", "Security, consistency, versioning, validation, and clear documentation", "Only the color of its documentation website", "Only the number of source files", "Avoiding all error responses", "Security, consistency, versioning, validation, and clear documentation")
]);

addTopic("Backend Developer", "Database integration", [
  q("What is the purpose of a database driver?", "Allowing an application to communicate with a database", "Creating frontend layouts", "Managing Git branches", "Compressing API responses", "Allowing an application to communicate with a database"),
  q("What is an ORM?", "Object-Relational Mapping", "Online Request Management", "Operational Runtime Module", "Object Routing Mechanism", "Object-Relational Mapping"),
  q("What is the purpose of a database connection pool?", "Reusing a managed set of database connections", "Creating a new database for every request", "Encrypting SQL statements", "Deleting idle database tables", "Reusing a managed set of database connections"),
  q("Why should parameterized queries be used?", "To safely pass values into SQL statements and reduce SQL injection risk", "To make SQL statements longer", "To remove database indexes", "To avoid database authentication", "To safely pass values into SQL statements and reduce SQL injection risk"),
  q("What is a database transaction?", "A logical unit of database operations", "A type of database column", "A server log file", "A frontend component", "A logical unit of database operations"),
  q("What does a foreign key help enforce?", "Referential integrity between related tables", "Frontend styling rules", "Password complexity", "API rate limits", "Referential integrity between related tables"),
  q("Why should database credentials be stored securely outside source code?", "To reduce the risk of exposing credentials", "To improve CSS performance", "To make queries execute without a database", "To remove the need for authentication", "To reduce the risk of exposing credentials"),
  q("What is connection leakage?", "Failing to release database connections after use", "Deleting a database table", "A SQL query returning no rows", "A database index being rebuilt", "Failing to release database connections after use"),
  q("What is the purpose of a database migration?", "Managing controlled changes to database schema or structure", "Moving a website between browsers", "Changing JavaScript variable names", "Compressing API requests", "Managing controlled changes to database schema or structure"),
  q("Why should database queries be monitored in production?", "To identify slow queries and performance problems", "To automatically change the frontend design", "To replace application logs", "To disable database transactions", "To identify slow queries and performance problems")
]);

addTopic("Backend Developer", "Testing", [
  q("What is unit testing?", "Testing an individual function or component in isolation", "Testing only the production network", "Deploying a server", "Checking only website colors", "Testing an individual function or component in isolation"),
  q("What is integration testing?", "Testing whether multiple components work together correctly", "Testing a single variable only", "Checking code formatting only", "Installing project dependencies", "Testing whether multiple components work together correctly"),
  q("What is an API test intended to verify?", "Endpoint behavior, status codes, response data, and error handling", "Only the website's font", "Only the developer's computer model", "Only the database's physical location", "Endpoint behavior, status codes, response data, and error handling"),
  q("What is a mock in backend testing?", "A controlled substitute for a real dependency", "A production database", "A server deployment", "A Git repository", "A controlled substitute for a real dependency"),
  q("What is a test assertion?", "A check that an expected condition is true", "A command that starts a server", "A database migration", "A package installation", "A check that an expected condition is true"),
  q("Why should backend tests include invalid input cases?", "To verify that validation and error handling work correctly", "To ensure invalid data is stored", "To avoid testing successful requests", "To remove input validation", "To verify that validation and error handling work correctly"),
  q("What is regression testing?", "Checking that existing functionality still works after changes", "Testing a feature before implementation", "Checking only network speed", "Deleting previous test cases", "Checking that existing functionality still works after changes"),
  q("What is test coverage?", "A measure of how much code is exercised by tests", "The number of users on a website", "The size of a database backup", "The number of API endpoints only", "A measure of how much code is exercised by tests"),
  q("Why should tests be repeatable?", "To produce reliable results across repeated test runs", "To make every test pass regardless of behavior", "To avoid using assertions", "To prevent code changes", "To produce reliable results across repeated test runs"),
  q("What is end-to-end testing?", "Testing complete application workflows across integrated components", "Testing one function in isolation", "Checking only source code formatting", "Testing only database indexes", "Testing complete application workflows across integrated components")
]);

addTopic("Backend Developer", "Deployment", [
  q("What does deployment mean?", "Making an application available in a target environment", "Writing code without running it", "Deleting the source repository", "Creating a database table", "Making an application available in a target environment"),
  q("Why are environment variables useful in deployment?", "They provide environment-specific configuration without hardcoding values", "They replace application source code", "They automatically test all API endpoints", "They create frontend components", "They provide environment-specific configuration without hardcoding values"),
  q("Why should production secrets not be committed to Git?", "They may be exposed and misused", "Git cannot store text files", "It prevents the server from starting", "It makes JavaScript invalid", "They may be exposed and misused"),
  q("What is a production environment?", "The environment where the application is made available to real users", "A local code editor", "A temporary test function", "A database schema diagram", "The environment where the application is made available to real users"),
  q("What is a reverse proxy commonly used for?", "Forwarding client requests to backend services and handling related traffic", "Compiling JavaScript", "Creating database tables", "Managing React component state", "Forwarding client requests to backend services and handling related traffic"),
  q("What is a process manager used for in backend deployment?", "Managing application processes and restarting them when needed", "Writing SQL queries", "Designing frontend pages", "Creating user passwords", "Managing application processes and restarting them when needed"),
  q("Why is HTTPS important in production?", "It protects data in transit between clients and servers", "It replaces all authentication checks", "It makes databases unnecessary", "It automatically prevents every attack", "It protects data in transit between clients and servers"),
  q("What is continuous integration?", "Automatically building and testing changes as they are integrated into a shared codebase", "Manually copying files to a server", "Creating a database backup once", "Writing frontend components", "Automatically building and testing changes as they are integrated into a shared codebase"),
  q("What is application monitoring used for?", "Observing application health, performance, and errors", "Replacing all testing", "Creating new API routes", "Changing database schemas automatically", "Observing application health, performance, and errors"),
  q("What should be verified after deploying a backend application?", "Service availability, API responses, database connectivity, logs, and configuration", "Only the project logo", "Only the local development server", "Only the source code editor", "Service availability, API responses, database connectivity, logs, and configuration")
]);

// ==========================================
// PYTHON DEVELOPER - FOUNDATION
// ==========================================

addTopic("Python Developer", "Python syntax", [
  q("Which character starts a single-line comment in Python?", "//", "#", "/*", "--", "#"),
  q("Which function displays output in Python?", "echo()", "print()", "displayText()", "write()", "print()"),
  q("Which function reads input from the user?", "scan()", "read()", "input()", "get()", "input()"),
  q("How are code blocks defined in Python?", "Curly braces", "Indentation", "Semicolons", "Parentheses", "Indentation"),
  q("Which symbol is used for exponentiation in Python?", "^", "**", "//", "%", "**"),
  q("What does the len() function return?", "The data type", "The number of elements", "The memory address", "The last element", "The number of elements"),
  q("Which keyword defines a function in Python?", "function", "func", "def", "method", "def"),
  q("Which keyword is used to import a module?", "include", "using", "import", "require", "import"),
  q("What is the result of 7 // 2 in Python?", "3.5", "4", "3", "1", "3"),
  q("Which statement exits a loop immediately?", "continue", "pass", "break", "skip", "break")
]);

addTopic("Python Developer", "Variables", [
  q("How do you assign the integer 10 to a variable named age?", "int age = 10", "age := 10", "age = 10", "let age = 10", "age = 10"),
  q("Which statement about Python variables is correct?", "Variables must be declared with a type", "Variables are created when values are assigned", "Variables can only store integers", "Variable names must start with a number", "Variables are created when values are assigned"),
  q("Which built-in function returns the type of a value?", "typeof()", "type()", "datatype()", "classof()", "type()"),
  q("What is the type of 3.14 in Python?", "int", "float", "str", "bool", "float"),
  q("What is the type of True in Python?", "int", "str", "bool", "float", "bool"),
  q("Which is a valid Python variable name?", "2count", "user-name", "user_name", "class", "user_name"),
  q("What does the int() function do?", "Converts a compatible value to an integer", "Converts an integer to a list", "Checks whether a value is a string", "Rounds every number upward", "Converts a compatible value to an integer"),
  q("Which operator gives the remainder after division?", "/", "//", "%", "**", "%"),
  q("What is the result of bool(0)?", "True", "False", "None", "0.0", "False"),
  q("What does None represent in Python?", "An empty string", "The absence of a value", "The integer zero", "A false string", "The absence of a value")
]);

addTopic("Python Developer", "Conditions", [
  q("Which keyword begins a conditional statement in Python?", "when", "if", "check", "condition", "if"),
  q("Which keyword handles an alternative condition after if?", "else if", "elseif", "elif", "otherwise", "elif"),
  q("Which operator checks equality in Python?", "=", "==", "===", "!=", "=="),
  q("Which operator means logical AND in Python?", "&&", "&", "and", "AND()", "and"),
  q("Which operator means logical OR in Python?", "||", "|", "or", "OR()", "or"),
  q("What is the result of 5 > 3 and 2 < 4?", "True", "False", "None", "2", "True"),
  q("Which keyword checks whether a value belongs to a sequence?", "contains", "in", "has", "inside", "in"),
  q("What is the result of not True?", "True", "False", "None", "1", "False"),
  q("Which operator checks whether two variables refer to the same object?", "==", "is", "=", "equals", "is"),
  q("What happens if no if or elif condition is true and an else block exists?", "The else block executes", "The program always stops", "The first if block executes", "A syntax error occurs", "The else block executes")
]);

addTopic("Python Developer", "Loops", [
  q("Which loop iterates over items in a sequence?", "switch", "for", "if", "try", "for"),
  q("Which loop continues while a condition is true?", "while", "foreach", "repeat-until", "switch", "while"),
  q("What does range(5) generate?", "Numbers from 1 to 5", "Numbers from 0 to 5", "Numbers from 0 to 4", "Numbers from 1 to 4", "Numbers from 0 to 4"),
  q("What does break do inside a loop?", "Skips the current iteration only", "Terminates the loop", "Restarts the loop", "Pauses the program permanently", "Terminates the loop"),
  q("What does continue do inside a loop?", "Terminates the entire program", "Skips the rest of the current iteration", "Exits the loop permanently", "Repeats the previous iteration", "Skips the rest of the current iteration"),
  q("How many times does this loop execute: for i in range(3)?", "2", "3", "4", "1", "3"),
  q("Which function returns both an index and an item while iterating?", "zip()", "enumerate()", "map()", "filter()", "enumerate()"),
  q("What is a nested loop?", "A loop placed inside another loop", "A loop without a condition", "A loop that runs only once", "A loop that cannot be interrupted", "A loop placed inside another loop"),
  q("What is the output of sum(range(1, 4))?", "3", "6", "10", "4", "6"),
  q("Which loop structure is suitable when the number of iterations depends on a changing condition?", "while", "if", "class", "import", "while")
]);

addTopic("Python Developer", "Functions", [
  q("Which keyword defines a function in Python?", "func", "def", "function", "define", "def"),
  q("Which keyword sends a value back from a function?", "yield only", "return", "break", "pass", "return"),
  q("What is a parameter?", "A variable listed in a function definition", "A value printed by the function only", "A module imported into Python", "A loop condition", "A variable listed in a function definition"),
  q("What is an argument?", "A value supplied when calling a function", "A function's return type declaration", "A variable that must be global", "A Python module", "A value supplied when calling a function"),
  q("What does a function return if it has no return statement?", "0", "False", "None", "An empty string", "None"),
  q("What is a default parameter value?", "A value used when the caller omits that argument", "A value that cannot be changed", "A required argument", "A global variable", "A value used when the caller omits that argument"),
  q("What does *args collect in a function definition?", "Additional positional arguments as a tuple", "Additional keyword arguments as a dictionary", "Only integer arguments", "The function's return values", "Additional positional arguments as a tuple"),
  q("What does **kwargs collect in a function definition?", "Additional positional arguments as a list", "Additional keyword arguments as a dictionary", "Only string arguments", "The function's local variables", "Additional keyword arguments as a dictionary"),
  q("What is a lambda function?", "A small anonymous function defined using lambda", "A function that can only return lists", "A function that runs in another process", "A class constructor", "A small anonymous function defined using lambda"),
  q("What is recursion?", "A function calling itself", "A function importing another module", "A function without parameters", "A function that cannot return values", "A function calling itself")
]);

addTopic("Python Developer", "Lists and dictionaries", [
  q("Which syntax creates a Python list?", "{}", "[]", "()", "<>", "[]"),
  q("Which syntax creates an empty dictionary?", "[]", "()", "{}", "set()", "{}"),
  q("Which list method adds an item to the end?", "add()", "append()", "insertEnd()", "push()", "append()"),
  q("Which list method removes and returns the last item by default?", "delete()", "remove()", "pop()", "discard()", "pop()"),
  q("How do you access the first element of a list named items?", "items[1]", "items[0]", "items.first", "items(-1)", "items[0]"),
  q("Which dictionary method returns the value for a key without raising KeyError when the key is missing?", "find()", "get()", "value()", "lookupOnly()", "get()"),
  q("Which method returns a view of a dictionary's keys?", "keys()", "values()", "items()", "get()", "keys()"),
  q("What does list slicing items[1:4] select?", "Elements at indices 1, 2, and 3", "Elements at indices 1 through 4", "Only the element at index 4", "The first four elements", "Elements at indices 1, 2, and 3"),
  q("What does the in operator check when used with a dictionary?", "Whether a value exists in the dictionary's values", "Whether a key exists in the dictionary", "Whether the dictionary is sorted", "Whether the dictionary is empty only", "Whether a key exists in the dictionary"),
  q("Which built-in structure stores unique elements?", "list", "tuple", "set", "dict values", "set")
]);

addTopic("Python Developer", "Modules", [
  q("What is a Python module?", "A Python file containing reusable definitions and statements", "A database table", "A type of loop", "A CSS stylesheet", "A Python file containing reusable definitions and statements"),
  q("Which statement imports the math module?", "include math", "import math", "using math", "require(math)", "import math"),
  q("What does pip commonly manage?", "Python package installation", "Git commits", "Database transactions", "Operating system processes", "Python package installation"),
  q("What is the purpose of __name__ == \"__main__\"?", "It checks whether a module is being run as the main program", "It imports every installed package", "It defines a class constructor", "It creates a virtual environment", "It checks whether a module is being run as the main program"),
  q("Which statement imports only sqrt from the math module?", "import math.sqrt", "from math import sqrt", "include sqrt from math", "using math.sqrt", "from math import sqrt"),
  q("What is a package in Python?", "A way to organize related modules", "A single variable", "A built-in loop", "A database connection", "A way to organize related modules"),
  q("What is a virtual environment used for?", "Isolating project dependencies", "Running Python without an interpreter", "Replacing the operating system", "Compiling SQL queries", "Isolating project dependencies"),
  q("Which command commonly creates a virtual environment named venv?", "python -m venv venv", "pip install venv venv", "python create venv", "git init venv", "python -m venv venv"),
  q("What is requirements.txt commonly used for?", "Listing project dependencies", "Storing Python passwords", "Defining database tables", "Recording Git commits", "Listing project dependencies"),
  q("Why should imports generally be organized clearly?", "To improve readability and maintainability", "To make every module execute twice", "To prevent code reuse", "To remove package dependencies", "To improve readability and maintainability")
]);

// ==========================================
// PYTHON DEVELOPER - CORE
// ==========================================

addTopic("Python Developer", "OOP", [
  q("What is a class in Python?", "A blueprint for creating objects", "A single loop", "A database record only", "A built-in module", "A blueprint for creating objects"),
  q("What is an object?", "An instance of a class", "A Python comment", "A function parameter", "A module import", "An instance of a class"),
  q("Which method is commonly used to initialize a new object's attributes?", "__init__", "__start__", "__new_object__", "__create__", "__init__"),
  q("What does self refer to in an instance method?", "The current instance", "The parent class only", "The Python interpreter", "The module name", "The current instance"),
  q("What is inheritance?", "Creating a class based on another class", "Creating multiple variables", "Calling a function recursively", "Importing a package", "Creating a class based on another class"),
  q("What is method overriding?", "A subclass providing its own implementation of an inherited method", "Calling the same method twice", "Defining a method without parameters", "Removing a class method", "A subclass providing its own implementation of an inherited method"),
  q("What is encapsulation?", "Bundling data and methods while controlling access to implementation details", "Creating multiple unrelated classes", "Running code in parallel", "Converting objects into strings only", "Bundling data and methods while controlling access to implementation details"),
  q("What is polymorphism?", "Using a common interface with different implementations", "Storing only one object", "Preventing inheritance", "Creating variables with fixed values", "Using a common interface with different implementations"),
  q("Which decorator defines a class method?", "@staticmethod", "@classmethod", "@property", "@classproperty", "@classmethod"),
  q("What does super() commonly provide?", "Access to methods from a parent class in the method resolution order", "Access to global variables only", "A new Python interpreter", "A database connection", "Access to methods from a parent class in the method resolution order")
]);

addTopic("Python Developer", "File handling", [
  q("Which built-in function opens a file in Python?", "read()", "open()", "file()", "load()", "open()"),
  q("Which file mode opens a file for reading?", "\"w\"", "\"a\"", "\"r\"", "\"x\"", "\"r\""),
  q("Which file mode opens a file for writing and truncates existing content?", "\"r\"", "\"w\"", "\"a\"", "\"x\"", "\"w\""),
  q("Which file mode appends data to an existing file?", "\"r\"", "\"w\"", "\"a\"", "\"x\"", "\"a\""),
  q("Why is the with statement recommended when working with files?", "It ensures the file is properly closed when the block exits", "It automatically encrypts the file", "It prevents all file errors", "It converts the file to JSON", "It ensures the file is properly closed when the block exits"),
  q("Which method reads the entire remaining file content as a string?", "read()", "readline()", "write()", "seek()", "read()"),
  q("Which method reads one line from a file?", "read()", "readline()", "writelines()", "close()", "readline()"),
  q("Which method writes a string to a file?", "read()", "write()", "scan()", "parse()", "write()"),
  q("Which exception may occur when opening a file that does not exist in read mode?", "FileNotFoundError", "IndexError", "KeyError", "ZeroDivisionError", "FileNotFoundError"),
  q("Which module is commonly used to work with filesystem paths?", "pathlib", "random", "statistics", "turtle", "pathlib")
]);

addTopic("Python Developer", "Exception handling", [
  q("Which keyword begins an exception-handling block?", "catch", "try", "error", "handle", "try"),
  q("Which block handles an exception raised in a try block?", "finally", "except", "else", "raise", "except"),
  q("Which block runs whether or not an exception occurs?", "except", "else", "finally", "assert", "finally"),
  q("Which keyword explicitly raises an exception?", "throw", "raise", "error", "except", "raise"),
  q("Which exception is raised when dividing an integer by zero?", "ValueError", "TypeError", "ZeroDivisionError", "IndexError", "ZeroDivisionError"),
  q("Which exception commonly occurs when converting an invalid string to an integer?", "ValueError", "KeyError", "ImportError", "NameError", "ValueError"),
  q("What is the purpose of a custom exception?", "Representing application-specific error conditions", "Replacing every built-in exception", "Preventing all errors", "Creating a new data type for lists", "Representing application-specific error conditions"),
  q("Why should exception handlers avoid catching every exception without a reason?", "They can hide unexpected errors and make debugging difficult", "Python does not support broad exception handling", "It makes all errors fatal", "It prevents files from closing", "They can hide unexpected errors and make debugging difficult"),
  q("What does the else block do in a try-except structure?", "Runs when no exception occurs in the try block", "Runs only when an exception occurs", "Always runs before try", "Raises an exception automatically", "Runs when no exception occurs in the try block"),
  q("What is exception propagation?", "An exception moving up the call stack when not handled locally", "An exception being converted into a comment", "A loop repeating after an error", "A variable changing its type", "An exception moving up the call stack when not handled locally")
]);

addTopic("Python Developer", "APIs", [
  q("What does API stand for?", "Application Programming Interface", "Application Process Integration", "Advanced Program Instruction", "Automated Programming Internet", "Application Programming Interface"),
  q("Which Python library is commonly used to send HTTP requests?", "requests", "pandas", "numpy", "matplotlib", "requests"),
  q("Which HTTP method is commonly used to retrieve API data?", "POST", "GET", "DELETE", "PATCH", "GET"),
  q("Which Python method parses a JSON response body using the requests library?", "response.json()", "response.parse()", "json.response()", "response.dict()", "response.json()"),
  q("What does an HTTP 404 response indicate?", "Unauthorized", "Not Found", "Server Error", "Successful Creation", "Not Found"),
  q("Why should API requests use timeouts?", "To avoid waiting indefinitely for a response", "To guarantee every request succeeds", "To encrypt the request body", "To prevent the server from logging requests", "To avoid waiting indefinitely for a response"),
  q("Which Python module provides a standard-library JSON parser?", "csv", "json", "pickle", "sqlite3", "json"),
  q("What is an API key commonly used for?", "Identifying or authenticating an application to an API", "Styling API responses", "Creating database tables", "Replacing HTTP methods", "Identifying or authenticating an application to an API"),
  q("Why should API keys be kept out of public source repositories?", "They can be copied and misused by others", "They cannot be stored as text", "They stop Python from running", "They make JSON invalid", "They can be copied and misused by others"),
  q("What is rate limiting in an API?", "Restricting how many requests can be made within a period", "Increasing the response body size", "Changing a request into a database table", "Removing API authentication", "Restricting how many requests can be made within a period")
]);

addTopic("Python Developer", "SQL", [
  q("Which SQL command retrieves records?", "INSERT", "SELECT", "UPDATE", "DELETE", "SELECT"),
  q("Which clause filters rows based on a condition?", "WHERE", "GROUP BY", "ORDER BY", "HAVING", "WHERE"),
  q("Which SQL command adds a new row?", "UPDATE", "INSERT INTO", "ALTER", "DROP", "INSERT INTO"),
  q("Which SQL command modifies existing rows?", "CREATE", "UPDATE", "SELECT", "TRUNCATE", "UPDATE"),
  q("Which JOIN returns rows with matching values in both tables?", "LEFT JOIN", "INNER JOIN", "FULL OUTER JOIN", "CROSS JOIN", "INNER JOIN"),
  q("Which aggregate function counts rows?", "SUM()", "AVG()", "COUNT()", "MIN()", "COUNT()"),
  q("Which clause groups rows with common values?", "ORDER BY", "GROUP BY", "WHERE", "LIMIT", "GROUP BY"),
  q("Which keyword removes duplicate results?", "DISTINCT", "UNIQUE ROWS", "REMOVE", "ONLY", "DISTINCT"),
  q("What is a primary key?", "A column or group of columns that uniquely identifies a row", "A column containing only duplicate values", "A column used only for sorting", "A column that stores SQL commands", "A column or group of columns that uniquely identifies a row"),
  q("Why should parameterized queries be used in Python database code?", "To safely pass values and reduce SQL injection risk", "To make SQL statements execute without a database", "To remove database constraints", "To replace database authentication", "To safely pass values and reduce SQL injection risk")
]);

addTopic("Python Developer", "Git", [
  q("What is Git?", "A distributed version control system", "A Python framework", "A database engine", "An operating system", "A distributed version control system"),
  q("Which command initializes a repository?", "git start", "git init", "git new", "git create", "git init"),
  q("Which command shows modified and staged files?", "git status", "git log", "git push", "git clone", "git status"),
  q("Which command stages a file?", "git commit", "git add", "git pull", "git merge", "git add"),
  q("Which command saves staged changes in repository history?", "git save", "git commit", "git upload", "git stage", "git commit"),
  q("Which command downloads a remote repository as a local copy?", "git clone", "git push", "git reset", "git diff", "git clone"),
  q("Which command uploads local commits to a remote repository?", "git fetch", "git push", "git init", "git status", "git push"),
  q("What is a Git branch used for?", "Working on changes independently", "Deleting all project files", "Storing database records", "Running Python scripts", "Working on changes independently"),
  q("Which command displays commit history?", "git status", "git log", "git add", "git clean", "git log"),
  q("What is the purpose of .gitignore?", "Specifying files and directories Git should ignore", "Storing commit history", "Defining Python classes", "Creating a virtual environment", "Specifying files and directories Git should ignore")
]);

// ==========================================
// PYTHON DEVELOPER - SPECIALIZATION
// ==========================================

addTopic("Python Developer", "Choose backend, automation, data or AI", [
  q("Which Python framework is commonly used to build REST APIs?", "FastAPI", "Matplotlib", "NumPy", "OpenPyXL", "FastAPI"),
  q("Which Python library is commonly used for browser automation?", "Selenium", "Pandas", "NumPy", "Seaborn", "Selenium"),
  q("Which library is commonly used for data manipulation?", "Pandas", "Flask", "Requests", "Pytest", "Pandas"),
  q("Which library is commonly used for numerical computing?", "NumPy", "Django", "Beautiful Soup", "Selenium", "NumPy"),
  q("Which Python library is commonly used for machine learning?", "Scikit-learn", "Flask", "Requests", "OpenPyXL", "Scikit-learn"),
  q("Which tool is commonly used to schedule recurring Python tasks on Unix-like systems?", "cron", "npm", "Vite", "Maven", "cron"),
  q("Which Python library is commonly used for web scraping HTML?", "Beautiful Soup", "NumPy", "TensorFlow", "Pytest", "Beautiful Soup"),
  q("What should guide the choice of a Python specialization?", "Personal goals, project requirements, and relevant job opportunities", "The shortest library name", "The number of imports in an example", "The color of the documentation website", "Personal goals, project requirements, and relevant job opportunities"),
  q("Which type of task is commonly associated with automation?", "Repeating routine operations through scripts", "Designing database hardware", "Manually repeating every operation", "Replacing all application testing", "Repeating routine operations through scripts"),
  q("Why should a developer learn the fundamentals before relying heavily on libraries?", "To understand the behavior, limitations, and errors of the tools being used", "Libraries eliminate the need for programming knowledge", "Fundamentals are only useful for frontend development", "Libraries always work without configuration", "To understand the behavior, limitations, and errors of the tools being used")
]);

addTopic("Python Developer", "Learn relevant libraries/frameworks", [
  q("Which library is commonly used to make HTTP requests in Python?", "requests", "NumPy", "Pandas", "Matplotlib", "requests"),
  q("Which library is commonly used for tabular data analysis?", "Pandas", "Flask", "Selenium", "Pytest", "Pandas"),
  q("Which library provides multidimensional arrays and numerical operations?", "NumPy", "Django", "Requests", "Beautiful Soup", "NumPy"),
  q("Which framework is commonly used for Python web applications?", "Django", "NumPy", "Matplotlib", "OpenPyXL", "Django"),
  q("Which framework is designed for building APIs with Python and supports automatic interactive API documentation?", "FastAPI", "Pygame", "Turtle", "Tkinter", "FastAPI"),
  q("Which library is commonly used to create static charts in Python?", "Matplotlib", "Requests", "Flask", "SQLAlchemy", "Matplotlib"),
  q("Which library is commonly used for machine learning workflows?", "Scikit-learn", "Beautiful Soup", "OpenPyXL", "Pathlib", "Scikit-learn"),
  q("What is SQLAlchemy commonly used for?", "Database toolkit and object-relational mapping", "Image processing", "Browser automation", "Numerical plotting", "Database toolkit and object-relational mapping"),
  q("What is Pytest used for?", "Testing Python code", "Creating web page layouts", "Managing SQL databases", "Building machine learning models", "Testing Python code"),
  q("Why should developers read library documentation?", "To understand supported features, correct usage, and limitations", "To avoid testing their code", "To replace programming fundamentals", "To guarantee there will be no bugs", "To understand supported features, correct usage, and limitations")
]);

addTopic("Python Developer", "Build projects", [
  q("What is a minimum viable product (MVP)?", "A basic version that delivers the core value of a product", "A fully completed enterprise platform", "A project without working features", "A design mockup only", "A basic version that delivers the core value of a product"),
  q("Why should a project have a README file?", "To explain its purpose, setup, usage, and important details", "To store private passwords", "To replace source code", "To execute database queries", "To explain its purpose, setup, usage, and important details"),
  q("What is a project requirement?", "A capability or constraint the application must satisfy", "A random code comment", "A Git commit identifier", "A package installation command", "A capability or constraint the application must satisfy"),
  q("Why should project code be organized into modules?", "To improve separation of concerns and maintainability", "To make every function global", "To prevent code reuse", "To remove all dependencies", "To improve separation of concerns and maintainability"),
  q("What is version control useful for in a project?", "Tracking changes and collaborating safely", "Replacing all testing", "Automatically fixing every bug", "Hosting a production database", "Tracking changes and collaborating safely"),
  q("Why should a project include error handling?", "To handle expected failures and provide useful feedback", "To hide every error from developers", "To prevent all invalid input from existing", "To remove the need for testing", "To handle expected failures and provide useful feedback"),
  q("What is a test case?", "A defined input, action, and expected result used to verify behavior", "A production server", "A database password", "A project logo", "A defined input, action, and expected result used to verify behavior"),
  q("Why should project dependencies be documented?", "To help others install and reproduce the project environment", "To make the project depend on every available package", "To hide the source code", "To replace the README", "To help others install and reproduce the project environment"),
  q("What should be checked before publishing a project repository?", "Secrets, configuration, documentation, and whether the project runs", "Only the repository name", "Only the number of commits", "Only the editor theme", "Secrets, configuration, documentation, and whether the project runs"),
  q("What makes a project useful in a developer portfolio?", "A working solution with clear purpose, readable code, documentation, and demonstrable features", "A large number of empty files", "A complicated title without implementation", "Copied code without understanding", "A working solution with clear purpose, readable code, documentation, and demonstrable features")
]);

// ==========================================
// DATA ANALYST - FOUNDATION
// ==========================================

addTopic("Data Analyst", "Excel basics", [
  q("Which Excel function adds a range of numbers?", "COUNT()", "SUM()", "MAX()", "AVERAGE()", "SUM()"),
  q("Which function calculates the arithmetic mean?", "MEDIAN()", "MODE()", "AVERAGE()", "SUM()", "AVERAGE()"),
  q("Which function counts cells containing numbers?", "COUNTA()", "COUNT()", "COUNTBLANK()", "SUM()", "COUNT()"),
  q("Which Excel symbol begins a formula?", "#", "=", "@", "$", "="),
  q("What is the purpose of an absolute cell reference such as $A$1?", "It changes when copied", "It keeps the referenced row and column fixed", "It deletes the referenced cell", "It converts text to numbers", "It keeps the referenced row and column fixed"),
  q("Which Excel feature arranges data in ascending or descending order?", "Filter", "Sort", "Freeze Panes", "Data Validation", "Sort"),
  q("Which feature displays only rows that meet specified criteria?", "Filter", "Merge Cells", "Wrap Text", "Format Painter", "Filter"),
  q("Which function returns the largest value in a range?", "MIN()", "LARGE()", "MAX()", "TOP()", "MAX()"),
  q("What does the IF function do?", "Counts cells", "Checks a condition and returns different results", "Sorts rows", "Removes duplicates", "Checks a condition and returns different results"),
  q("What is a PivotTable primarily used for?", "Writing programming code", "Summarizing and analyzing tabular data", "Creating database passwords", "Encrypting worksheets", "Summarizing and analyzing tabular data")
]);

addTopic("Data Analyst", "Basic statistics", [
  q("What is the mean of 2, 4, and 6?", "3", "4", "5", "6", "4"),
  q("What is the median of 3, 7, and 9?", "3", "7", "9", "19", "7"),
  q("What is the mode of 2, 3, 3, 4, and 5?", "2", "3", "4", "5", "3"),
  q("What does the range of a dataset measure?", "The difference between maximum and minimum values", "The average value", "The most frequent value", "The number of columns", "The difference between maximum and minimum values"),
  q("What does standard deviation measure?", "The central value", "The spread of values around the mean", "The number of observations", "The largest observation", "The spread of values around the mean"),
  q("What is a population in statistics?", "A subset selected for a survey", "The complete group being studied", "Only missing observations", "A chart of observations", "The complete group being studied"),
  q("What is a sample?", "The entire population", "A subset of a population used for analysis", "A type of average", "A measure of spread", "A subset of a population used for analysis"),
  q("What does correlation measure?", "The strength and direction of association between variables", "The cause of an event", "The total number of records", "The difference between two medians", "The strength and direction of association between variables"),
  q("What is an outlier?", "A value unusually distant from the rest of the observations", "The most common value", "A missing column name", "The average of a dataset", "A value unusually distant from the rest of the observations"),
  q("What is the probability of getting heads on a fair coin toss?", "0", "0.25", "0.5", "1", "0.5")
]);

addTopic("Data Analyst", "Data types", [
  q("Which data type represents whole numbers?", "Integer", "String", "Boolean", "Date", "Integer"),
  q("Which data type represents decimal numbers?", "Boolean", "Float", "String", "Integer", "Float"),
  q("Which data type is suitable for storing a person's name?", "Integer", "Boolean", "String", "Date", "String"),
  q("Which data type represents true or false values?", "Float", "Boolean", "String", "Timestamp", "Boolean"),
  q("Which data type is appropriate for storing a calendar date?", "Date", "Boolean", "Integer only", "Binary", "Date"),
  q("What is categorical data?", "Data representing groups or labels", "Data containing only measurements", "Data that must be encrypted", "Data with no repeated values", "Data representing groups or labels"),
  q("What is numerical data?", "Data expressed as measurable or countable numbers", "Data consisting only of labels", "Data consisting only of images", "Data that cannot be analyzed", "Data expressed as measurable or countable numbers"),
  q("Which is an example of ordinal data?", "Customer satisfaction: low, medium, high", "Customer ID number", "Temperature in Celsius", "Number of products sold", "Customer satisfaction: low, medium, high"),
  q("Which is an example of nominal data?", "Product category", "Customer satisfaction ranking", "Temperature", "Monthly revenue", "Product category"),
  q("Why is it important to identify data types before analysis?", "It helps determine suitable operations and analysis methods", "It automatically removes all errors", "It guarantees accurate predictions", "It eliminates the need for cleaning", "It helps determine suitable operations and analysis methods")
]);

addTopic("Data Analyst", "Data cleaning concepts", [
  q("What is data cleaning?", "Identifying and correcting or handling inaccurate, incomplete, or inconsistent data", "Creating charts from raw data only", "Encrypting a database", "Deleting every repeated value without checking", "Identifying and correcting or handling inaccurate, incomplete, or inconsistent data"),
  q("What is a missing value?", "A field with no recorded value", "A value that appears twice", "A value larger than average", "A value stored as a string", "A field with no recorded value"),
  q("What is a duplicate record?", "A record repeated more than once", "A record with a missing column", "A record with a negative value", "A record in ascending order", "A record repeated more than once"),
  q("What is data standardization?", "Converting values into a consistent format or scale", "Removing all numerical columns", "Sorting records alphabetically", "Creating duplicate rows", "Converting values into a consistent format or scale"),
  q("Which is a sensible first step when encountering missing values?", "Delete the entire dataset", "Inspect their extent and pattern", "Replace every missing value with zero immediately", "Ignore them in all cases", "Inspect their extent and pattern"),
  q("Why should duplicate records be investigated?", "They may distort counts, totals, and analysis", "They always improve data quality", "They make all data categorical", "They automatically reveal causation", "They may distort counts, totals, and analysis"),
  q("What is an inconsistent date format?", "Dates represented using different conventions in the same dataset", "Dates sorted chronologically", "Dates stored in a date column", "Dates with valid timestamps", "Dates represented using different conventions in the same dataset"),
  q("What is an invalid value?", "A value that violates expected rules or constraints", "A value that is above the mean", "A value that appears only once", "A value stored in a numeric column", "A value that violates expected rules or constraints"),
  q("Why should outliers not be removed automatically?", "They may represent genuine and important observations", "They are always caused by spelling errors", "They cannot affect statistical analysis", "They are never useful", "They may represent genuine and important observations"),
  q("What should be done after cleaning a dataset?", "Validate the changes and check data quality again", "Delete the original data without a record", "Assume all errors are gone", "Convert every column to text", "Validate the changes and check data quality again")
]);

// ==========================================
// DATA ANALYST - CORE
// ==========================================

addTopic("Data Analyst", "SQL", [
  q("Which SQL statement retrieves data from a table?", "SELECT", "INSERT", "UPDATE", "DELETE", "SELECT"),
  q("Which clause filters rows before grouping?", "HAVING", "WHERE", "ORDER BY", "LIMIT", "WHERE"),
  q("Which clause filters grouped results using aggregate conditions?", "WHERE", "HAVING", "DISTINCT", "JOIN", "HAVING"),
  q("Which JOIN returns every row from the left table and matching rows from the right table?", "INNER JOIN", "RIGHT JOIN", "LEFT JOIN", "CROSS JOIN", "LEFT JOIN"),
  q("Which function calculates the average of a numeric column?", "SUM()", "COUNT()", "AVG()", "MAX()", "AVG()"),
  q("Which clause sorts query results?", "GROUP BY", "ORDER BY", "WHERE", "HAVING", "ORDER BY"),
  q("Which SQL expression checks for missing values represented by NULL?", "column = NULL", "column IS NULL", "column == NULL", "column EQUALS NULL", "column IS NULL"),
  q("Which keyword removes duplicate rows from query results?", "UNIQUE", "DISTINCT", "REMOVE", "DEDUP", "DISTINCT"),
  q("What does GROUP BY do?", "Combines rows with matching values into groups", "Deletes duplicate tables", "Sorts all columns alphabetically", "Changes the data type of a column", "Combines rows with matching values into groups"),
  q("Which SQL function returns the number of non-NULL values in a column?", "COUNT(column_name)", "SUM(column_name)", "AVG(column_name)", "MAX(column_name)", "COUNT(column_name)")
]);

addTopic("Data Analyst", "Advanced Excel", [
  q("Which Excel function performs a lookup in a range and returns a corresponding value?", "XLOOKUP()", "COUNTBLANK()", "CONCAT()", "ROUND()", "XLOOKUP()"),
  q("Which function counts cells that meet one condition?", "COUNTIF()", "SUM()", "AVERAGE()", "LEFT()", "COUNTIF()"),
  q("Which function adds values that meet a specified condition?", "COUNTIF()", "SUMIF()", "MAX()", "LEN()", "SUMIF()"),
  q("What does conditional formatting do?", "Applies formatting based on cell values or rules", "Deletes cells that fail a condition", "Creates database relationships", "Converts formulas into charts", "Applies formatting based on cell values or rules"),
  q("Which function combines text from multiple cells?", "CONCAT()", "COUNT()", "RANK()", "MATCH()", "CONCAT()"),
  q("What does IFERROR(value, alternative) do?", "Returns an alternative when the expression produces an error", "Returns only blank cells", "Sorts a range", "Counts errors without changing the result", "Returns an alternative when the expression produces an error"),
  q("Which Excel feature restricts what users can enter into a cell?", "Data Validation", "Freeze Panes", "Page Layout", "Format Painter", "Data Validation"),
  q("What is the purpose of a named range?", "Giving a meaningful name to a cell or range reference", "Creating a password for a worksheet", "Removing formulas", "Sorting rows by color", "Giving a meaningful name to a cell or range reference"),
  q("Which function can return the position of a matching item in a range?", "MATCH()", "SUM()", "TODAY()", "PROPER()", "MATCH()"),
  q("Why use Power Query in Excel?", "To connect to, transform, and combine data", "To create operating system processes", "To replace all worksheet formulas", "To write Python classes", "To connect to, transform, and combine data")
]);

addTopic("Data Analyst", "Data visualization", [
  q("Which chart is generally suitable for comparing values across categories?", "Bar chart", "Scatter plot", "Histogram", "Area map", "Bar chart"),
  q("Which chart is commonly used to show trends over time?", "Pie chart", "Line chart", "Treemap", "Donut chart", "Line chart"),
  q("Which chart is useful for showing the distribution of a continuous variable?", "Histogram", "Pie chart", "Stacked bar chart", "Network diagram", "Histogram"),
  q("Which chart is useful for examining the relationship between two numerical variables?", "Scatter plot", "Pie chart", "Donut chart", "Stacked area chart", "Scatter plot"),
  q("Which chart is commonly used to display proportions of a whole for a small number of categories?", "Pie chart", "Line chart", "Scatter plot", "Histogram", "Pie chart"),
  q("What is a dashboard?", "A visual display of key metrics and information", "A database backup file", "A programming language", "A data-cleaning algorithm", "A visual display of key metrics and information"),
  q("Why should chart axes be labeled?", "To make the represented values and units understandable", "To increase the number of data points", "To remove outliers", "To change the underlying dataset", "To make the represented values and units understandable"),
  q("What can a misleading truncated y-axis do?", "Exaggerate apparent differences between values", "Automatically correct missing data", "Guarantee unbiased interpretation", "Convert categorical data to numerical data", "Exaggerate apparent differences between values"),
  q("What is a heatmap commonly used to show?", "Values through color intensity across a matrix", "Only chronological trends", "Only geographic coordinates", "A list of database tables", "Values through color intensity across a matrix"),
  q("What is an important principle when selecting a chart?", "Choose a chart that fits the analytical question and data", "Always use a 3D chart", "Use as many colors as possible", "Choose the most complex chart available", "Choose a chart that fits the analytical question and data")
]);

addTopic("Data Analyst", "Exploratory data analysis", [
  q("What is exploratory data analysis (EDA)?", "Examining data to understand its structure, patterns, and anomalies", "Deploying a machine learning model", "Creating a production database", "Writing application user interfaces", "Examining data to understand its structure, patterns, and anomalies"),
  q("Which measure is less affected by extreme values than the mean?", "Median", "Variance", "Range", "Maximum", "Median"),
  q("What does a correlation matrix summarize?", "Pairwise correlations among numerical variables", "Missing values in every text column", "The number of database tables", "The distribution of file sizes", "Pairwise correlations among numerical variables"),
  q("Why inspect a dataset's shape?", "To understand its number of rows and columns", "To identify the programming language used", "To calculate its encryption key", "To determine its file permissions", "To understand its number of rows and columns"),
  q("What does a box plot help identify?", "Median, quartiles, spread, and potential outliers", "Only the total number of rows", "Only the most frequent category", "The names of all columns", "Median, quartiles, spread, and potential outliers"),
  q("What is a univariate analysis?", "Analysis of one variable", "Analysis of two variables", "Analysis of three databases", "Analysis of model deployment", "Analysis of one variable"),
  q("What is a bivariate analysis?", "Analysis of two variables", "Analysis of one variable only", "Analysis of source code", "Analysis of server logs only", "Analysis of two variables"),
  q("What does a skewed distribution indicate?", "The distribution is asymmetric", "All observations are identical", "The dataset contains no numerical values", "The mean must equal the median", "The distribution is asymmetric"),
  q("Why examine missing-value patterns during EDA?", "Missingness may reveal data collection issues or systematic bias", "Missing values always mean the data is useless", "It automatically fills all missing cells", "It guarantees the dataset is representative", "Missingness may reveal data collection issues or systematic bias"),
  q("What is a key purpose of EDA before building a model?", "To understand data quality, relationships, and potential issues", "To guarantee perfect model accuracy", "To remove the need for validation", "To select a model without considering the problem", "To understand data quality, relationships, and potential issues")
]);

addTopic("Data Analyst", "Business metrics", [
  q("What is a key performance indicator (KPI)?", "A measurable value used to track progress toward an objective", "A programming language", "A database index", "A chart formatting rule", "A measurable value used to track progress toward an objective"),
  q("How is revenue generally calculated for a single product with one price?", "Units sold × selling price per unit", "Units sold ÷ selling price", "Selling price − units sold", "Units sold + selling price", "Units sold × selling price per unit"),
  q("What is conversion rate?", "The percentage of users who complete a desired action", "The total number of website pages", "The cost of storing customer records", "The average time a server runs", "The percentage of users who complete a desired action"),
  q("How is customer retention generally measured?", "The proportion of customers who continue using a product over a period", "The number of new visitors only", "The total number of products in stock", "The number of database queries", "The proportion of customers who continue using a product over a period"),
  q("What does churn rate measure?", "The proportion of customers who stop using a service over a period", "The proportion of new customers", "The total sales revenue", "The average order value", "The proportion of customers who stop using a service over a period"),
  q("What is average order value (AOV)?", "Revenue divided by number of orders", "Orders divided by website visitors", "Profit divided by employees", "Customers divided by revenue", "Revenue divided by number of orders"),
  q("What does customer acquisition cost (CAC) estimate?", "The cost of acquiring a new customer", "The total revenue from all customers", "The number of returning customers", "The cost of a database server", "The cost of acquiring a new customer"),
  q("What is month-over-month growth?", "Change in a metric compared with the previous month", "Change compared only with the same day", "The total value since the company started", "The average across all years", "Change in a metric compared with the previous month"),
  q("Why should a business metric have a clear definition?", "To ensure consistent calculation and interpretation", "To make the metric impossible to compare", "To avoid collecting data", "To guarantee a positive result", "To ensure consistent calculation and interpretation"),
  q("What is segmentation in business analysis?", "Dividing customers or data into meaningful groups", "Deleting all low-value customers", "Combining every customer into one record", "Changing a metric's unit", "Dividing customers or data into meaningful groups")
]);

// ==========================================
// DATA ANALYST - SPECIALIZATION
// ==========================================

addTopic("Data Analyst", "Power BI or Tableau", [
  q("What is Power BI primarily used for?", "Business intelligence, data modeling, and interactive reporting", "Operating system management", "Writing mobile applications", "Version control", "Business intelligence, data modeling, and interactive reporting"),
  q("What is Tableau primarily used for?", "Data visualization and interactive analytics", "Managing Python packages", "Building REST APIs", "Editing source code", "Data visualization and interactive analytics"),
  q("What is a dashboard in Power BI or Tableau?", "A consolidated visual view of important information", "A database backup", "A command-line script", "A programming language", "A consolidated visual view of important information"),
  q("What is a data model?", "A representation of tables and their relationships", "A chart color palette", "A report export format", "A list of user passwords", "A representation of tables and their relationships"),
  q("What does a relationship between tables help establish?", "How records in different tables are connected", "How a chart is animated", "How a file is compressed", "How a report is printed", "How records in different tables are connected"),
  q("What is a slicer commonly used for in Power BI?", "Filtering report data interactively", "Writing SQL procedures", "Changing source file permissions", "Creating Python packages", "Filtering report data interactively"),
  q("What is DAX used for in Power BI?", "Creating calculations and measures in data models", "Designing HTML pages", "Managing Git branches", "Building Docker images", "Creating calculations and measures in data models"),
  q("What is a calculated measure commonly used for?", "Computing an aggregated value based on filter context", "Storing a static image", "Changing a database password", "Replacing the source dataset", "Computing an aggregated value based on filter context"),
  q("Why should dashboards avoid unnecessary visual elements?", "To keep attention on the most important information", "To make reports harder to interpret", "To increase data duplication", "To hide the metric definitions", "To keep attention on the most important information"),
  q("What should be considered when publishing a BI report?", "Data accuracy, access permissions, refresh behavior, and intended audience", "Only the background color", "Only the number of charts", "Only the report file name", "Data accuracy, access permissions, refresh behavior, and intended audience")
]);

addTopic("Data Analyst", "Python for data analysis", [
  q("Which Python library is widely used for data analysis?", "Pandas", "Flask", "Selenium", "Django", "Pandas"),
  q("Which library provides numerical arrays used in data analysis?", "NumPy", "Requests", "Beautiful Soup", "Pytest", "NumPy"),
  q("Which library is commonly used for plotting charts in Python?", "Matplotlib", "SQLAlchemy", "FastAPI", "Pydantic", "Matplotlib"),
  q("Which Pandas function reads a CSV file?", "pd.read_csv()", "pd.open_csv()", "pd.load_table()", "pd.import_csv()", "pd.read_csv()"),
  q("Which Pandas attribute returns the dimensions of a DataFrame?", "df.size", "df.shape", "df.columns_count", "df.length", "df.shape"),
  q("Which Pandas method displays the first few rows?", "df.tail()", "df.head()", "df.describe()", "df.info()", "df.head()"),
  q("Which Pandas method provides summary statistics for numerical columns by default?", "df.info()", "df.describe()", "df.shape", "df.sample()", "df.describe()"),
  q("Which Pandas method identifies missing values?", "df.isna()", "df.sort()", "df.rename()", "df.merge()", "df.isna()"),
  q("Which Pandas method combines DataFrames using matching column values?", "pd.merge()", "pd.read_csv()", "pd.describe()", "pd.plot()", "pd.merge()"),
  q("Which Pandas operation groups rows for aggregation?", "groupby()", "head()", "astype()", "dropna()", "groupby()")
]);

addTopic("Data Analyst", "Pandas", [
  q("What is a Pandas DataFrame?", "A two-dimensional labeled tabular data structure", "A one-dimensional Python string", "A database server", "A visualization library", "A two-dimensional labeled tabular data structure"),
  q("What is a Pandas Series?", "A one-dimensional labeled array", "A two-dimensional database", "A chart object only", "A Python package manager", "A one-dimensional labeled array"),
  q("Which function creates a DataFrame from data?", "pd.DataFrame()", "pd.SeriesOnly()", "pd.Table()", "pd.ArrayFrame()", "pd.DataFrame()"),
  q("Which method removes rows containing missing values by default?", "fillna()", "dropna()", "isna()", "replace()", "dropna()"),
  q("Which method can replace missing values with a specified value?", "dropna()", "fillna()", "duplicated()", "sort_values()", "fillna()"),
  q("Which method sorts a DataFrame by column values?", "sort_values()", "sort_index_only()", "order_rows()", "arrange()", "sort_values()"),
  q("Which attribute provides the column labels of a DataFrame?", "index", "columns", "shape", "values", "columns"),
  q("What does df.loc[] primarily select by?", "Label-based index or column labels", "Integer position only", "Random row selection", "File path", "Label-based index or column labels"),
  q("What does df.iloc[] primarily select by?", "Integer position", "Column data type", "Label only", "Missing-value status", "Integer position"),
  q("Which method identifies duplicated rows?", "duplicated()", "unique()", "dropna()", "describe()", "duplicated()")
]);

addTopic("Data Analyst", "Real-world datasets", [
  q("What should be checked first when receiving an unfamiliar dataset?", "Its structure, columns, data types, and data quality", "Only its file name", "Only its row count", "Only its last record", "Its structure, columns, data types, and data quality"),
  q("What is a data dictionary?", "Documentation describing dataset fields, meanings, and formats", "A list of programming keywords", "A chart of numerical values", "A copy of the dataset sorted alphabetically", "Documentation describing dataset fields, meanings, and formats"),
  q("Why is understanding the source of a dataset important?", "It helps assess context, reliability, and potential bias", "It guarantees every value is correct", "It removes the need for data validation", "It automatically selects a chart type", "It helps assess context, reliability, and potential bias"),
  q("What is data leakage in an analytical or predictive workflow?", "Using information that would not legitimately be available at prediction time", "Combining two CSV files", "Removing duplicate records", "Creating a dashboard filter", "Using information that would not legitimately be available at prediction time"),
  q("Why should training and test data be separated in predictive analysis?", "To evaluate performance on data not used for model training", "To increase the number of columns", "To remove every missing value", "To make all data normally distributed", "To evaluate performance on data not used for model training"),
  q("What is sampling bias?", "When the selected sample does not adequately represent the target population", "When all records have unique IDs", "When data is stored in multiple files", "When a chart has too many labels", "When the selected sample does not adequately represent the target population"),
  q("What is data provenance?", "Information about where data originated and how it was transformed", "A method of sorting rows", "A chart legend", "A programming language", "Information about where data originated and how it was transformed"),
  q("Why should data transformations be documented?", "To make the analysis reproducible and understandable", "To prevent other analysts from checking the work", "To remove the original data automatically", "To guarantee every result is positive", "To make the analysis reproducible and understandable"),
  q("What is a reproducible analysis?", "An analysis that can be repeated using documented data and steps", "An analysis that uses only one chart", "An analysis that never changes its input", "An analysis without any code", "An analysis that can be repeated using documented data and steps"),
  q("How should an analyst communicate an important finding?", "Explain the result, supporting evidence, context, and limitations", "Present a number without explaining it", "Hide assumptions and uncertainty", "Show every raw row without interpretation", "Explain the result, supporting evidence, context, and limitations")
]);

// ==========================================
// DATA ANALYST - FOUNDATION
// ==========================================

addTopic("Data Analyst", "Excel basics", [
  q("Which Excel function adds a range of numbers?", "COUNT()", "SUM()", "MAX()", "AVERAGE()", "SUM()"),
  q("Which function calculates the arithmetic mean?", "MEDIAN()", "MODE()", "AVERAGE()", "SUM()", "AVERAGE()"),
  q("Which function counts cells containing numbers?", "COUNTA()", "COUNT()", "COUNTBLANK()", "SUM()", "COUNT()"),
  q("Which Excel symbol begins a formula?", "#", "=", "@", "$", "="),
  q("What is the purpose of an absolute cell reference such as $A$1?", "It changes when copied", "It keeps the referenced row and column fixed", "It deletes the referenced cell", "It converts text to numbers", "It keeps the referenced row and column fixed"),
  q("Which Excel feature arranges data in ascending or descending order?", "Filter", "Sort", "Freeze Panes", "Data Validation", "Sort"),
  q("Which feature displays only rows that meet specified criteria?", "Filter", "Merge Cells", "Wrap Text", "Format Painter", "Filter"),
  q("Which function returns the largest value in a range?", "MIN()", "LARGE()", "MAX()", "TOP()", "MAX()"),
  q("What does the IF function do?", "Counts cells", "Checks a condition and returns different results", "Sorts rows", "Removes duplicates", "Checks a condition and returns different results"),
  q("What is a PivotTable primarily used for?", "Writing programming code", "Summarizing and analyzing tabular data", "Creating database passwords", "Encrypting worksheets", "Summarizing and analyzing tabular data")
]);

addTopic("Data Analyst", "Basic statistics", [
  q("What is the mean of 2, 4, and 6?", "3", "4", "5", "6", "4"),
  q("What is the median of 3, 7, and 9?", "3", "7", "9", "19", "7"),
  q("What is the mode of 2, 3, 3, 4, and 5?", "2", "3", "4", "5", "3"),
  q("What does the range of a dataset measure?", "The difference between maximum and minimum values", "The average value", "The most frequent value", "The number of columns", "The difference between maximum and minimum values"),
  q("What does standard deviation measure?", "The central value", "The spread of values around the mean", "The number of observations", "The largest observation", "The spread of values around the mean"),
  q("What is a population in statistics?", "A subset selected for a survey", "The complete group being studied", "Only missing observations", "A chart of observations", "The complete group being studied"),
  q("What is a sample?", "The entire population", "A subset of a population used for analysis", "A type of average", "A measure of spread", "A subset of a population used for analysis"),
  q("What does correlation measure?", "The strength and direction of association between variables", "The cause of an event", "The total number of records", "The difference between two medians", "The strength and direction of association between variables"),
  q("What is an outlier?", "A value unusually distant from the rest of the observations", "The most common value", "A missing column name", "The average of a dataset", "A value unusually distant from the rest of the observations"),
  q("What is the probability of getting heads on a fair coin toss?", "0", "0.25", "0.5", "1", "0.5")
]);

addTopic("Data Analyst", "Data types", [
  q("Which data type represents whole numbers?", "Integer", "String", "Boolean", "Date", "Integer"),
  q("Which data type represents decimal numbers?", "Boolean", "Float", "String", "Integer", "Float"),
  q("Which data type is suitable for storing a person's name?", "Integer", "Boolean", "String", "Date", "String"),
  q("Which data type represents true or false values?", "Float", "Boolean", "String", "Timestamp", "Boolean"),
  q("Which data type is appropriate for storing a calendar date?", "Date", "Boolean", "Integer only", "Binary", "Date"),
  q("What is categorical data?", "Data representing groups or labels", "Data containing only measurements", "Data that must be encrypted", "Data with no repeated values", "Data representing groups or labels"),
  q("What is numerical data?", "Data expressed as measurable or countable numbers", "Data consisting only of labels", "Data consisting only of images", "Data that cannot be analyzed", "Data expressed as measurable or countable numbers"),
  q("Which is an example of ordinal data?", "Customer satisfaction: low, medium, high", "Customer ID number", "Temperature in Celsius", "Number of products sold", "Customer satisfaction: low, medium, high"),
  q("Which is an example of nominal data?", "Product category", "Customer satisfaction ranking", "Temperature", "Monthly revenue", "Product category"),
  q("Why is it important to identify data types before analysis?", "It helps determine suitable operations and analysis methods", "It automatically removes all errors", "It guarantees accurate predictions", "It eliminates the need for cleaning", "It helps determine suitable operations and analysis methods")
]);

addTopic("Data Analyst", "Data cleaning concepts", [
  q("What is data cleaning?", "Identifying and correcting or handling inaccurate, incomplete, or inconsistent data", "Creating charts from raw data only", "Encrypting a database", "Deleting every repeated value without checking", "Identifying and correcting or handling inaccurate, incomplete, or inconsistent data"),
  q("What is a missing value?", "A field with no recorded value", "A value that appears twice", "A value larger than average", "A value stored as a string", "A field with no recorded value"),
  q("What is a duplicate record?", "A record repeated more than once", "A record with a missing column", "A record with a negative value", "A record in ascending order", "A record repeated more than once"),
  q("What is data standardization?", "Converting values into a consistent format or scale", "Removing all numerical columns", "Sorting records alphabetically", "Creating duplicate rows", "Converting values into a consistent format or scale"),
  q("Which is a sensible first step when encountering missing values?", "Delete the entire dataset", "Inspect their extent and pattern", "Replace every missing value with zero immediately", "Ignore them in all cases", "Inspect their extent and pattern"),
  q("Why should duplicate records be investigated?", "They may distort counts, totals, and analysis", "They always improve data quality", "They make all data categorical", "They automatically reveal causation", "They may distort counts, totals, and analysis"),
  q("What is an inconsistent date format?", "Dates represented using different conventions in the same dataset", "Dates sorted chronologically", "Dates stored in a date column", "Dates with valid timestamps", "Dates represented using different conventions in the same dataset"),
  q("What is an invalid value?", "A value that violates expected rules or constraints", "A value that is above the mean", "A value that appears only once", "A value stored in a numeric column", "A value that violates expected rules or constraints"),
  q("Why should outliers not be removed automatically?", "They may represent genuine and important observations", "They are always caused by spelling errors", "They cannot affect statistical analysis", "They are never useful", "They may represent genuine and important observations"),
  q("What should be done after cleaning a dataset?", "Validate the changes and check data quality again", "Delete the original data without a record", "Assume all errors are gone", "Convert every column to text", "Validate the changes and check data quality again")
]);

// ==========================================
// DATA ANALYST - CORE
// ==========================================

addTopic("Data Analyst", "SQL", [
  q("Which SQL statement retrieves data from a table?", "SELECT", "INSERT", "UPDATE", "DELETE", "SELECT"),
  q("Which clause filters rows before grouping?", "HAVING", "WHERE", "ORDER BY", "LIMIT", "WHERE"),
  q("Which clause filters grouped results using aggregate conditions?", "WHERE", "HAVING", "DISTINCT", "JOIN", "HAVING"),
  q("Which JOIN returns every row from the left table and matching rows from the right table?", "INNER JOIN", "RIGHT JOIN", "LEFT JOIN", "CROSS JOIN", "LEFT JOIN"),
  q("Which function calculates the average of a numeric column?", "SUM()", "COUNT()", "AVG()", "MAX()", "AVG()"),
  q("Which clause sorts query results?", "GROUP BY", "ORDER BY", "WHERE", "HAVING", "ORDER BY"),
  q("Which SQL expression checks for missing values represented by NULL?", "column = NULL", "column IS NULL", "column == NULL", "column EQUALS NULL", "column IS NULL"),
  q("Which keyword removes duplicate rows from query results?", "UNIQUE", "DISTINCT", "REMOVE", "DEDUP", "DISTINCT"),
  q("What does GROUP BY do?", "Combines rows with matching values into groups", "Deletes duplicate tables", "Sorts all columns alphabetically", "Changes the data type of a column", "Combines rows with matching values into groups"),
  q("Which SQL function returns the number of non-NULL values in a column?", "COUNT(column_name)", "SUM(column_name)", "AVG(column_name)", "MAX(column_name)", "COUNT(column_name)")
]);

addTopic("Data Analyst", "Advanced Excel", [
  q("Which Excel function performs a lookup in a range and returns a corresponding value?", "XLOOKUP()", "COUNTBLANK()", "CONCAT()", "ROUND()", "XLOOKUP()"),
  q("Which function counts cells that meet one condition?", "COUNTIF()", "SUM()", "AVERAGE()", "LEFT()", "COUNTIF()"),
  q("Which function adds values that meet a specified condition?", "COUNTIF()", "SUMIF()", "MAX()", "LEN()", "SUMIF()"),
  q("What does conditional formatting do?", "Applies formatting based on cell values or rules", "Deletes cells that fail a condition", "Creates database relationships", "Converts formulas into charts", "Applies formatting based on cell values or rules"),
  q("Which function combines text from multiple cells?", "CONCAT()", "COUNT()", "RANK()", "MATCH()", "CONCAT()"),
  q("What does IFERROR(value, alternative) do?", "Returns an alternative when the expression produces an error", "Returns only blank cells", "Sorts a range", "Counts errors without changing the result", "Returns an alternative when the expression produces an error"),
  q("Which Excel feature restricts what users can enter into a cell?", "Data Validation", "Freeze Panes", "Page Layout", "Format Painter", "Data Validation"),
  q("What is the purpose of a named range?", "Giving a meaningful name to a cell or range reference", "Creating a password for a worksheet", "Removing formulas", "Sorting rows by color", "Giving a meaningful name to a cell or range reference"),
  q("Which function can return the position of a matching item in a range?", "MATCH()", "SUM()", "TODAY()", "PROPER()", "MATCH()"),
  q("Why use Power Query in Excel?", "To connect to, transform, and combine data", "To create operating system processes", "To replace all worksheet formulas", "To write Python classes", "To connect to, transform, and combine data")
]);

addTopic("Data Analyst", "Data visualization", [
  q("Which chart is generally suitable for comparing values across categories?", "Bar chart", "Scatter plot", "Histogram", "Area map", "Bar chart"),
  q("Which chart is commonly used to show trends over time?", "Pie chart", "Line chart", "Treemap", "Donut chart", "Line chart"),
  q("Which chart is useful for showing the distribution of a continuous variable?", "Histogram", "Pie chart", "Stacked bar chart", "Network diagram", "Histogram"),
  q("Which chart is useful for examining the relationship between two numerical variables?", "Scatter plot", "Pie chart", "Donut chart", "Stacked area chart", "Scatter plot"),
  q("Which chart is commonly used to display proportions of a whole for a small number of categories?", "Pie chart", "Line chart", "Scatter plot", "Histogram", "Pie chart"),
  q("What is a dashboard?", "A visual display of key metrics and information", "A database backup file", "A programming language", "A data-cleaning algorithm", "A visual display of key metrics and information"),
  q("Why should chart axes be labeled?", "To make the represented values and units understandable", "To increase the number of data points", "To remove outliers", "To change the underlying dataset", "To make the represented values and units understandable"),
  q("What can a misleading truncated y-axis do?", "Exaggerate apparent differences between values", "Automatically correct missing data", "Guarantee unbiased interpretation", "Convert categorical data to numerical data", "Exaggerate apparent differences between values"),
  q("What is a heatmap commonly used to show?", "Values through color intensity across a matrix", "Only chronological trends", "Only geographic coordinates", "A list of database tables", "Values through color intensity across a matrix"),
  q("What is an important principle when selecting a chart?", "Choose a chart that fits the analytical question and data", "Always use a 3D chart", "Use as many colors as possible", "Choose the most complex chart available", "Choose a chart that fits the analytical question and data")
]);

addTopic("Data Analyst", "Exploratory data analysis", [
  q("What is exploratory data analysis (EDA)?", "Examining data to understand its structure, patterns, and anomalies", "Deploying a machine learning model", "Creating a production database", "Writing application user interfaces", "Examining data to understand its structure, patterns, and anomalies"),
  q("Which measure is less affected by extreme values than the mean?", "Median", "Variance", "Range", "Maximum", "Median"),
  q("What does a correlation matrix summarize?", "Pairwise correlations among numerical variables", "Missing values in every text column", "The number of database tables", "The distribution of file sizes", "Pairwise correlations among numerical variables"),
  q("Why inspect a dataset's shape?", "To understand its number of rows and columns", "To identify the programming language used", "To calculate its encryption key", "To determine its file permissions", "To understand its number of rows and columns"),
  q("What does a box plot help identify?", "Median, quartiles, spread, and potential outliers", "Only the total number of rows", "Only the most frequent category", "The names of all columns", "Median, quartiles, spread, and potential outliers"),
  q("What is a univariate analysis?", "Analysis of one variable", "Analysis of two variables", "Analysis of three databases", "Analysis of model deployment", "Analysis of one variable"),
  q("What is a bivariate analysis?", "Analysis of two variables", "Analysis of one variable only", "Analysis of source code", "Analysis of server logs only", "Analysis of two variables"),
  q("What does a skewed distribution indicate?", "The distribution is asymmetric", "All observations are identical", "The dataset contains no numerical values", "The mean must equal the median", "The distribution is asymmetric"),
  q("Why examine missing-value patterns during EDA?", "Missingness may reveal data collection issues or systematic bias", "Missing values always mean the data is useless", "It automatically fills all missing cells", "It guarantees the dataset is representative", "Missingness may reveal data collection issues or systematic bias"),
  q("What is a key purpose of EDA before building a model?", "To understand data quality, relationships, and potential issues", "To guarantee perfect model accuracy", "To remove the need for validation", "To select a model without considering the problem", "To understand data quality, relationships, and potential issues")
]);

addTopic("Data Analyst", "Business metrics", [
  q("What is a key performance indicator (KPI)?", "A measurable value used to track progress toward an objective", "A programming language", "A database index", "A chart formatting rule", "A measurable value used to track progress toward an objective"),
  q("How is revenue generally calculated for a single product with one price?", "Units sold × selling price per unit", "Units sold ÷ selling price", "Selling price − units sold", "Units sold + selling price", "Units sold × selling price per unit"),
  q("What is conversion rate?", "The percentage of users who complete a desired action", "The total number of website pages", "The cost of storing customer records", "The average time a server runs", "The percentage of users who complete a desired action"),
  q("How is customer retention generally measured?", "The proportion of customers who continue using a product over a period", "The number of new visitors only", "The total number of products in stock", "The number of database queries", "The proportion of customers who continue using a product over a period"),
  q("What does churn rate measure?", "The proportion of customers who stop using a service over a period", "The proportion of new customers", "The total sales revenue", "The average order value", "The proportion of customers who stop using a service over a period"),
  q("What is average order value (AOV)?", "Revenue divided by number of orders", "Orders divided by website visitors", "Profit divided by employees", "Customers divided by revenue", "Revenue divided by number of orders"),
  q("What does customer acquisition cost (CAC) estimate?", "The cost of acquiring a new customer", "The total revenue from all customers", "The number of returning customers", "The cost of a database server", "The cost of acquiring a new customer"),
  q("What is month-over-month growth?", "Change in a metric compared with the previous month", "Change compared only with the same day", "The total value since the company started", "The average across all years", "Change in a metric compared with the previous month"),
  q("Why should a business metric have a clear definition?", "To ensure consistent calculation and interpretation", "To make the metric impossible to compare", "To avoid collecting data", "To guarantee a positive result", "To ensure consistent calculation and interpretation"),
  q("What is segmentation in business analysis?", "Dividing customers or data into meaningful groups", "Deleting all low-value customers", "Combining every customer into one record", "Changing a metric's unit", "Dividing customers or data into meaningful groups")
]);

// ==========================================
// DATA ANALYST - SPECIALIZATION
// ==========================================

addTopic("Data Analyst", "Power BI or Tableau", [
  q("What is Power BI primarily used for?", "Business intelligence, data modeling, and interactive reporting", "Operating system management", "Writing mobile applications", "Version control", "Business intelligence, data modeling, and interactive reporting"),
  q("What is Tableau primarily used for?", "Data visualization and interactive analytics", "Managing Python packages", "Building REST APIs", "Editing source code", "Data visualization and interactive analytics"),
  q("What is a dashboard in Power BI or Tableau?", "A consolidated visual view of important information", "A database backup", "A command-line script", "A programming language", "A consolidated visual view of important information"),
  q("What is a data model?", "A representation of tables and their relationships", "A chart color palette", "A report export format", "A list of user passwords", "A representation of tables and their relationships"),
  q("What does a relationship between tables help establish?", "How records in different tables are connected", "How a chart is animated", "How a file is compressed", "How a report is printed", "How records in different tables are connected"),
  q("What is a slicer commonly used for in Power BI?", "Filtering report data interactively", "Writing SQL procedures", "Changing source file permissions", "Creating Python packages", "Filtering report data interactively"),
  q("What is DAX used for in Power BI?", "Creating calculations and measures in data models", "Designing HTML pages", "Managing Git branches", "Building Docker images", "Creating calculations and measures in data models"),
  q("What is a calculated measure commonly used for?", "Computing an aggregated value based on filter context", "Storing a static image", "Changing a database password", "Replacing the source dataset", "Computing an aggregated value based on filter context"),
  q("Why should dashboards avoid unnecessary visual elements?", "To keep attention on the most important information", "To make reports harder to interpret", "To increase data duplication", "To hide the metric definitions", "To keep attention on the most important information"),
  q("What should be considered when publishing a BI report?", "Data accuracy, access permissions, refresh behavior, and intended audience", "Only the background color", "Only the number of charts", "Only the report file name", "Data accuracy, access permissions, refresh behavior, and intended audience")
]);

addTopic("Data Analyst", "Python for data analysis", [
  q("Which Python library is widely used for data analysis?", "Pandas", "Flask", "Selenium", "Django", "Pandas"),
  q("Which library provides numerical arrays used in data analysis?", "NumPy", "Requests", "Beautiful Soup", "Pytest", "NumPy"),
  q("Which library is commonly used for plotting charts in Python?", "Matplotlib", "SQLAlchemy", "FastAPI", "Pydantic", "Matplotlib"),
  q("Which Pandas function reads a CSV file?", "pd.read_csv()", "pd.open_csv()", "pd.load_table()", "pd.import_csv()", "pd.read_csv()"),
  q("Which Pandas attribute returns the dimensions of a DataFrame?", "df.size", "df.shape", "df.columns_count", "df.length", "df.shape"),
  q("Which Pandas method displays the first few rows?", "df.tail()", "df.head()", "df.describe()", "df.info()", "df.head()"),
  q("Which Pandas method provides summary statistics for numerical columns by default?", "df.info()", "df.describe()", "df.shape", "df.sample()", "df.describe()"),
  q("Which Pandas method identifies missing values?", "df.isna()", "df.sort()", "df.rename()", "df.merge()", "df.isna()"),
  q("Which Pandas method combines DataFrames using matching column values?", "pd.merge()", "pd.read_csv()", "pd.describe()", "pd.plot()", "pd.merge()"),
  q("Which Pandas operation groups rows for aggregation?", "groupby()", "head()", "astype()", "dropna()", "groupby()")
]);

addTopic("Data Analyst", "Pandas", [
  q("What is a Pandas DataFrame?", "A two-dimensional labeled tabular data structure", "A one-dimensional Python string", "A database server", "A visualization library", "A two-dimensional labeled tabular data structure"),
  q("What is a Pandas Series?", "A one-dimensional labeled array", "A two-dimensional database", "A chart object only", "A Python package manager", "A one-dimensional labeled array"),
  q("Which function creates a DataFrame from data?", "pd.DataFrame()", "pd.SeriesOnly()", "pd.Table()", "pd.ArrayFrame()", "pd.DataFrame()"),
  q("Which method removes rows containing missing values by default?", "fillna()", "dropna()", "isna()", "replace()", "dropna()"),
  q("Which method can replace missing values with a specified value?", "dropna()", "fillna()", "duplicated()", "sort_values()", "fillna()"),
  q("Which method sorts a DataFrame by column values?", "sort_values()", "sort_index_only()", "order_rows()", "arrange()", "sort_values()"),
  q("Which attribute provides the column labels of a DataFrame?", "index", "columns", "shape", "values", "columns"),
  q("What does df.loc[] primarily select by?", "Label-based index or column labels", "Integer position only", "Random row selection", "File path", "Label-based index or column labels"),
  q("What does df.iloc[] primarily select by?", "Integer position", "Column data type", "Label only", "Missing-value status", "Integer position"),
  q("Which method identifies duplicated rows?", "duplicated()", "unique()", "dropna()", "describe()", "duplicated()")
]);

addTopic("Data Analyst", "Real-world datasets", [
  q("What should be checked first when receiving an unfamiliar dataset?", "Its structure, columns, data types, and data quality", "Only its file name", "Only its row count", "Only its last record", "Its structure, columns, data types, and data quality"),
  q("What is a data dictionary?", "Documentation describing dataset fields, meanings, and formats", "A list of programming keywords", "A chart of numerical values", "A copy of the dataset sorted alphabetically", "Documentation describing dataset fields, meanings, and formats"),
  q("Why is understanding the source of a dataset important?", "It helps assess context, reliability, and potential bias", "It guarantees every value is correct", "It removes the need for data validation", "It automatically selects a chart type", "It helps assess context, reliability, and potential bias"),
  q("What is data leakage in an analytical or predictive workflow?", "Using information that would not legitimately be available at prediction time", "Combining two CSV files", "Removing duplicate records", "Creating a dashboard filter", "Using information that would not legitimately be available at prediction time"),
  q("Why should training and test data be separated in predictive analysis?", "To evaluate performance on data not used for model training", "To increase the number of columns", "To remove every missing value", "To make all data normally distributed", "To evaluate performance on data not used for model training"),
  q("What is sampling bias?", "When the selected sample does not adequately represent the target population", "When all records have unique IDs", "When data is stored in multiple files", "When a chart has too many labels", "When the selected sample does not adequately represent the target population"),
  q("What is data provenance?", "Information about where data originated and how it was transformed", "A method of sorting rows", "A chart legend", "A programming language", "Information about where data originated and how it was transformed"),
  q("Why should data transformations be documented?", "To make the analysis reproducible and understandable", "To prevent other analysts from checking the work", "To remove the original data automatically", "To guarantee every result is positive", "To make the analysis reproducible and understandable"),
  q("What is a reproducible analysis?", "An analysis that can be repeated using documented data and steps", "An analysis that uses only one chart", "An analysis that never changes its input", "An analysis without any code", "An analysis that can be repeated using documented data and steps"),
  q("How should an analyst communicate an important finding?", "Explain the result, supporting evidence, context, and limitations", "Present a number without explaining it", "Hide assumptions and uncertainty", "Show every raw row without interpretation", "Explain the result, supporting evidence, context, and limitations")
]);

// ==========================================
// AI/ML ENGINEER - FOUNDATION
// ==========================================

addTopic("AI/ML Engineer", "Python", [
  q("Which keyword defines a function in Python?", "func", "def", "function", "method", "def"),
  q("Which data structure stores key-value pairs?", "List", "Tuple", "Dictionary", "Set", "Dictionary"),
  q("What does len([1, 2, 3]) return?", "2", "3", "4", "1", "3"),
  q("Which operator performs floor division?", "/", "//", "%", "**", "//"),
  q("Which keyword handles exceptions?", "catch", "except", "error", "handle", "except"),
  q("What does range(1, 5) generate?", "1, 2, 3, 4", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "2, 3, 4, 5", "1, 2, 3, 4"),
  q("What is a Python list comprehension?", "A concise way to create a list from an iterable", "A way to define a class", "A database query", "A package installation command", "A concise way to create a list from an iterable"),
  q("Which keyword imports a module?", "include", "using", "import", "require", "import"),
  q("What does enumerate() provide during iteration?", "Only values", "Index-value pairs", "Only indexes", "Sorted values", "Index-value pairs"),
  q("Why use a virtual environment in a Python ML project?", "To isolate project dependencies", "To increase model accuracy automatically", "To replace Python", "To store training labels", "To isolate project dependencies")
]);

addTopic("AI/ML Engineer", "Programming fundamentals", [
  q("What is an algorithm?", "A finite sequence of steps to solve a problem", "A programming language", "A database table", "A hardware component", "A finite sequence of steps to solve a problem"),
  q("What is the purpose of a variable?", "To store a value for use in a program", "To execute a loop automatically", "To create a database connection", "To compile source code", "To store a value for use in a program"),
  q("Which control structure selects a path based on a condition?", "Loop", "Conditional statement", "Function declaration", "Import statement", "Conditional statement"),
  q("What is a loop used for?", "Repeating a block of instructions", "Defining a database schema", "Declaring a constant only", "Importing a library", "Repeating a block of instructions"),
  q("What is a function?", "A reusable block of code that performs a task", "A type of database", "A hardware device", "A file extension", "A reusable block of code that performs a task"),
  q("What is an array commonly used for?", "Storing an ordered collection of elements", "Storing only function definitions", "Representing a network protocol", "Encrypting a file", "Storing an ordered collection of elements"),
  q("What is debugging?", "Finding and fixing defects in a program", "Writing documentation only", "Installing an operating system", "Training a machine learning model", "Finding and fixing defects in a program"),
  q("What is time complexity?", "How an algorithm's running time grows with input size", "The exact execution time on every computer", "The amount of disk space used by a file", "The number of comments in code", "How an algorithm's running time grows with input size"),
  q("What is recursion?", "A function calling itself", "A loop that never ends", "A variable referring to a file", "A class importing another class", "A function calling itself"),
  q("What is modular programming?", "Organizing software into separate, reusable components", "Writing an entire application in one function", "Removing all functions", "Avoiding code reuse", "Organizing software into separate, reusable components")
]);

addTopic("AI/ML Engineer", "Basic mathematics", [
  q("What is the derivative of x²?", "x", "2x", "x²", "2", "2x"),
  q("What is the dot product of [1, 2] and [3, 4]?", "7", "10", "11", "14", "11"),
  q("What is the square root of 169?", "11", "12", "13", "14", "13"),
  q("What is the value of 2⁴?", "8", "12", "16", "24", "16"),
  q("What is the determinant of [[1, 2], [3, 4]]?", "-2", "2", "10", "14", "-2"),
  q("What does a matrix represent in machine learning?", "A structured arrangement of numerical values", "A Python function", "A database password", "A text document only", "A structured arrangement of numerical values"),
  q("What is the slope of a horizontal line?", "0", "1", "-1", "Undefined", "0"),
  q("What is the logarithm base 2 of 8?", "2", "3", "4", "8", "3"),
  q("What is a gradient in multivariable calculus?", "A vector of partial derivatives", "The largest value in a dataset", "The average of all input features", "A matrix containing only zeros", "A vector of partial derivatives"),
  q("What is the purpose of an optimization algorithm in ML?", "To adjust model parameters to minimize or maximize an objective", "To remove every input feature", "To convert all data into text", "To create database indexes", "To adjust model parameters to minimize or maximize an objective")
]);

addTopic("AI/ML Engineer", "Statistics", [
  q("What does the mean represent?", "The arithmetic average", "The middle value", "The most frequent value", "The maximum value", "The arithmetic average"),
  q("Which measure is generally more robust to extreme observations?", "Mean", "Median", "Range", "Variance", "Median"),
  q("What does standard deviation measure?", "The spread of values around the mean", "The number of observations", "The most frequent value", "The maximum value", "The spread of values around the mean"),
  q("What does correlation measure?", "The strength and direction of association between variables", "The cause of an event", "The number of missing values", "The total number of features", "The strength and direction of association between variables"),
  q("Does correlation prove causation?", "Yes, always", "No, correlation alone does not prove causation", "Only with a large sample", "Only for numerical data", "No, correlation alone does not prove causation"),
  q("What is a population in statistics?", "The complete group being studied", "A subset selected from a group", "A single observation", "A chart of the data", "The complete group being studied"),
  q("What is sampling?", "Selecting a subset of a population for analysis", "Removing every repeated value", "Sorting a dataset", "Calculating a derivative", "Selecting a subset of a population for analysis"),
  q("What is a p-value?", "The probability of observing data at least as extreme under the null hypothesis", "The probability that the null hypothesis is true", "The average of a dataset", "The number of model features", "The probability of observing data at least as extreme under the null hypothesis"),
  q("What is a Type I error?", "Rejecting a true null hypothesis", "Failing to reject a false null hypothesis", "Accepting every alternative hypothesis", "Using the wrong chart", "Rejecting a true null hypothesis"),
  q("Why is a representative training dataset important?", "It helps a model learn patterns relevant to the intended population", "It guarantees perfect accuracy", "It eliminates the need for evaluation", "It ensures all features have the same scale", "It helps a model learn patterns relevant to the intended population")
]);

addTopic("AI/ML Engineer", "Data structures", [
  q("Which data structure follows Last In, First Out (LIFO)?", "Queue", "Stack", "Linked list", "Graph", "Stack"),
  q("Which data structure follows First In, First Out (FIFO)?", "Stack", "Queue", "Tree", "Heap", "Queue"),
  q("Which data structure stores key-value pairs?", "Array", "Dictionary or hash map", "Stack", "Queue", "Dictionary or hash map"),
  q("Which data structure represents hierarchical relationships?", "Tree", "Queue", "Stack", "Array only", "Tree"),
  q("Which data structure represents nodes connected by edges?", "Graph", "Stack", "Queue", "String", "Graph"),
  q("What is the average-case lookup time in a well-implemented hash table?", "O(1)", "O(n)", "O(log n)", "O(n²)", "O(1)"),
  q("What is the time complexity of accessing an array element by index?", "O(1)", "O(n)", "O(log n)", "O(n²)", "O(1)"),
  q("Which data structure is commonly used in breadth-first search?", "Stack", "Queue", "Hash set only", "Heap only", "Queue"),
  q("Which data structure is commonly used in depth-first search?", "Stack", "Queue", "Sorted array only", "Database table", "Stack"),
  q("What is a linked list node commonly composed of?", "Data and a reference to another node", "Only a numerical index", "A database query and result", "A function and a loop", "Data and a reference to another node")
]);

// ==========================================
// AI/ML ENGINEER - CORE
// ==========================================

addTopic("AI/ML Engineer", "NumPy", [
  q("What is NumPy primarily used for?", "Numerical computing and multidimensional arrays", "Web development", "Database administration", "Browser automation", "Numerical computing and multidimensional arrays"),
  q("Which function creates a NumPy array?", "np.list()", "np.array()", "np.data()", "np.table()", "np.array()"),
  q("Which attribute returns an array's dimensions?", "shape", "dtype", "size", "item", "shape"),
  q("Which attribute returns the number of dimensions?", "ndim", "shape", "size", "length", "ndim"),
  q("Which function creates an array filled with ones?", "np.zeros()", "np.ones()", "np.empty()", "np.arange()", "np.ones()"),
  q("What does broadcasting allow?", "Operations between compatible arrays of different shapes", "Only operations on identical shapes", "Automatic sorting of arrays", "Conversion of arrays into dictionaries", "Operations between compatible arrays of different shapes"),
  q("Which function calculates the mean of an array?", "np.sum()", "np.mean()", "np.max()", "np.sort()", "np.mean()"),
  q("What does np.arange(1, 5) produce?", "1, 2, 3, 4", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "2, 3, 4, 5", "1, 2, 3, 4"),
  q("Which function combines arrays along an axis?", "np.concatenate()", "np.unique()", "np.delete()", "np.mean()", "np.concatenate()"),
  q("What does the dtype attribute indicate?", "The data type of array elements", "The array's number of rows", "The array's memory address", "The array's largest value", "The data type of array elements")
]);

addTopic("AI/ML Engineer", "Pandas", [
  q("Which Pandas structure represents tabular data?", "Series", "DataFrame", "Index", "Tuple", "DataFrame"),
  q("Which function reads a CSV file?", "pd.read_csv()", "pd.open_csv()", "pd.load_csv()", "pd.import_csv()", "pd.read_csv()"),
  q("Which method displays the first few rows?", "tail()", "head()", "info()", "describe()", "head()"),
  q("Which attribute gives a DataFrame's row and column count?", "shape", "columns", "index", "values", "shape"),
  q("Which method identifies missing values?", "isna()", "sort_values()", "merge()", "rename()", "isna()"),
  q("Which method fills missing values?", "dropna()", "fillna()", "duplicated()", "reset_index()", "fillna()"),
  q("Which method groups rows for aggregation?", "groupby()", "head()", "astype()", "sample()", "groupby()"),
  q("Which method combines DataFrames using matching keys?", "merge()", "describe()", "dropna()", "unique()", "merge()"),
  q("Which accessor selects rows and columns using integer positions?", "loc", "iloc", "at", "columns", "iloc"),
  q("Which method returns descriptive statistics?", "describe()", "shape()", "read_csv()", "rename()", "describe()")
]);

addTopic("AI/ML Engineer", "Data visualization", [
  q("Which chart is commonly used to display trends over time?", "Pie chart", "Line chart", "Donut chart", "Treemap", "Line chart"),
  q("Which chart compares values across categories?", "Bar chart", "Histogram", "Scatter plot", "Box plot", "Bar chart"),
  q("Which chart displays the relationship between two numerical variables?", "Scatter plot", "Pie chart", "Donut chart", "Stacked bar chart", "Scatter plot"),
  q("Which chart shows the distribution of a numerical variable using bins?", "Histogram", "Line chart", "Pie chart", "Network graph", "Histogram"),
  q("Which Python library is commonly used for plotting charts?", "Matplotlib", "Requests", "Flask", "SQLAlchemy", "Matplotlib"),
  q("What does a box plot summarize?", "Median, quartiles, spread, and potential outliers", "Only the total sum", "Only category names", "The number of database tables", "Median, quartiles, spread, and potential outliers"),
  q("What is a heatmap commonly used to visualize?", "Values using color intensity in a matrix", "Only chronological trends", "Only text documents", "The source code of a model", "Values using color intensity in a matrix"),
  q("Why should a visualization include axis labels?", "To make the meaning and units of values clear", "To increase model accuracy", "To remove missing values", "To change the data source", "To make the meaning and units of values clear"),
  q("What can a misleading axis scale do?", "Exaggerate or minimize apparent differences", "Guarantee unbiased interpretation", "Remove data leakage", "Correct missing values", "Exaggerate or minimize apparent differences"),
  q("What should guide the choice of a visualization?", "The analytical question and characteristics of the data", "The most complicated chart available", "The number of colors in the dataset", "The size of the computer screen only", "The analytical question and characteristics of the data")
]);

addTopic("AI/ML Engineer", "Machine learning", [
  q("What is supervised learning?", "Learning from labeled examples", "Learning without any input data", "Learning only through fixed rules", "Learning from database schemas", "Learning from labeled examples"),
  q("Which is a classification problem?", "Predicting whether a transaction is fraudulent", "Predicting house prices", "Estimating rainfall amount", "Forecasting monthly revenue", "Predicting whether a transaction is fraudulent"),
  q("Which is a regression problem?", "Classifying emails as spam or not spam", "Predicting a house price", "Grouping customers without labels", "Recognizing handwritten digits as classes", "Predicting a house price"),
  q("What is clustering?", "Grouping similar data points without predefined labels", "Predicting a continuous target using labels", "Sorting database rows", "Converting text into a programming language", "Grouping similar data points without predefined labels"),
  q("What is overfitting?", "A model fits training data too closely and generalizes poorly", "A model is too simple to learn patterns", "A model has no input features", "A model performs identically on every dataset", "A model fits training data too closely and generalizes poorly"),
  q("What is underfitting?", "A model is too simple to capture important patterns", "A model memorizes the training dataset", "A model has too many duplicate records", "A model is trained only on test data", "A model is too simple to capture important patterns"),
  q("Why is a validation set used?", "To assess and tune a model during development", "To replace all training data", "To guarantee a perfect model", "To store the final application", "To assess and tune a model during development"),
  q("What is a feature?", "An input variable used by a model", "The predicted output only", "The final evaluation score", "A model deployment server", "An input variable used by a model"),
  q("What is a model parameter?", "A value learned from data during training", "A value chosen only by the user interface", "A database column name", "A file extension", "A value learned from data during training"),
  q("What is a hyperparameter?", "A configuration value set before or during model selection rather than learned as an ordinary model parameter", "A value that is always predicted by the model", "A target label", "A missing data marker", "A configuration value set before or during model selection rather than learned as an ordinary model parameter")
]);

addTopic("AI/ML Engineer", "Model evaluation", [
  q("What does accuracy measure?", "The proportion of correct predictions", "The proportion of predicted positives that are correct", "The proportion of actual positives detected", "The average squared error", "The proportion of correct predictions"),
  q("What does precision measure?", "The proportion of predicted positives that are correct", "The proportion of actual positives detected", "The proportion of all correct predictions", "The number of false negatives only", "The proportion of predicted positives that are correct"),
  q("What does recall measure?", "The proportion of actual positives correctly identified", "The proportion of predicted positives that are correct", "The total number of samples", "The proportion of true negatives only", "The proportion of actual positives correctly identified"),
  q("What is the F1-score?", "The harmonic mean of precision and recall", "The arithmetic mean of accuracy and loss", "The difference between recall and precision", "The square of accuracy", "The harmonic mean of precision and recall"),
  q("What does a confusion matrix show?", "Counts of actual and predicted classes", "The relationship between input features only", "The number of model parameters", "The training time of each epoch", "Counts of actual and predicted classes"),
  q("What does mean absolute error measure?", "The average absolute difference between actual and predicted values", "The average squared error", "The proportion of correct classes", "The number of false positives", "The average absolute difference between actual and predicted values"),
  q("What does mean squared error penalize more heavily?", "Larger prediction errors due to squaring", "Only negative predictions", "Only missing values", "Incorrect column names", "Larger prediction errors due to squaring"),
  q("Why can accuracy be misleading on imbalanced data?", "A model may predict the majority class often and still achieve high accuracy", "Accuracy always ignores correct predictions", "Accuracy is calculated only for regression", "Accuracy automatically excludes minority classes", "A model may predict the majority class often and still achieve high accuracy"),
  q("What does an ROC curve plot?", "True positive rate against false positive rate across thresholds", "Accuracy against training time", "Precision against recall only", "Mean against median", "True positive rate against false positive rate across thresholds"),
  q("Why should a final test set remain separate from model tuning?", "To provide a less biased estimate of generalization performance", "To increase the training accuracy", "To remove the need for cross-validation", "To make the dataset balanced automatically", "To provide a less biased estimate of generalization performance")
]);

// ==========================================
// AI/ML ENGINEER - SPECIALIZATION
// ==========================================

addTopic("AI/ML Engineer", "Scikit-learn", [
  q("What is Scikit-learn primarily used for?", "Machine learning in Python", "Web styling", "Database administration", "Mobile UI development", "Machine learning in Python"),
  q("Which function splits data into training and testing sets?", "train_test_split()", "model_split()", "data_divide()", "test_train()", "train_test_split()"),
  q("Which method trains a Scikit-learn estimator?", "predict()", "fit()", "transform_only()", "score_only()", "fit()"),
  q("Which method generates predictions?", "fit()", "predict()", "train()", "describe()", "predict()"),
  q("Which class standardizes features using training-set mean and standard deviation?", "StandardScaler", "MinMaxScaler", "LabelEncoder", "KMeans", "StandardScaler"),
  q("Which class scales features to a specified range?", "StandardScaler", "MinMaxScaler", "LinearRegression", "PCA", "MinMaxScaler"),
  q("What is Pipeline used for?", "Combining preprocessing and modeling steps into a sequential workflow", "Creating database tables", "Generating random datasets only", "Deploying a website", "Combining preprocessing and modeling steps into a sequential workflow"),
  q("What does GridSearchCV do?", "Searches hyperparameter combinations using cross-validation", "Removes duplicate rows", "Creates a confusion matrix only", "Converts images to text", "Searches hyperparameter combinations using cross-validation"),
  q("Which estimator is commonly used for classification?", "LogisticRegression", "LinearRegression", "StandardScaler", "PCA", "LogisticRegression"),
  q("Which estimator is commonly used for clustering?", "KMeans", "LinearRegression", "LogisticRegression", "StandardScaler", "KMeans")
]);

addTopic("AI/ML Engineer", "Deep Learning", [
  q("What is deep learning?", "A subset of machine learning based on multi-layer neural networks", "A type of database normalization", "A method of sorting arrays", "A web development framework", "A subset of machine learning based on multi-layer neural networks"),
  q("What is an artificial neuron inspired by?", "A simplified computational model of a biological neuron", "A database record", "A network router", "A programming loop", "A simplified computational model of a biological neuron"),
  q("What is an activation function used for?", "Introducing non-linearity into a neural network", "Sorting training samples", "Removing all model parameters", "Converting a model into a database", "Introducing non-linearity into a neural network"),
  q("Which activation function is commonly used in hidden layers?", "ReLU", "Softmax only", "Identity only", "Argmax", "ReLU"),
  q("What is backpropagation?", "Computing gradients of the loss with respect to network parameters", "Forwarding data to a database", "Removing neurons from every layer", "Converting labels into images", "Computing gradients of the loss with respect to network parameters"),
  q("What is an epoch?", "One complete pass through the training dataset", "One individual model parameter", "One prediction only", "A single database transaction", "One complete pass through the training dataset"),
  q("What is a batch in model training?", "A subset of training examples processed together", "The complete set of model parameters", "A group of unrelated models", "A database backup", "A subset of training examples processed together"),
  q("What is the role of a loss function?", "Measuring how far predictions are from desired outputs", "Choosing the programming language", "Sorting the dataset", "Creating the training labels", "Measuring how far predictions are from desired outputs"),
  q("What can dropout help reduce?", "Overfitting by randomly disabling units during training", "The number of training examples", "The size of the input dataset", "The need for an optimizer", "Overfitting by randomly disabling units during training"),
  q("Which architecture is especially associated with image processing?", "Convolutional Neural Network", "Recurrent Neural Network only", "Decision tree", "Linear regression", "Convolutional Neural Network")
]);

addTopic("AI/ML Engineer", "Choose NLP, Computer Vision or Generative AI", [
  q("What does NLP stand for?", "Natural Language Processing", "Neural Learning Program", "Network Language Protocol", "Numerical Logic Processing", "Natural Language Processing"),
  q("Which task belongs to NLP?", "Sentiment analysis of customer reviews", "Detecting objects in photographs", "Estimating depth from a camera", "Classifying satellite images only", "Sentiment analysis of customer reviews"),
  q("What is tokenization in NLP?", "Splitting text into smaller units such as words or subwords", "Converting images into pixels", "Removing database indexes", "Deploying a model to a server", "Splitting text into smaller units such as words or subwords"),
  q("What is computer vision concerned with?", "Extracting information from images and videos", "Analyzing only database schemas", "Writing operating system commands", "Managing cloud billing", "Extracting information from images and videos"),
  q("Which task is a computer vision application?", "Object detection in an image", "Text summarization", "Sentiment classification", "Machine translation", "Object detection in an image"),
  q("What does image classification do?", "Assigns an image to one or more predefined categories", "Locates every object with bounding boxes only", "Converts text into speech", "Summarizes a paragraph", "Assigns an image to one or more predefined categories"),
  q("What is generative AI designed to do?", "Generate new content such as text, images, or audio", "Only sort numerical datasets", "Only detect missing database values", "Replace every programming language", "Generate new content such as text, images, or audio"),
  q("What is a large language model (LLM)?", "A language model trained on large amounts of text data", "A database management system", "A computer graphics card", "A web browser", "A language model trained on large amounts of text data"),
  q("What is a prompt in generative AI?", "An input instruction or context provided to a model", "A model's physical memory", "A database table", "A programming language compiler", "An input instruction or context provided to a model"),
  q("What should guide the choice between NLP, computer vision, and generative AI?", "The problem to solve, available data, and required application", "The trendiest field name", "The number of libraries installed", "The shortest learning path title", "The problem to solve, available data, and required application")
]);

addTopic("AI/ML Engineer", "Model deployment", [
  q("What does model deployment mean?", "Making a trained model available for use in an application or service", "Training a model for the first time", "Deleting the training dataset", "Creating a chart of model loss", "Making a trained model available for use in an application or service"),
  q("What is an inference request?", "A request to obtain a prediction from a trained model", "A request to retrain every model parameter", "A request to delete model files", "A request to create a new dataset", "A request to obtain a prediction from a trained model"),
  q("Why might a model be exposed through a REST API?", "To let other applications send inputs and receive predictions", "To replace the model's training data", "To create a chart automatically", "To remove the need for model validation", "To let other applications send inputs and receive predictions"),
  q("What is model serialization?", "Saving a model's learned state so it can be loaded later", "Sorting model features alphabetically", "Removing model parameters", "Converting a model into a spreadsheet", "Saving a model's learned state so it can be loaded later"),
  q("Why should input validation be performed before inference?", "To reject malformed or unsupported input data", "To guarantee every prediction is correct", "To increase the number of model parameters", "To remove the need for monitoring", "To reject malformed or unsupported input data"),
  q("What is model monitoring?", "Tracking model behavior and performance after deployment", "Training the model only once", "Deleting application logs", "Changing the model name", "Tracking model behavior and performance after deployment"),
  q("What is data drift?", "A change in the distribution of input data over time", "A decrease in the number of model files", "A change in the programming language", "A type of database backup", "A change in the distribution of input data over time"),
  q("What is concept drift?", "A change in the relationship between input features and the target", "A change in the model's file extension", "A change in server hardware only", "A change in the number of database tables", "A change in the relationship between input features and the target"),
  q("Why should model versions be tracked?", "To reproduce, compare, and roll back deployments when necessary", "To prevent all model updates", "To remove the need for testing", "To guarantee identical predictions forever", "To reproduce, compare, and roll back deployments when necessary"),
  q("What is an important deployment consideration for an ML model?", "Latency, scalability, reliability, security, and prediction quality", "Only the model's file name", "Only the number of training epochs", "Only the color of the dashboard", "Latency, scalability, reliability, security, and prediction quality")
]);

// ==========================================
// CLOUD/DEVOPS ENGINEER - FOUNDATION
// ==========================================

addTopic("Cloud/DevOps Engineer", "Linux basics", [
  q("Which command displays the current working directory?", "ls", "pwd", "cd", "mkdir", "pwd"),
  q("Which command lists files and directories?", "ls", "pwd", "rm", "touch", "ls"),
  q("Which command changes file permissions?", "chmod", "chown", "grep", "cat", "chmod"),
  q("Which command displays the contents of a text file?", "mkdir", "cat", "cd", "mv", "cat"),
  q("Which command searches for text patterns in files?", "grep", "pwd", "touch", "whoami", "grep"),
  q("Which command removes a file?", "cp", "mv", "rm", "mkdir", "rm"),
  q("Which command creates a directory?", "touch", "mkdir", "rmdir", "pwd", "mkdir"),
  q("What does the root user represent in Linux?", "A user with administrative privileges", "A normal guest user", "A network service", "A temporary file", "A user with administrative privileges"),
  q("Which command displays running processes?", "ps", "cd", "echo", "touch", "ps"),
  q("What does sudo commonly allow a user to do?", "Execute a command with elevated privileges", "Delete the Linux kernel", "Change the system language", "Create a new programming language", "Execute a command with elevated privileges")
]);

addTopic("Cloud/DevOps Engineer", "Command line", [
  q("What is a command-line interface?", "A text-based way to interact with a computer", "A graphical image editor", "A database table", "A hardware component", "A text-based way to interact with a computer"),
  q("Which command displays the current directory in Linux?", "pwd", "ls", "cd", "mkdir", "pwd"),
  q("Which command creates an empty file in Linux?", "touch", "grep", "chmod", "ps", "touch"),
  q("Which symbol commonly redirects command output to a file, replacing its contents?", ">", "|", "<", "&", ">"),
  q("Which symbol appends command output to a file?", ">", ">>", "<", "|", ">>"),
  q("What does a pipe symbol (|) do in a shell?", "Passes one command's output as another command's input", "Deletes the previous command", "Runs a command as administrator", "Changes the current directory", "Passes one command's output as another command's input"),
  q("Which command displays previously executed shell commands?", "history", "clear", "whoami", "date", "history"),
  q("What is an environment variable?", "A named value available to processes in an environment", "A physical network cable", "A database index", "A type of CPU instruction", "A named value available to processes in an environment"),
  q("What does the PATH environment variable usually contain?", "Directories searched for executable commands", "The current user's password", "All installed application data", "The system's network traffic", "Directories searched for executable commands"),
  q("What is a shell script?", "A file containing commands executed by a shell", "A database backup", "A compiled operating system", "A network protocol", "A file containing commands executed by a shell")
]);

addTopic("Cloud/DevOps Engineer", "Networking fundamentals", [
  q("What does an IP address identify?", "A network interface on an IP network", "A file stored on a computer", "A programming language", "A database table", "A network interface on an IP network"),
  q("Which protocol translates domain names into IP addresses?", "HTTP", "DNS", "FTP", "SSH", "DNS"),
  q("What is the main purpose of a router?", "Forwarding packets between networks", "Storing web pages", "Compiling source code", "Encrypting every file", "Forwarding packets between networks"),
  q("Which protocol is connection-oriented and provides reliable ordered delivery?", "UDP", "TCP", "ICMP", "ARP", "TCP"),
  q("Which protocol is commonly used for secure remote terminal access?", "FTP", "SSH", "HTTP", "SMTP", "SSH"),
  q("What is the default port for HTTPS?", "21", "22", "80", "443", "443"),
  q("What is the purpose of a subnet mask?", "To identify the network and host portions of an IP address", "To encrypt network packets", "To assign domain names", "To replace a router", "To identify the network and host portions of an IP address"),
  q("What is a firewall used for?", "Filtering network traffic based on security rules", "Increasing CPU speed", "Creating database tables", "Compressing application files", "Filtering network traffic based on security rules"),
  q("What does latency measure in a network?", "The time taken for data to travel between endpoints", "The total disk capacity", "The number of users on a server", "The size of an IP address", "The time taken for data to travel between endpoints"),
  q("What is the role of DHCP?", "Automatically assigning network configuration such as IP addresses", "Translating domain names", "Encrypting web traffic", "Hosting websites", "Automatically assigning network configuration such as IP addresses")
]);

addTopic("Cloud/DevOps Engineer", "Git", [
  q("Which command initializes a new Git repository?", "git start", "git init", "git create", "git new", "git init"),
  q("Which command downloads a remote repository for the first time?", "git pull", "git clone", "git push", "git merge", "git clone"),
  q("Which command stages changes for the next commit?", "git add", "git commit", "git push", "git log", "git add"),
  q("Which command records staged changes in the repository?", "git status", "git commit", "git fetch", "git branch", "git commit"),
  q("Which command uploads local commits to a remote repository?", "git pull", "git push", "git clone", "git diff", "git push"),
  q("Which command retrieves and integrates changes from a remote branch?", "git pull", "git init", "git status", "git log", "git pull"),
  q("Which command shows the current working tree status?", "git status", "git commit", "git reset", "git tag", "git status"),
  q("What is a Git branch used for?", "Developing changes independently from another line of work", "Deleting the repository history", "Storing only images", "Replacing remote repositories", "Developing changes independently from another line of work"),
  q("What does a merge conflict indicate?", "Git cannot automatically reconcile competing changes", "The repository has been deleted", "A commit has no message", "The internet connection is always unavailable", "Git cannot automatically reconcile competing changes"),
  q("What is the purpose of a .gitignore file?", "Specifying untracked files Git should ignore", "Storing Git passwords", "Recording every commit message", "Defining remote repository URLs", "Specifying untracked files Git should ignore")
]);

addTopic("Cloud/DevOps Engineer", "Basic scripting", [
  q("What is scripting commonly used for in DevOps?", "Automating repetitive tasks", "Replacing all network hardware", "Designing physical circuits", "Creating manual reports only", "Automating repetitive tasks"),
  q("Which Python construct is commonly used to repeat an operation over a sequence?", "for loop", "class only", "import only", "return only", "for loop"),
  q("What does a shell variable store?", "A named value used by shell commands", "A physical memory chip", "A network cable", "A database server", "A named value used by shell commands"),
  q("Which Python module provides functions for interacting with the operating system?", "os", "math", "random", "html", "os"),
  q("What does subprocess.run() allow a Python script to do?", "Execute an external process or command", "Create a Python class", "Draw a chart", "Define a database schema", "Execute an external process or command"),
  q("Why should scripts check the exit status of commands?", "To detect whether a command succeeded or failed", "To increase the number of commands", "To hide error messages", "To change the operating system", "To detect whether a command succeeded or failed"),
  q("What is idempotency in automation?", "Repeated execution produces the same intended system state", "Every execution creates a new resource", "A script runs only once", "A command always fails after the first run", "Repeated execution produces the same intended system state"),
  q("Why should credentials not be hardcoded in scripts?", "They can be exposed through source code or logs", "They make scripts run slower", "They prevent shell commands from executing", "They increase disk usage", "They can be exposed through source code or logs"),
  q("What is a cron job commonly used for?", "Scheduling recurring tasks on Unix-like systems", "Compiling Java applications", "Creating Docker images", "Managing Git branches", "Scheduling recurring tasks on Unix-like systems"),
  q("What is error handling in an automation script?", "Detecting and responding to unexpected failures", "Ignoring every command result", "Removing all logs", "Running commands without checking inputs", "Detecting and responding to unexpected failures")
]);

// ==========================================
// CLOUD/DEVOPS ENGINEER - CORE
// ==========================================

addTopic("Cloud/DevOps Engineer", "Cloud fundamentals", [
  q("What is cloud computing?", "On-demand access to computing resources over a network", "A method of storing files only on USB drives", "A programming language", "A type of local database", "On-demand access to computing resources over a network"),
  q("What does IaaS stand for?", "Infrastructure as a Service", "Internet as a System", "Integration as a Software", "Infrastructure as a Storage", "Infrastructure as a Service"),
  q("What does PaaS stand for?", "Platform as a Service", "Program as a System", "Processing as a Storage", "Platform as a Server", "Platform as a Service"),
  q("What does SaaS stand for?", "Software as a Service", "Storage as a System", "Server as an Application", "Security as a Service", "Software as a Service"),
  q("Which cloud deployment model is dedicated to a single organization?", "Public cloud", "Private cloud", "Community internet", "Open network", "Private cloud"),
  q("What is a major characteristic of public cloud services?", "Resources are provided by a cloud provider to multiple customers", "Every customer must own a data center", "Resources can never scale", "Only one user can access the service", "Resources are provided by a cloud provider to multiple customers"),
  q("What is elasticity in cloud computing?", "The ability to adjust resources as demand changes", "The ability to encrypt only files", "The process of writing source code", "The process of removing backups", "The ability to adjust resources as demand changes"),
  q("What is the shared responsibility model?", "Security responsibilities are divided between the cloud provider and customer", "The provider handles every customer responsibility", "The customer handles every physical data center responsibility", "All security controls are optional", "Security responsibilities are divided between the cloud provider and customer"),
  q("What is a cloud region?", "A geographic area containing cloud infrastructure", "A type of programming language", "A user authentication token", "A database query", "A geographic area containing cloud infrastructure"),
  q("What is a cloud availability zone?", "An isolated location or group of data centers within a region", "A DNS record", "A programming environment", "A type of virtual machine image", "An isolated location or group of data centers within a region")
]);

addTopic("Cloud/DevOps Engineer", "Virtual machines", [
  q("What is a virtual machine?", "A software-based computer running its own operating system", "A physical network cable", "A database query", "A source code repository", "A software-based computer running its own operating system"),
  q("What is a hypervisor?", "Software that creates and manages virtual machines", "A tool for writing HTML", "A database index", "A network encryption protocol", "Software that creates and manages virtual machines"),
  q("What is a Type 1 hypervisor?", "A hypervisor that runs directly on host hardware", "A hypervisor that runs only inside a web browser", "A database management system", "A container image format", "A hypervisor that runs directly on host hardware"),
  q("What is a VM image?", "A template used to create virtual machine instances", "A screenshot of a desktop", "A network routing table", "A database transaction", "A template used to create virtual machine instances"),
  q("What is a VM snapshot commonly used for?", "Capturing a point-in-time state for recovery or rollback", "Increasing internet bandwidth", "Changing the programming language", "Replacing network firewalls", "Capturing a point-in-time state for recovery or rollback"),
  q("What is vertical scaling?", "Increasing the resources of an existing machine", "Adding more machine instances", "Reducing the number of servers", "Moving data to a different region only", "Increasing the resources of an existing machine"),
  q("What is horizontal scaling?", "Adding more machine instances to handle demand", "Increasing only one machine's RAM", "Replacing an operating system", "Compressing application logs", "Adding more machine instances to handle demand"),
  q("What is a security group commonly used for in cloud environments?", "Controlling allowed network traffic to or from resources", "Managing source code versions", "Compiling virtual machine kernels", "Storing application passwords in plain text", "Controlling allowed network traffic to or from resources"),
  q("Why are VM updates and patches important?", "To address security vulnerabilities and software defects", "To increase the number of IP addresses automatically", "To remove the need for backups", "To prevent application monitoring", "To address security vulnerabilities and software defects"),
  q("What is the purpose of a load balancer in front of VM instances?", "Distributing incoming traffic across multiple instances", "Storing application source code", "Encrypting database records only", "Creating virtual machine images", "Distributing incoming traffic across multiple instances")
]);

addTopic("Cloud/DevOps Engineer", "Storage", [
  q("What is object storage designed to store?", "Data as objects with associated metadata", "Only CPU instructions", "Only running processes", "Network routing rules", "Data as objects with associated metadata"),
  q("Which storage type is commonly used for virtual machine disks?", "Block storage", "Object storage only", "DNS storage", "Cache-only storage", "Block storage"),
  q("What is file storage organized around?", "Files and directories", "Individual CPU registers", "Network packets only", "Container images only", "Files and directories"),
  q("What is a backup?", "A separate copy of data used for recovery", "A type of firewall", "A programming language", "A load balancing algorithm", "A separate copy of data used for recovery"),
  q("What does storage durability describe?", "The likelihood that stored data remains intact over time", "The speed of a CPU", "The number of users on a network", "The size of a virtual machine", "The likelihood that stored data remains intact over time"),
  q("What does storage availability describe?", "How accessible stored data is when requested", "How many files have been deleted", "How fast a program compiles", "How many CPUs a server has", "How accessible stored data is when requested"),
  q("What is object versioning useful for?", "Keeping multiple versions of an object", "Removing all older versions automatically", "Encrypting network traffic", "Creating database indexes", "Keeping multiple versions of an object"),
  q("Why use lifecycle policies in cloud storage?", "To transition or delete objects based on defined rules", "To change source code automatically", "To create user passwords", "To increase CPU clock speed", "To transition or delete objects based on defined rules"),
  q("What is a storage access policy used for?", "Defining who can access data and what actions they can perform", "Defining application colors", "Choosing a programming language", "Managing Git commits", "Defining who can access data and what actions they can perform"),
  q("Why is encryption at rest important?", "It protects stored data from unauthorized access if storage media is exposed", "It increases storage capacity", "It replaces access control", "It guarantees data availability", "It protects stored data from unauthorized access if storage media is exposed")
]);

addTopic("Cloud/DevOps Engineer", "Networking", [
  q("What is a VPC or virtual network commonly used for?", "Creating an isolated logical network in a cloud environment", "Writing application code", "Storing Git history", "Running spreadsheet formulas", "Creating an isolated logical network in a cloud environment"),
  q("What is a subnet?", "A smaller logical division of an IP network", "A type of database", "A virtual machine image", "A container registry", "A smaller logical division of an IP network"),
  q("What does a route table determine?", "Where network traffic should be directed", "Which source code should be compiled", "How much storage a file uses", "Which user can edit a document", "Where network traffic should be directed"),
  q("What is a NAT gateway commonly used for?", "Allowing private-network resources to initiate outbound internet connections", "Hosting public DNS records only", "Encrypting files at rest", "Creating virtual machines", "Allowing private-network resources to initiate outbound internet connections"),
  q("What is a public subnet commonly associated with?", "A route to an internet gateway for public connectivity", "A subnet that cannot route traffic", "A subnet used only for database backups", "A subnet without IP addresses", "A route to an internet gateway for public connectivity"),
  q("What is a private subnet commonly used for?", "Hosting resources that should not be directly reachable from the public internet", "Hosting public websites without any routing", "Storing Git repositories", "Managing source code branches", "Hosting resources that should not be directly reachable from the public internet"),
  q("What is a load balancer's health check used for?", "Determining whether backend instances are healthy", "Checking source code formatting", "Updating DNS records manually", "Encrypting stored objects", "Determining whether backend instances are healthy"),
  q("What does CIDR notation represent?", "An IP address range and its network prefix length", "A database backup format", "A container image version", "A cloud billing plan", "An IP address range and its network prefix length"),
  q("What is a VPN used for?", "Creating an encrypted connection over another network", "Replacing all IP addresses", "Creating a container image", "Managing application dependencies", "Creating an encrypted connection over another network"),
  q("What is the purpose of a DNS record?", "Mapping a domain name or service name to relevant information such as an IP address", "Encrypting every network packet", "Creating virtual machines", "Storing application logs", "Mapping a domain name or service name to relevant information such as an IP address")
]);

addTopic("Cloud/DevOps Engineer", "Docker", [
  q("What is Docker primarily used for?", "Building and running containerized applications", "Managing Git branches", "Creating SQL queries", "Designing network cables", "Building and running containerized applications"),
  q("What is a Docker image?", "A read-only template used to create containers", "A running container process", "A virtual machine's physical disk", "A Git commit", "A read-only template used to create containers"),
  q("What is a Docker container?", "A running instance of an image with an isolated process environment", "A source code repository", "A cloud region", "A network router", "A running instance of an image with an isolated process environment"),
  q("Which file commonly defines instructions for building a Docker image?", "Dockerfile", "docker.json", "container.txt", "image.config", "Dockerfile"),
  q("Which command builds an image from a Dockerfile?", "docker build", "docker start", "docker push", "docker logs", "docker build"),
  q("Which command lists running containers?", "docker images", "docker ps", "docker build", "docker pull", "docker ps"),
  q("What is a Docker volume commonly used for?", "Persisting data beyond a container's lifecycle", "Compiling source code", "Managing Git commits", "Assigning public IP addresses", "Persisting data beyond a container's lifecycle"),
  q("What does port mapping do in Docker?", "Makes a container port accessible through a host port", "Changes the container's programming language", "Deletes the image", "Creates a new volume automatically", "Makes a container port accessible through a host port"),
  q("What is Docker Compose used for?", "Defining and running multi-container applications", "Managing Linux user accounts only", "Creating Git branches", "Monitoring cloud billing", "Defining and running multi-container applications"),
  q("Why are containers often lighter than virtual machines?", "They share the host operating system kernel", "They always have a smaller application", "They do not use memory", "They run without any isolation", "They share the host operating system kernel")
]);

addTopic("Cloud/DevOps Engineer", "CI/CD", [
  q("What does CI stand for?", "Continuous Integration", "Code Installation", "Central Infrastructure", "Continuous Inspection", "Continuous Integration"),
  q("What does CD commonly stand for in CI/CD?", "Continuous Delivery or Continuous Deployment", "Code Distribution only", "Central Development", "Compiled Data", "Continuous Delivery or Continuous Deployment"),
  q("What is continuous integration?", "Frequently merging code changes and validating them with automated checks", "Deploying every change without testing", "Manually copying files to servers", "Writing code without version control", "Frequently merging code changes and validating them with automated checks"),
  q("What is a CI pipeline?", "An automated sequence of steps such as building and testing code", "A physical network cable", "A database table", "A cloud storage bucket", "An automated sequence of steps such as building and testing code"),
  q("Why are automated tests included in a pipeline?", "To detect defects before changes are released", "To increase the size of the application", "To remove the need for source control", "To avoid building the application", "To detect defects before changes are released"),
  q("What is an artifact in a build pipeline?", "A generated output such as a package, binary, or container image", "A Git password", "A network protocol", "A database user", "A generated output such as a package, binary, or container image"),
  q("What is a deployment pipeline responsible for?", "Moving validated application versions into target environments", "Writing application requirements", "Creating user stories", "Removing all test cases", "Moving validated application versions into target environments"),
  q("What is a rollback?", "Returning to a previously working application version", "Deleting the entire source repository", "Increasing server capacity", "Changing the programming language", "Returning to a previously working application version"),
  q("Why should secrets be managed securely in CI/CD?", "Pipelines may access sensitive credentials and deployment keys", "Secrets improve the build speed", "Secrets are needed in public source code", "Secrets replace automated tests", "Pipelines may access sensitive credentials and deployment keys"),
  q("What is the difference between continuous delivery and continuous deployment?", "Delivery keeps production release approval as a possible manual step; deployment releases automatically after pipeline checks", "Delivery never uses automation; deployment never uses testing", "They always mean exactly the same thing", "Deployment refers only to writing source code", "Delivery keeps production release approval as a possible manual step; deployment releases automatically after pipeline checks")
]);

// ==========================================
// CLOUD/DEVOPS ENGINEER - SPECIALIZATION
// ==========================================

addTopic("Cloud/DevOps Engineer", "Choose a cloud provider", [
  q("Which of the following is a major cloud service provider?", "Amazon Web Services", "GitHub Desktop", "Visual Studio Code", "MySQL Workbench", "Amazon Web Services"),
  q("Which AWS service provides virtual servers?", "Amazon EC2", "Amazon S3", "Amazon RDS", "Amazon Route 53", "Amazon EC2"),
  q("Which AWS service provides object storage?", "Amazon EC2", "Amazon S3", "Amazon VPC", "Amazon ECS", "Amazon S3"),
  q("Which Microsoft Azure service provides virtual machines?", "Azure Virtual Machines", "Azure Blob Storage", "Azure DNS", "Azure DevOps Boards", "Azure Virtual Machines"),
  q("Which Google Cloud service provides virtual machine instances?", "Compute Engine", "Cloud Storage", "BigQuery", "Cloud DNS", "Compute Engine"),
  q("What is a cloud free tier?", "A limited set of services or usage offered without charge under defined conditions", "Unlimited cloud usage forever", "A guaranteed free enterprise plan", "A type of virtual machine", "A limited set of services or usage offered without charge under defined conditions"),
  q("Why should cloud learners set billing alerts or budgets?", "To detect unexpected spending and control costs", "To increase CPU performance", "To prevent all network traffic", "To remove the need for IAM", "To detect unexpected spending and control costs"),
  q("What is IAM in cloud platforms used for?", "Managing identities, roles, and permissions", "Creating container images", "Compressing logs", "Building frontend components", "Managing identities, roles, and permissions"),
  q("What is vendor lock-in?", "Dependence on a provider's services that makes switching providers difficult", "A cloud account password", "A type of network firewall", "A virtual machine snapshot", "Dependence on a provider's services that makes switching providers difficult"),
  q("What should guide the choice of a cloud provider?", "Project requirements, services, cost, compliance, skills, and support", "Only the provider's logo", "The largest number of services regardless of need", "The provider with the shortest name", "Project requirements, services, cost, compliance, skills, and support")
]);

addTopic("Cloud/DevOps Engineer", "Infrastructure as Code", [
  q("What does Infrastructure as Code (IaC) mean?", "Managing infrastructure through machine-readable configuration files", "Managing servers only through manual clicks", "Writing application CSS", "Storing source code in a database", "Managing infrastructure through machine-readable configuration files"),
  q("Which tool is commonly used for declarative infrastructure provisioning?", "Terraform", "Figma", "Postman", "Jest", "Terraform"),
  q("What is a Terraform provider?", "A plugin that interacts with an infrastructure platform or service", "A virtual machine snapshot", "A database query", "A container runtime", "A plugin that interacts with an infrastructure platform or service"),
  q("What does terraform plan do?", "Shows the proposed infrastructure changes before applying them", "Deletes all infrastructure immediately", "Uploads application source code", "Starts a Docker container", "Shows the proposed infrastructure changes before applying them"),
  q("What does terraform apply do?", "Applies the planned infrastructure changes", "Only formats the configuration file", "Lists Git commits", "Builds a frontend bundle", "Applies the planned infrastructure changes"),
  q("What is configuration drift?", "A difference between the declared configuration and actual infrastructure state", "A change in source code indentation", "A network packet delay", "A database backup failure", "A difference between the declared configuration and actual infrastructure state"),
  q("Why use version control for IaC files?", "To review, track, and reproduce infrastructure changes", "To increase cloud storage automatically", "To avoid documenting infrastructure", "To hide configuration changes", "To review, track, and reproduce infrastructure changes"),
  q("What is an idempotent infrastructure operation?", "Repeated application produces the same intended state", "Every execution creates another copy of every resource", "The operation runs only once", "The operation always deletes resources", "Repeated application produces the same intended state"),
  q("Why should secrets not be committed to IaC repositories?", "They can be exposed to unauthorized users", "They make configuration files larger", "They prevent infrastructure provisioning", "They reduce network bandwidth", "They can be exposed to unauthorized users"),
  q("What is a Terraform state file used for?", "Tracking the resources managed by Terraform and their attributes", "Storing application user passwords", "Recording container logs", "Defining Git branches", "Tracking the resources managed by Terraform and their attributes")
]);

addTopic("Cloud/DevOps Engineer", "Monitoring", [
  q("What is application monitoring?", "Observing application health and behavior over time", "Writing source code only", "Creating virtual machines manually", "Managing Git branches", "Observing application health and behavior over time"),
  q("What is a metric?", "A numerical measurement collected over time", "A source code comment", "A container image", "A database password", "A numerical measurement collected over time"),
  q("What is a log?", "A recorded event or message generated by a system or application", "A cloud region", "A virtual machine CPU", "A network cable", "A recorded event or message generated by a system or application"),
  q("What is distributed tracing used for?", "Following a request across multiple services", "Storing container images", "Managing user passwords", "Creating virtual networks", "Following a request across multiple services"),
  q("What is an alert in monitoring?", "A notification triggered when defined conditions are met", "A database backup", "A type of virtual machine", "A programming language", "A notification triggered when defined conditions are met"),
  q("What does CPU utilization measure?", "The proportion of CPU capacity being used", "The amount of stored data", "The number of network routes", "The size of a container image", "The proportion of CPU capacity being used"),
  q("What does uptime describe?", "The amount of time a service remains operational", "The number of users registered", "The size of a log file", "The number of software dependencies", "The amount of time a service remains operational"),
  q("What is an SLI?", "A Service Level Indicator: a measurable reliability or performance metric", "A Software Language Interface", "A Server Login Identifier", "A Storage Location Index", "A Service Level Indicator: a measurable reliability or performance metric"),
  q("What is an SLO?", "A Service Level Objective: a target for a service-level indicator", "A source code library", "A storage log output", "A security login option", "A Service Level Objective: a target for a service-level indicator"),
  q("Why should monitoring dashboards focus on actionable signals?", "To help teams identify and respond to meaningful problems", "To display as many charts as possible", "To replace incident response", "To hide service failures", "To help teams identify and respond to meaningful problems")
]);

addTopic("Cloud/DevOps Engineer", "Container orchestration", [
  q("What is container orchestration?", "Automating deployment, scaling, and management of containers", "Writing HTML and CSS", "Creating database schemas", "Managing Git commit messages", "Automating deployment, scaling, and management of containers"),
  q("Which platform is widely used for container orchestration?", "Kubernetes", "Excel", "Figma", "SQLite", "Kubernetes"),
  q("What is a Kubernetes Pod?", "The smallest deployable unit that can contain one or more containers", "A physical data center", "A Git branch", "A cloud billing account", "The smallest deployable unit that can contain one or more containers"),
  q("What is a Kubernetes Deployment commonly used for?", "Managing replicated application Pods and their updates", "Creating DNS domain names only", "Storing database backups", "Compiling application code", "Managing replicated application Pods and their updates"),
  q("What is a Kubernetes Service used for?", "Providing a stable network endpoint for accessing a set of Pods", "Building a container image", "Managing Git commits", "Creating a virtual machine snapshot", "Providing a stable network endpoint for accessing a set of Pods"),
  q("What does horizontal pod autoscaling do?", "Adjusts the number of Pod replicas based on configured metrics", "Increases the memory of a single Pod only", "Deletes the Kubernetes cluster", "Changes the container's programming language", "Adjusts the number of Pod replicas based on configured metrics"),
  q("What is a Kubernetes ConfigMap used for?", "Storing non-sensitive configuration data", "Storing encrypted passwords only", "Building container images", "Managing cloud billing", "Storing non-sensitive configuration data"),
  q("What is a Kubernetes Secret intended to store?", "Sensitive information such as credentials or tokens", "Public application documentation", "Container CPU metrics", "Git branch names", "Sensitive information such as credentials or tokens"),
  q("What is a readiness probe used for?", "Checking whether a container is ready to receive traffic", "Checking whether a source file compiles", "Checking cloud billing", "Creating a new Pod automatically in every case", "Checking whether a container is ready to receive traffic"),
  q("What is a rolling update?", "Gradually replacing old application instances with new ones", "Deleting all instances before any replacement is available", "Updating only a database password", "Changing the cloud provider", "Gradually replacing old application instances with new ones")
]);

// ==========================================
// CYBERSECURITY ENGINEER - FOUNDATION
// ==========================================

addTopic("Cybersecurity Engineer", "Computer fundamentals", [
  q("What is the primary purpose of an operating system?", "To manage hardware and software resources", "To create internet domain names", "To encrypt every network packet", "To replace application software", "To manage hardware and software resources"),
  q("Which component temporarily stores data currently being used by programs?", "RAM", "SSD", "ROM", "GPU", "RAM"),
  q("What is the role of a CPU?", "Execute instructions and process data", "Store files permanently", "Route network packets", "Provide wireless connectivity", "Execute instructions and process data"),
  q("What is malware?", "Software designed to harm, disrupt, or gain unauthorized access to systems", "A legitimate operating system update", "A hardware component", "A network cable", "Software designed to harm, disrupt, or gain unauthorized access to systems"),
  q("What is the purpose of a software patch?", "Fix bugs or address security vulnerabilities", "Increase the physical size of RAM", "Replace a computer's CPU", "Remove all user accounts", "Fix bugs or address security vulnerabilities"),
  q("What does a file hash help verify?", "Data integrity by comparing a computed digest", "The physical location of a computer", "The speed of a processor", "The number of users online", "Data integrity by comparing a computed digest"),
  q("What is an authentication factor?", "Evidence used to verify a user's identity", "A type of network cable", "A database index", "A software license", "Evidence used to verify a user's identity"),
  q("What is the principle of least privilege?", "Granting only the permissions necessary for a task", "Giving every user administrator access", "Sharing passwords among users", "Disabling access controls", "Granting only the permissions necessary for a task"),
  q("What is a vulnerability?", "A weakness that could be exploited to compromise a system", "A guaranteed successful attack", "A type of software backup", "A security certification", "A weakness that could be exploited to compromise a system"),
  q("Why are regular backups important for security?", "They support recovery after data loss, corruption, or ransomware incidents", "They prevent every possible cyberattack", "They eliminate the need for access controls", "They automatically patch all applications", "They support recovery after data loss, corruption, or ransomware incidents")
]);

addTopic("Cybersecurity Engineer", "Networking", [
  q("Which protocol is commonly used to securely browse websites?", "HTTPS", "FTP", "Telnet", "HTTP", "HTTPS"),
  q("What is the purpose of DNS?", "Translate domain names into IP addresses", "Encrypt files on a hard drive", "Assign CPU resources", "Manage operating system processes", "Translate domain names into IP addresses"),
  q("Which protocol provides reliable, connection-oriented data delivery?", "UDP", "TCP", "ICMP", "ARP", "TCP"),
  q("What is a port number used for?", "Identifying a network service or application endpoint", "Identifying a physical computer manufacturer", "Encrypting a password", "Measuring network cable length", "Identifying a network service or application endpoint"),
  q("What is the default port for SSH?", "21", "22", "53", "443", "22"),
  q("What is packet sniffing?", "Capturing and inspecting network traffic", "Deleting files from a server", "Creating a database backup", "Changing a user's password", "Capturing and inspecting network traffic"),
  q("What is a firewall?", "A security control that filters network traffic using rules", "A tool that increases CPU speed", "A database query engine", "A file compression format", "A security control that filters network traffic using rules"),
  q("What does a VPN commonly provide?", "An encrypted connection over an untrusted network", "Unlimited internet bandwidth", "Automatic malware removal", "Permanent anonymity against all threats", "An encrypted connection over an untrusted network"),
  q("What is the purpose of network segmentation?", "Separating networks to limit access and reduce the impact of compromise", "Combining all devices into one unrestricted network", "Removing the need for authentication", "Increasing file storage capacity", "Separating networks to limit access and reduce the impact of compromise"),
  q("What does an IDS primarily do?", "Detects suspicious or malicious activity", "Automatically replaces all network hardware", "Creates user accounts", "Encrypts every stored file", "Detects suspicious or malicious activity")
]);

addTopic("Cybersecurity Engineer", "Operating systems", [
  q("What is a process?", "A program that is currently executing", "A permanent storage device", "A network address", "A file permission", "A program that is currently executing"),
  q("What is a system call?", "A controlled interface through which a program requests an operating system service", "A phone call to technical support", "A database query", "A network broadcast", "A controlled interface through which a program requests an operating system service"),
  q("What is the kernel?", "The core part of an operating system that manages system resources", "A web browser extension", "A type of malware", "A database management tool", "The core part of an operating system that manages system resources"),
  q("What is a user account used for?", "Associating activity and permissions with an identity", "Increasing CPU clock speed", "Replacing the operating system kernel", "Creating network protocols", "Associating activity and permissions with an identity"),
  q("What is a file permission system used for?", "Controlling who can read, write, or execute files", "Compressing files automatically", "Changing file formats", "Assigning IP addresses", "Controlling who can read, write, or execute files"),
  q("What is a privileged process?", "A process running with elevated permissions", "A process with no memory allocation", "A process that cannot access files", "A process that runs only in a browser", "A process running with elevated permissions"),
  q("Why should operating systems be kept updated?", "To receive security fixes and reliability improvements", "To remove all existing applications", "To disable authentication", "To make every file public", "To receive security fixes and reliability improvements"),
  q("What is a security audit log?", "A record of security-relevant events and activities", "A list of installed fonts", "A file containing only source code", "A record of CPU manufacturing details", "A record of security-relevant events and activities"),
  q("What is endpoint security concerned with?", "Protecting devices such as laptops, desktops, and servers", "Managing only public websites", "Designing network cables", "Creating programming languages", "Protecting devices such as laptops, desktops, and servers"),
  q("Why is disabling unused services a security best practice?", "It reduces the system's attack surface", "It guarantees that no attack can occur", "It increases the number of open ports", "It removes the need for patches", "It reduces the system's attack surface")
]);

addTopic("Cybersecurity Engineer", "Linux", [
  q("Which command displays the current logged-in username?", "whoami", "pwd", "ls", "grep", "whoami"),
  q("Which command displays file permissions and ownership in a detailed listing?", "ls -l", "pwd -l", "cd -l", "mkdir -l", "ls -l"),
  q("Which command changes the owner of a file?", "chmod", "chown", "grep", "touch", "chown"),
  q("What does the Linux permission value 755 commonly represent?", "Owner has read, write, execute; group and others have read, execute", "Everyone has read and write only", "Owner has read only; others have write", "No user has permission", "Owner has read, write, execute; group and others have read, execute"),
  q("Which command searches for a string inside files?", "grep", "pwd", "mkdir", "whoami", "grep"),
  q("What does sudo allow a permitted user to do?", "Run a command with elevated privileges", "Connect to every remote server automatically", "Disable all system logs", "Change the Linux kernel source code", "Run a command with elevated privileges"),
  q("Which command is commonly used to inspect running processes?", "ps", "cd", "touch", "echo", "ps"),
  q("What is SSH used for?", "Secure remote access to another system", "Local file compression only", "Creating database tables", "Displaying image files", "Secure remote access to another system"),
  q("Where are many system log files commonly stored on Linux?", "/var/log", "/home/logs", "/bin/logs", "/etc/users", "/var/log"),
  q("What is a Linux package manager used for?", "Installing, updating, and removing software packages", "Managing physical memory modules", "Creating network cables", "Encrypting every disk automatically", "Installing, updating, and removing software packages")
]);

addTopic("Cybersecurity Engineer", "Basic programming", [
  q("What is input validation?", "Checking that supplied data meets expected rules before processing", "Encrypting all source code", "Deleting every user input", "Compiling a program twice", "Checking that supplied data meets expected rules before processing"),
  q("What is a buffer overflow?", "Writing more data into a buffer than it can hold", "Running out of network bandwidth", "A database query returning no rows", "A password expiring", "Writing more data into a buffer than it can hold"),
  q("Why should applications avoid hardcoded credentials?", "Credentials may be exposed in source code or distributed binaries", "They make programs impossible to compile", "They reduce CPU performance", "They prevent all network connections", "Credentials may be exposed in source code or distributed binaries"),
  q("What is exception handling used for?", "Managing runtime errors and exceptional conditions", "Increasing memory capacity", "Creating IP addresses", "Replacing source control", "Managing runtime errors and exceptional conditions"),
  q("What is secure coding?", "Writing software to reduce security weaknesses", "Writing code without testing", "Using only one programming language", "Avoiding all external libraries", "Writing software to reduce security weaknesses"),
  q("What does parameterized SQL help prevent?", "SQL injection", "Cross-site scripting in every context", "Denial of service in every case", "Password reuse", "SQL injection"),
  q("Why should user input be treated as untrusted?", "It may contain malicious or unexpected data", "It is always encrypted", "It can never be empty", "It always comes from authenticated users", "It may contain malicious or unexpected data"),
  q("What is the purpose of code review?", "Finding defects, security issues, and maintainability problems", "Replacing all automated tests", "Making source code inaccessible", "Increasing application permissions", "Finding defects, security issues, and maintainability problems"),
  q("What is dependency management important for in security?", "Tracking and updating third-party libraries with known vulnerabilities", "Removing the need for source control", "Disabling application logging", "Automatically encrypting user passwords", "Tracking and updating third-party libraries with known vulnerabilities"),
  q("What is a secure random number generator important for?", "Generating unpredictable security-sensitive values such as tokens", "Sorting database records", "Compressing application files", "Measuring network latency", "Generating unpredictable security-sensitive values such as tokens")
]);

// ==========================================
// CYBERSECURITY ENGINEER - CORE
// ==========================================

addTopic("Cybersecurity Engineer", "Web security", [
  q("What is SQL injection?", "An attack that manipulates database queries through untrusted input", "An attack that overloads a CPU with calculations", "A method for encrypting web pages", "A technique for compressing images", "An attack that manipulates database queries through untrusted input"),
  q("What is cross-site scripting (XSS)?", "Injection of malicious scripts into web content viewed by users", "A method for backing up databases", "A network routing protocol", "A way to increase browser storage", "Injection of malicious scripts into web content viewed by users"),
  q("What is cross-site request forgery (CSRF)?", "Tricking a user's browser into sending an unwanted authenticated request", "Stealing CPU resources from a server", "Injecting SQL into a database", "Encrypting a website's certificate", "Tricking a user's browser into sending an unwanted authenticated request"),
  q("What does HTTPS protect in transit?", "Confidentiality and integrity of communication using TLS", "The physical security of the server room", "The availability of every website", "The correctness of application business logic", "Confidentiality and integrity of communication using TLS"),
  q("What is a Content Security Policy (CSP)?", "A browser security policy that restricts permitted content sources and execution", "A database encryption algorithm", "A method for assigning IP addresses", "A Linux file permission", "A browser security policy that restricts permitted content sources and execution"),
  q("What is the purpose of output encoding in web applications?", "Preventing untrusted data from being interpreted as executable content", "Increasing the size of database tables", "Creating user accounts", "Replacing HTTPS", "Preventing untrusted data from being interpreted as executable content"),
  q("What is a security misconfiguration?", "An insecure or incorrect system or application setting", "A successful software deployment", "A valid authentication token", "A database index", "An insecure or incorrect system or application setting"),
  q("Why should server error details be limited in production?", "Detailed errors may expose internal information useful to attackers", "They always slow down the CPU", "They prevent users from logging in", "They make HTTPS invalid", "Detailed errors may expose internal information useful to attackers"),
  q("What is a secure cookie flag used for?", "Applying browser-enforced restrictions to cookie handling", "Increasing cookie storage capacity", "Creating database backups", "Changing the user's IP address", "Applying browser-enforced restrictions to cookie handling"),
  q("What does the SameSite cookie attribute help control?", "Whether cookies are sent with cross-site requests", "How long a server remains online", "How passwords are hashed", "Which database stores a session", "Whether cookies are sent with cross-site requests")
]);

addTopic("Cybersecurity Engineer", "Authentication", [
  q("What is authentication?", "Verifying the identity of a user or system", "Determining what an authenticated user is allowed to do", "Encrypting every database record", "Monitoring network latency", "Verifying the identity of a user or system"),
  q("What is authorization?", "Determining which resources or actions an identity can access", "Checking whether a password is correct", "Creating a user identity", "Generating a random token", "Determining which resources or actions an identity can access"),
  q("Which is an example of multi-factor authentication?", "Password plus a one-time code from an authenticator app", "Two passwords entered into the same form", "Username plus email address", "Two security questions with the same answer", "Password plus a one-time code from an authenticator app"),
  q("Why should passwords be stored using a password-hashing algorithm?", "To avoid storing passwords in directly recoverable plaintext form", "To make passwords visible to administrators", "To allow passwords to be reused automatically", "To remove the need for authentication", "To avoid storing passwords in directly recoverable plaintext form"),
  q("Which is a password-hashing algorithm designed for password storage?", "Argon2", "MD5", "CRC32", "Base64", "Argon2"),
  q("What is a salt in password hashing?", "A unique random value added before hashing a password", "A user's encryption password", "A type of network firewall", "A public IP address", "A unique random value added before hashing a password"),
  q("What is a session token used for?", "Maintaining an authenticated session between requests", "Storing a user's plaintext password", "Replacing TLS certificates", "Assigning a server's IP address", "Maintaining an authenticated session between requests"),
  q("What is account lockout or throttling intended to reduce?", "Repeated password-guessing attempts", "Database backup frequency", "Application memory usage", "Network cable failures", "Repeated password-guessing attempts"),
  q("What is single sign-on (SSO)?", "A user authenticates once to access multiple connected applications", "A user creates a different password for every request", "A server disables all authorization checks", "A database stores only one record", "A user authenticates once to access multiple connected applications"),
  q("What is the purpose of token expiration?", "Limiting how long a token remains valid", "Increasing token size", "Making tokens publicly readable", "Preventing all account recovery", "Limiting how long a token remains valid")
]);

addTopic("Cybersecurity Engineer", "Cryptography fundamentals", [
  q("What is encryption?", "Transforming readable data into ciphertext using a cryptographic key", "Compressing data without changing its representation", "Deleting data permanently", "Converting a file into a database table", "Transforming readable data into ciphertext using a cryptographic key"),
  q("What is decryption?", "Converting ciphertext back into readable data using the required key", "Creating a digital signature", "Generating a network address", "Removing duplicate files", "Converting ciphertext back into readable data using the required key"),
  q("What is symmetric encryption?", "Using the same secret key for encryption and decryption", "Using only public keys", "Using no key at all", "Using a hash as a reversible cipher", "Using the same secret key for encryption and decryption"),
  q("What is asymmetric cryptography based on?", "A related public and private key pair", "A single shared password only", "A random file name", "A database index", "A related public and private key pair"),
  q("Which algorithm is commonly used for symmetric encryption?", "AES", "RSA", "SHA-256", "HMAC", "AES"),
  q("What is a cryptographic hash function designed to do?", "Map input data to a fixed-length digest", "Encrypt data so it can always be decrypted", "Compress files with no information loss", "Generate a unique IP address", "Map input data to a fixed-length digest"),
  q("Which of these is a cryptographic hash function?", "SHA-256", "AES", "RSA", "TLS", "SHA-256"),
  q("What is a digital signature used to provide?", "Integrity, authenticity, and evidence of signing", "Guaranteed confidentiality of all message contents", "Automatic data compression", "Unlimited key storage", "Integrity, authenticity, and evidence of signing"),
  q("What is a digital certificate commonly used to bind?", "A public key to an identity", "A password to a database row", "A CPU to a memory module", "A file to a folder", "A public key to an identity"),
  q("Why is secure key management important?", "Cryptographic protection depends on keeping keys appropriately protected", "It eliminates the need for encryption algorithms", "It makes all keys public", "It replaces application authentication", "Cryptographic protection depends on keeping keys appropriately protected")
]);

addTopic("Cybersecurity Engineer", "Security principles", [
  q("What are the three elements of the CIA triad?", "Confidentiality, Integrity, Availability", "Control, Inspection, Authentication", "Cybersecurity, Internet, Access", "Communication, Identification, Authorization", "Confidentiality, Integrity, Availability"),
  q("What does confidentiality mean?", "Preventing unauthorized disclosure of information", "Ensuring data is always available", "Ensuring data is never modified", "Preventing all software updates", "Preventing unauthorized disclosure of information"),
  q("What does integrity mean in information security?", "Protecting information from unauthorized alteration", "Making information publicly available", "Keeping every server powered on", "Increasing network bandwidth", "Protecting information from unauthorized alteration"),
  q("What does availability mean?", "Ensuring authorized users can access systems and information when needed", "Ensuring data is always encrypted", "Preventing every user from accessing data", "Hiding all system logs", "Ensuring authorized users can access systems and information when needed"),
  q("What is defense in depth?", "Using multiple layers of security controls", "Relying on one firewall for every threat", "Disabling all monitoring tools", "Using only strong passwords", "Using multiple layers of security controls"),
  q("What is risk in cybersecurity commonly understood as?", "A combination of the likelihood and impact of a threat exploiting a vulnerability", "The number of installed applications", "The size of a network", "The age of a computer", "A combination of the likelihood and impact of a threat exploiting a vulnerability"),
  q("What is non-repudiation?", "Providing evidence that makes it difficult to deny an action or transaction", "Hiding all user activity", "Preventing all network connections", "Encrypting a hard drive", "Providing evidence that makes it difficult to deny an action or transaction"),
  q("What is the attack surface?", "The set of points where a system may be exposed to attack", "The physical size of a server", "The number of files in a repository", "The total RAM installed", "The set of points where a system may be exposed to attack"),
  q("What is security awareness training intended to improve?", "Users' ability to recognize and respond to security risks", "CPU performance", "Internet connection speed", "Database query performance", "Users' ability to recognize and respond to security risks"),
  q("Why is a security policy important?", "It defines organizational rules and expectations for protecting information", "It guarantees that incidents will never occur", "It replaces all technical security controls", "It automatically patches every system", "It defines organizational rules and expectations for protecting information")
]);

addTopic("Cybersecurity Engineer", "Vulnerability concepts", [
  q("What is vulnerability scanning?", "Automated checking for known weaknesses in systems or applications", "A process for writing application code", "A method for encrypting files", "A technique for increasing server capacity", "Automated checking for known weaknesses in systems or applications"),
  q("What is penetration testing?", "An authorized simulated attack to evaluate security defenses", "An unauthorized attempt to access a system", "A routine database backup", "A method for compressing network traffic", "An authorized simulated attack to evaluate security defenses"),
  q("What is a CVE?", "A publicly tracked identifier for a known cybersecurity vulnerability", "A type of encryption key", "A network routing protocol", "A cloud storage format", "A publicly tracked identifier for a known cybersecurity vulnerability"),
  q("What does CVSS provide?", "A standardized way to assess vulnerability severity", "A method for encrypting passwords", "A system for managing cloud billing", "A tool for compiling applications", "A standardized way to assess vulnerability severity"),
  q("What is a zero-day vulnerability?", "A vulnerability for which a fix or patch is not yet available to the affected system", "A vulnerability that has existed for exactly one day", "A vulnerability that cannot be exploited", "A vulnerability that only affects offline computers", "A vulnerability for which a fix or patch is not yet available to the affected system"),
  q("What is a false positive in vulnerability scanning?", "A reported issue that is not actually present or exploitable as reported", "A real vulnerability that has been fixed", "An attack that successfully compromises a server", "A missing security patch", "A reported issue that is not actually present or exploitable as reported"),
  q("Why should vulnerability findings be prioritized?", "To address the most significant risks based on severity and context", "To fix findings alphabetically", "To ignore low-effort security improvements", "To avoid documenting vulnerabilities", "To address the most significant risks based on severity and context"),
  q("What is responsible disclosure?", "Reporting a vulnerability through an appropriate process so it can be addressed safely", "Publishing sensitive exploit details without warning", "Selling user credentials", "Accessing systems without permission", "Reporting a vulnerability through an appropriate process so it can be addressed safely"),
  q("What is patch management?", "The process of identifying, testing, and applying software updates", "The process of creating user passwords", "The process of designing a network", "The process of deleting audit logs", "The process of identifying, testing, and applying software updates"),
  q("What is a security baseline?", "A defined minimum set of secure configuration standards", "A list of all employee names", "A backup of application source code", "A network speed measurement", "A defined minimum set of secure configuration standards")
]);

// ==========================================
// CYBERSECURITY ENGINEER - SPECIALIZATION
// ==========================================

addTopic("Cybersecurity Engineer", "Choose security specialization", [
  q("Which security specialization focuses on protecting web applications?", "Application Security", "Physical Security", "Facilities Management", "Database Administration", "Application Security"),
  q("Which specialization focuses on identifying and analyzing malicious software?", "Malware Analysis", "UI Design", "Cloud Cost Management", "Network Cabling", "Malware Analysis"),
  q("What does a Security Operations Center (SOC) primarily do?", "Monitor, detect, investigate, and respond to security events", "Develop mobile application interfaces", "Manage employee payroll", "Design computer hardware", "Monitor, detect, investigate, and respond to security events"),
  q("Which specialization focuses on securing cloud infrastructure and services?", "Cloud Security", "Graphic Design", "Game Development", "Database Reporting", "Cloud Security"),
  q("What is digital forensics concerned with?", "Collecting and analyzing digital evidence", "Designing website layouts", "Optimizing application animations", "Managing cloud billing", "Collecting and analyzing digital evidence"),
  q("What is threat intelligence?", "Information about threats, attackers, and their methods used to support security decisions", "A list of software installation steps", "A method for compressing files", "A type of database backup", "Information about threats, attackers, and their methods used to support security decisions"),
  q("What is identity and access management (IAM) focused on?", "Managing digital identities and their access to resources", "Building user interface components", "Compressing network packets", "Managing physical server temperatures", "Managing digital identities and their access to resources"),
  q("What does a penetration tester primarily assess?", "Security weaknesses through authorized testing", "Application color schemes", "Cloud billing accuracy", "Database storage capacity", "Security weaknesses through authorized testing"),
  q("Which area focuses on protecting routers, switches, and network traffic?", "Network Security", "Data Visualization", "Frontend Development", "Software Localization", "Network Security"),
  q("What should guide the choice of a cybersecurity specialization?", "Interests, existing skills, role requirements, and practical learning opportunities", "Only the popularity of a job title", "The number of tools installed on a computer", "Avoiding all hands-on practice", "Interests, existing skills, role requirements, and practical learning opportunities")
]);

addTopic("Cybersecurity Engineer", "Security testing", [
  q("What is the primary goal of security testing?", "Identify weaknesses that could compromise confidentiality, integrity, or availability", "Measure only application loading speed", "Improve website colors", "Increase database storage capacity", "Identify weaknesses that could compromise confidentiality, integrity, or availability"),
  q("What is static application security testing (SAST)?", "Analyzing source code or binaries without executing the application", "Testing only the production network", "Monitoring user activity after deployment", "Checking physical server temperature", "Analyzing source code or binaries without executing the application"),
  q("What is dynamic application security testing (DAST)?", "Testing a running application from the outside", "Reviewing source code without executing it", "Scanning only hardware components", "Checking Git commit messages", "Testing a running application from the outside"),
  q("What is software composition analysis used for?", "Identifying risks in third-party and open-source dependencies", "Measuring CPU temperature", "Creating network subnets", "Designing application interfaces", "Identifying risks in third-party and open-source dependencies"),
  q("Why should security tests be performed in an authorized environment?", "To avoid disrupting systems or accessing data without permission", "To make testing less accurate", "To prevent findings from being documented", "To bypass organizational policies", "To avoid disrupting systems or accessing data without permission"),
  q("What is a test case in security testing?", "A defined scenario with steps and expected results", "A physical security camera", "A type of encryption key", "A cloud billing statement", "A defined scenario with steps and expected results"),
  q("What should a good vulnerability report include?", "Evidence, impact, affected assets, and remediation guidance", "Only the tester's name", "Passwords discovered during testing in plain text", "Unverified claims without reproduction details", "Evidence, impact, affected assets, and remediation guidance"),
  q("What is regression testing after a security fix?", "Checking that the fix works and previously working functionality remains intact", "Repeating an attack against an unrelated system", "Removing all automated tests", "Reverting every software update", "Checking that the fix works and previously working functionality remains intact"),
  q("What is a security test environment?", "A controlled environment for evaluating security behavior", "A public repository containing production credentials", "A user's personal email account", "A physical network cable", "A controlled environment for evaluating security behavior"),
  q("Why should security testing be integrated into the software development lifecycle?", "To identify and address weaknesses earlier and continuously", "To delay all security checks until after release", "To remove the need for code review", "To guarantee that no future vulnerabilities exist", "To identify and address weaknesses earlier and continuously")
]);

addTopic("Cybersecurity Engineer", "Security monitoring", [
  q("What is SIEM commonly used for?", "Collecting and analyzing security events from multiple sources", "Building mobile applications", "Creating virtual machine images", "Managing source code branches", "Collecting and analyzing security events from multiple sources"),
  q("What is a security event?", "An observable activity relevant to the security of a system", "A scheduled software update only", "A database table", "A programming language", "An observable activity relevant to the security of a system"),
  q("What is an indicator of compromise (IOC)?", "An observable clue that may indicate a system has been compromised", "A guaranteed proof that every system is safe", "A cloud billing metric", "A type of software license", "An observable clue that may indicate a system has been compromised"),
  q("Why is log correlation useful?", "It connects related events across systems to reveal suspicious activity", "It deletes duplicate user accounts", "It increases disk capacity", "It replaces authentication", "It connects related events across systems to reveal suspicious activity"),
  q("What is an anomaly in security monitoring?", "Activity that differs significantly from an established or expected pattern", "A normal software installation", "A successful backup", "A valid user login in every case", "Activity that differs significantly from an established or expected pattern"),
  q("What is alert fatigue?", "Reduced attention caused by too many alerts, including low-value alerts", "A server running out of disk space", "A cryptographic key expiring", "A network cable becoming damaged", "Reduced attention caused by too many alerts, including low-value alerts"),
  q("Why is accurate time synchronization important for security logs?", "It helps correlate events across different systems", "It encrypts the log files", "It prevents all unauthorized access", "It increases network bandwidth", "It helps correlate events across different systems"),
  q("What is endpoint detection and response (EDR)?", "A technology for monitoring endpoints and supporting threat detection and investigation", "A tool for editing images", "A database backup method", "A cloud storage tier", "A technology for monitoring endpoints and supporting threat detection and investigation"),
  q("What should an analyst do when an alert is triggered?", "Investigate its context and validate whether it indicates a real threat", "Immediately delete all system logs", "Assume every alert is harmless", "Disable all security monitoring", "Investigate its context and validate whether it indicates a real threat"),
  q("What is a security dashboard useful for?", "Displaying security events, trends, and operational indicators", "Replacing every security control", "Storing user passwords", "Creating application source code", "Displaying security events, trends, and operational indicators")
]);

addTopic("Cybersecurity Engineer", "Incident response", [
  q("What is the first broad phase of incident response?", "Preparation", "Recovery", "Lessons learned", "Eradication", "Preparation"),
  q("What is incident triage?", "Assessing an incident's severity, scope, and priority", "Deleting all evidence", "Publishing passwords publicly", "Disabling every user account permanently", "Assessing an incident's severity, scope, and priority"),
  q("What does containment aim to achieve?", "Limit the spread and impact of an incident", "Restore every affected system immediately without investigation", "Delete all security logs", "Remove the need for communication", "Limit the spread and impact of an incident"),
  q("What does eradication mean in incident response?", "Removing the threat and its underlying cause from affected systems", "Creating a new user interface", "Increasing cloud storage capacity", "Publishing an incident report before investigation", "Removing the threat and its underlying cause from affected systems"),
  q("What is recovery in incident response?", "Restoring affected systems and services to normal operation safely", "Ignoring the root cause", "Deleting all backups", "Disabling monitoring permanently", "Restoring affected systems and services to normal operation safely"),
  q("Why should evidence be preserved during an incident?", "To support investigation, analysis, and possible legal or compliance needs", "To increase the number of alerts", "To make the incident harder to understand", "To avoid documenting actions", "To support investigation, analysis, and possible legal or compliance needs"),
  q("What is a chain of custody?", "A documented record of who handled evidence and when", "A list of software updates", "A network routing protocol", "A type of password hash", "A documented record of who handled evidence and when"),
  q("Why is an incident response plan important?", "It defines roles, procedures, and communication during security incidents", "It guarantees that attacks cannot happen", "It replaces all security monitoring", "It removes the need for backups", "It defines roles, procedures, and communication during security incidents"),
  q("What is a post-incident review intended to identify?", "Root causes, response improvements, and lessons learned", "The people to blame without evidence", "Ways to delete incident records", "Reasons to stop monitoring systems", "Root causes, response improvements, and lessons learned"),
  q("Why should incident response actions be documented?", "To maintain an accurate timeline and support accountability and learning", "To make recovery impossible", "To expose credentials to all users", "To replace technical investigation", "To maintain an accurate timeline and support accountability and learning")
]);

// ==========================================
// MOBILE APP DEVELOPER - FOUNDATION
// ==========================================

addTopic("Mobile App Developer", "Programming fundamentals", [
  q("What is a variable?", "A named storage location for a value", "A function that runs automatically", "A type of network protocol", "A hardware component", "A named storage location for a value"),
  q("Which programming construct is used to make decisions?", "Conditional statement", "Loop only", "Import statement", "Comment", "Conditional statement"),
  q("What is a loop used for?", "Repeating a block of instructions", "Declaring a database", "Creating a network connection only", "Defining a class only", "Repeating a block of instructions"),
  q("What is a function?", "A reusable block of code that performs a task", "A physical memory chip", "A user interface screen", "A database table", "A reusable block of code that performs a task"),
  q("What is an array or list commonly used for?", "Storing an ordered collection of values", "Encrypting a network connection", "Managing operating system permissions", "Creating a user account", "Storing an ordered collection of values"),
  q("What is object-oriented programming based on?", "Organizing software around objects containing data and behavior", "Writing only sequential instructions", "Using only database queries", "Managing only network packets", "Organizing software around objects containing data and behavior"),
  q("What is debugging?", "Finding and fixing defects in a program", "Publishing an application to a store", "Designing a logo", "Compressing application images", "Finding and fixing defects in a program"),
  q("What is an API?", "An interface that allows software components to communicate", "A physical device battery", "A type of mobile screen", "A programming variable", "An interface that allows software components to communicate"),
  q("What is exception handling used for?", "Responding to runtime errors and exceptional conditions", "Increasing screen resolution", "Managing application icons", "Creating a database automatically", "Responding to runtime errors and exceptional conditions"),
  q("Why is version control useful in mobile development?", "It tracks changes and supports collaboration and rollback", "It automatically fixes every bug", "It replaces application testing", "It increases device storage", "It tracks changes and supports collaboration and rollback")
]);

addTopic("Mobile App Developer", "Basic UI concepts", [
  q("What does UI stand for?", "User Interface", "Universal Internet", "User Integration", "Unified Installation", "User Interface"),
  q("What is UX primarily concerned with?", "The overall experience a person has while using a product", "Only the colors used in an application", "The speed of a processor", "The size of a database", "The overall experience a person has while using a product"),
  q("What is a layout in mobile development?", "A structure that arranges interface elements on a screen", "A database backup", "A network security rule", "A programming language", "A structure that arranges interface elements on a screen"),
  q("What is a touch target?", "An interface area that responds to touch input", "A mobile device's storage partition", "A network destination", "A database record", "An interface area that responds to touch input"),
  q("Why should mobile applications provide visual feedback after a user action?", "To help users understand whether the action was recognized or completed", "To increase the number of screens", "To reduce application security", "To prevent users from navigating", "To help users understand whether the action was recognized or completed"),
  q("What is responsive UI design?", "Designing interfaces that adapt to different screen sizes and conditions", "Designing only for one fixed screen size", "Making every element the same size", "Removing all navigation elements", "Designing interfaces that adapt to different screen sizes and conditions"),
  q("What is accessibility in UI design?", "Making an application usable by people with different abilities", "Making an application available only on expensive devices", "Increasing the number of animations", "Removing text labels from controls", "Making an application usable by people with different abilities"),
  q("Why are consistent navigation patterns useful?", "They help users predict how to move through an application", "They prevent all application crashes", "They replace the need for content", "They reduce the need for testing", "They help users predict how to move through an application"),
  q("What is a modal dialog?", "A temporary interface element that requires attention before continuing", "A permanent database table", "A background network service", "A type of application package", "A temporary interface element that requires attention before continuing"),
  q("Why should mobile forms minimize unnecessary fields?", "To reduce user effort and improve completion rates", "To prevent input validation", "To increase application memory usage", "To avoid saving data", "To reduce user effort and improve completion rates")
]);

addTopic("Mobile App Developer", "Git", [
  q("Which command initializes a Git repository?", "git init", "git start", "git create", "git new", "git init"),
  q("Which command checks the current state of the working tree?", "git status", "git commit", "git push", "git clone", "git status"),
  q("Which command stages changes?", "git add", "git log", "git pull", "git branch", "git add"),
  q("Which command creates a commit?", "git commit", "git status", "git fetch", "git diff", "git commit"),
  q("What is a Git branch useful for?", "Developing a feature separately from the main line of work", "Deleting all project history", "Storing application screenshots only", "Replacing a remote repository", "Developing a feature separately from the main line of work"),
  q("Which command downloads a remote repository?", "git clone", "git merge", "git reset", "git clean", "git clone"),
  q("Which command sends local commits to a remote repository?", "git push", "git pull", "git status", "git init", "git push"),
  q("What is a merge conflict?", "A situation where Git cannot automatically combine competing changes", "A successful application build", "A missing mobile device driver", "A deleted database", "A situation where Git cannot automatically combine competing changes"),
  q("What is the purpose of a .gitignore file?", "To specify files and directories Git should ignore", "To store commit messages", "To configure the mobile screen size", "To define application permissions", "To specify files and directories Git should ignore"),
  q("Why are small, meaningful commits useful?", "They make project history easier to understand and review", "They prevent all merge conflicts", "They remove the need for branches", "They automatically deploy the application", "They make project history easier to understand and review")
]);

addTopic("Mobile App Developer", "Basic application architecture", [
  q("What is application architecture?", "The overall structure and organization of an application", "The visual design of an app icon only", "A device's physical construction", "A database password", "The overall structure and organization of an application"),
  q("What is separation of concerns?", "Dividing software into parts with distinct responsibilities", "Combining all application logic into one file", "Using only one class", "Avoiding reusable components", "Dividing software into parts with distinct responsibilities"),
  q("What is the purpose of a model in an application architecture?", "Representing application data and related business rules", "Displaying only navigation buttons", "Managing device brightness", "Replacing the operating system", "Representing application data and related business rules"),
  q("What is the role of a view?", "Presenting information to the user", "Storing database credentials", "Managing network hardware", "Compiling the operating system", "Presenting information to the user"),
  q("What is the role of a controller in the MVC pattern?", "Handling input and coordinating between model and view", "Storing all images permanently", "Managing device hardware directly in every case", "Replacing the database", "Handling input and coordinating between model and view"),
  q("Why should business logic be separated from UI code?", "It improves maintainability, testing, and reuse", "It guarantees zero application bugs", "It makes the UI impossible to change", "It removes the need for data models", "It improves maintainability, testing, and reuse"),
  q("What is a repository layer commonly responsible for?", "Abstracting data access from the rest of the application", "Rendering animations", "Managing screen orientation only", "Creating app store listings", "Abstracting data access from the rest of the application"),
  q("What is dependency injection?", "Providing a component with the dependencies it needs from outside", "Creating all dependencies as global variables", "Deleting unused application files", "Encrypting the application package", "Providing a component with the dependencies it needs from outside"),
  q("What is modularity?", "Dividing an application into independent, well-defined components", "Writing the entire application in one method", "Avoiding interfaces between components", "Removing all reusable code", "Dividing an application into independent, well-defined components"),
  q("Why is a layered architecture useful?", "It separates responsibilities and makes components easier to maintain", "It eliminates all communication between components", "It prevents the use of APIs", "It removes the need for application testing", "It separates responsibilities and makes components easier to maintain")
]);

// ==========================================
// MOBILE APP DEVELOPER - CORE
// ==========================================

addTopic("Mobile App Developer", "Choose Android, iOS or cross-platform", [
  q("Which operating system is primarily used by Android devices?", "Android", "iOS", "Windows Phone", "macOS", "Android"),
  q("Which operating system is developed by Apple for iPhones?", "Android", "iOS", "Linux", "ChromeOS", "iOS"),
  q("Which framework is commonly used for cross-platform mobile development with JavaScript?", "React Native", "Spring Boot", "Django", "Laravel", "React Native"),
  q("Which framework is commonly used for cross-platform development with Dart?", "Flutter", "Express.js", "AngularJS", "Ruby on Rails", "Flutter"),
  q("What is native mobile development?", "Building an application specifically for a particular platform", "Building only a website", "Creating a database without a UI", "Writing a single script for a server", "Building an application specifically for a particular platform"),
  q("What is a key benefit of cross-platform development?", "Sharing much of the code across multiple mobile platforms", "Guaranteed identical performance in every situation", "No need for platform-specific testing", "Automatic approval by every app store", "Sharing much of the code across multiple mobile platforms"),
  q("Which language is commonly used for modern native Android development?", "Kotlin", "Swift", "PHP", "Ruby", "Kotlin"),
  q("Which language is commonly used for native iOS development?", "Swift", "Kotlin", "JavaScript only", "C#", "Swift"),
  q("What should influence the choice between native and cross-platform development?", "Performance needs, device features, team skills, budget, and target platforms", "Only the application's name", "The number of colors in the UI", "Avoiding all testing", "Performance needs, device features, team skills, budget, and target platforms"),
  q("Why should developers test on actual target platforms?", "Platform behavior and device capabilities can differ", "Emulators cannot run any applications", "Every mobile operating system behaves identically", "Testing is unnecessary for cross-platform apps", "Platform behavior and device capabilities can differ")
]);

addTopic("Mobile App Developer", "Learn the relevant language", [
  q("Which language is commonly used for native Android development?", "Kotlin", "Swift", "PHP", "SQL", "Kotlin"),
  q("Which language is commonly used for native iOS development?", "Swift", "Kotlin", "Python", "HTML", "Swift"),
  q("Which language is used by React Native?", "JavaScript or TypeScript", "SQL only", "Bash only", "HTML only", "JavaScript or TypeScript"),
  q("Which programming language is used by Flutter?", "Dart", "Java", "Ruby", "C", "Dart"),
  q("What is a strongly typed language?", "A language that enforces defined rules about data types", "A language that does not support variables", "A language that runs only on mobile devices", "A language that stores all data as text", "A language that enforces defined rules about data types"),
  q("What is a null value commonly used to represent?", "The absence of a value", "The number one", "An empty network connection", "A successful application build", "The absence of a value"),
  q("What is asynchronous programming useful for in mobile applications?", "Performing long-running operations without blocking the main UI thread", "Making every operation execute sequentially", "Preventing all network requests", "Replacing application navigation", "Performing long-running operations without blocking the main UI thread"),
  q("What is a class in object-oriented programming?", "A blueprint for creating objects", "A network connection", "A database transaction", "A mobile screen resolution", "A blueprint for creating objects"),
  q("What is an interface commonly used for?", "Defining a contract that implementing types must follow", "Storing images permanently", "Running an application without an operating system", "Replacing all functions", "Defining a contract that implementing types must follow"),
  q("Why should a mobile developer learn the platform's language and APIs?", "To use platform capabilities correctly and follow platform conventions", "To avoid learning application architecture", "To eliminate the need for debugging", "To prevent the use of libraries", "To use platform capabilities correctly and follow platform conventions")
]);

addTopic("Mobile App Developer", "Build screens", [
  q("What is a screen in a mobile application?", "A user interface view representing a particular part of the app", "A database backup", "A network protocol", "A programming compiler", "A user interface view representing a particular part of the app"),
  q("What is a reusable UI component?", "A self-contained interface element that can be used in multiple places", "A one-time database migration", "A hardware sensor", "A network address", "A self-contained interface element that can be used in multiple places"),
  q("What is a list view commonly used for?", "Displaying a collection of items", "Encrypting stored data", "Managing application permissions", "Creating network connections", "Displaying a collection of items"),
  q("Why should long lists use efficient rendering techniques?", "To reduce memory usage and maintain smooth scrolling", "To display every item twice", "To prevent users from scrolling", "To increase image file sizes", "To reduce memory usage and maintain smooth scrolling"),
  q("What is a UI state?", "The current data and conditions that determine what the interface displays", "The physical state of the device battery only", "The application's source code version", "A network security policy", "The current data and conditions that determine what the interface displays"),
  q("What is a loading indicator used for?", "Showing that an operation is in progress", "Indicating that the application has been uninstalled", "Replacing error messages", "Changing the device's screen resolution", "Showing that an operation is in progress"),
  q("What should an application display when a request fails?", "A clear error state with useful next steps where appropriate", "A blank screen without explanation", "A success message", "A permanent loading spinner", "A clear error state with useful next steps where appropriate"),
  q("Why should UI elements adapt to different screen densities?", "To maintain appropriate visual sizing across devices", "To change the user's account permissions", "To increase network speed", "To avoid application navigation", "To maintain appropriate visual sizing across devices"),
  q("What is a splash screen?", "An introductory screen displayed while an application starts", "A screen for deleting user accounts", "A database management page", "A network monitoring dashboard", "An introductory screen displayed while an application starts"),
  q("Why should UI components have clear accessibility labels?", "They help assistive technologies describe controls to users", "They automatically translate the entire app", "They increase the number of animations", "They replace all visible text", "They help assistive technologies describe controls to users")
]);

addTopic("Mobile App Developer", "Navigation", [
  q("What is navigation in a mobile application?", "Moving between screens or sections of the application", "Changing the device's IP address", "Updating the operating system kernel", "Encrypting application files", "Moving between screens or sections of the application"),
  q("What is a navigation stack?", "A last-in, first-out collection of screens or routes", "A database table containing passwords", "A collection of network packets", "A set of application images", "A last-in, first-out collection of screens or routes"),
  q("What does a back action usually do in stack-based navigation?", "Return to the previous screen by removing the current screen from the stack", "Close the entire operating system", "Clear all application data", "Restart the device", "Return to the previous screen by removing the current screen from the stack"),
  q("What is a deep link?", "A link that opens a specific screen or content within an application", "A link that always opens the home screen", "A link to a local database file", "A link that disables authentication", "A link that opens a specific screen or content within an application"),
  q("What is a navigation drawer commonly used for?", "Providing access to major application sections", "Displaying only system error logs", "Storing user passwords", "Managing device hardware", "Providing access to major application sections"),
  q("Why should navigation state be handled carefully during device rotation or recreation?", "The app should preserve or restore the user's navigation context", "The app must always return to the login screen", "The database should be deleted", "The device must restart", "The app should preserve or restore the user's navigation context"),
  q("What is tab navigation useful for?", "Switching between a small number of top-level sections", "Displaying only temporary error messages", "Managing background downloads", "Replacing all screen layouts", "Switching between a small number of top-level sections"),
  q("What is a route in application navigation?", "An identifier or destination representing a screen or location", "A network firewall rule", "A database index", "A user password", "An identifier or destination representing a screen or location"),
  q("Why should navigation destinations be protected when necessary?", "To prevent unauthorized users from accessing restricted screens", "To increase the number of routes", "To disable application state", "To remove all deep links", "To prevent unauthorized users from accessing restricted screens"),
  q("What is a navigation guard commonly used for?", "Checking conditions before allowing access to a destination", "Compressing screen images", "Managing device brightness", "Creating application icons", "Checking conditions before allowing access to a destination")
]);

addTopic("Mobile App Developer", "State management", [
  q("What is state in a mobile application?", "Data that can change and affect the application's behavior or UI", "A permanent hardware specification", "A programming language", "A network port", "Data that can change and affect the application's behavior or UI"),
  q("What is local UI state?", "State used within a particular screen or component", "Data stored only on a remote server", "A device's operating system version", "A Git repository branch", "State used within a particular screen or component"),
  q("What is global application state?", "State shared across multiple parts of an application", "A variable accessible only inside one function", "A physical storage device", "A network firewall", "State shared across multiple parts of an application"),
  q("Why should UI state updates trigger appropriate re-rendering?", "So the displayed interface reflects the latest state", "So the app can skip all user input", "So the device restarts after every change", "So all data is sent to the server", "So the displayed interface reflects the latest state"),
  q("What is immutable state updating?", "Creating an updated state value instead of modifying existing state directly", "Changing every variable globally", "Deleting all previous application data", "Storing state only in local files", "Creating an updated state value instead of modifying existing state directly"),
  q("What is state persistence?", "Keeping selected application state across app restarts or sessions", "Rendering the same screen repeatedly", "Deleting temporary variables", "Changing the device operating system", "Keeping selected application state across app restarts or sessions"),
  q("Why should sensitive information be excluded from ordinary UI state when possible?", "It may be exposed through debugging, logs, or unintended access", "It makes the UI load faster in every case", "It prevents the use of APIs", "It removes the need for authentication", "It may be exposed through debugging, logs, or unintended access"),
  q("What is a state management library or framework used for?", "Organizing and coordinating state updates across the application", "Creating mobile hardware components", "Replacing the operating system", "Encrypting every network packet", "Organizing and coordinating state updates across the application"),
  q("What is derived state?", "A value calculated from existing state or data", "A value permanently stored in a device's ROM", "A random value from a network", "A database password", "A value calculated from existing state or data"),
  q("Why should state management avoid unnecessary duplicated data?", "It reduces inconsistent values and synchronization problems", "It increases the number of screens", "It prevents application testing", "It removes all network requests", "It reduces inconsistent values and synchronization problems")
]);

// ==========================================
// MOBILE APP DEVELOPER - SPECIALIZATION
// ==========================================

addTopic("Mobile App Developer", "Local storage", [
  q("What is local storage in a mobile application?", "Data stored on the device rather than only on a remote server", "Data stored exclusively in a cloud region", "A network routing table", "A UI animation", "Data stored on the device rather than only on a remote server"),
  q("What is a key-value store useful for?", "Storing small values associated with unique keys", "Managing large relational joins", "Hosting public websites", "Running container orchestration", "Storing small values associated with unique keys"),
  q("Which type of storage is commonly used for structured relational data on Android devices?", "SQLite", "DNS", "FTP", "Redis Cluster only", "SQLite"),
  q("What is a database transaction?", "A group of operations treated as a logical unit of work", "A screen navigation event", "A network address", "A UI component", "A group of operations treated as a logical unit of work"),
  q("What does ACID describe in database transactions?", "Atomicity, Consistency, Isolation, Durability", "Authentication, Control, Integrity, Delivery", "Access, Caching, Indexing, Data", "Application, Cloud, Internet, Device", "Atomicity, Consistency, Isolation, Durability"),
  q("Why should sensitive data be encrypted before or while storing it locally?", "To reduce exposure if the device or stored data is accessed without authorization", "To make the data publicly readable", "To remove the need for access controls", "To guarantee that the device cannot be lost", "To reduce exposure if the device or stored data is accessed without authorization"),
  q("What is a cache?", "A temporary storage area for data that may be reused", "A permanent authentication protocol", "A type of application screen", "A network firewall rule", "A temporary storage area for data that may be reused"),
  q("Why should applications handle storage failures?", "The device may run out of space or storage operations may fail", "Local storage always succeeds", "Storage failures only occur on servers", "The operating system never restricts storage", "The device may run out of space or storage operations may fail"),
  q("What is a database migration?", "A controlled change to a database schema or structure", "A user moving between application screens", "A network packet transfer", "A mobile application update notification", "A controlled change to a database schema or structure"),
  q("Why should an application avoid storing plaintext passwords locally?", "A device compromise could expose the credentials", "Plaintext passwords increase screen resolution", "It prevents users from changing passwords", "It makes offline access impossible in every case", "A device compromise could expose the credentials")
]);

addTopic("Mobile App Developer", "Authentication", [
  q("What is authentication?", "Verifying the identity of a user or system", "Determining which screen should be displayed", "Compressing application files", "Managing device orientation", "Verifying the identity of a user or system"),
  q("What is authorization?", "Determining what an authenticated user is permitted to access", "Checking whether a password is correct", "Creating a new application package", "Encrypting a network connection", "Determining what an authenticated user is permitted to access"),
  q("What is multi-factor authentication?", "Using two or more different categories of authentication factors", "Using the same password twice", "Using only a username", "Using two security questions with identical answers", "Using two or more different categories of authentication factors"),
  q("What is an access token commonly used for?", "Representing granted access to protected resources", "Storing a user's plaintext password", "Replacing the mobile operating system", "Creating local database tables", "Representing granted access to protected resources"),
  q("Why should mobile apps use secure transport such as HTTPS for authentication requests?", "To protect credentials and tokens while transmitted", "To make passwords visible to the server logs", "To prevent all account recovery", "To increase the number of app screens", "To protect credentials and tokens while transmitted"),
  q("What should an app do when an authentication token expires?", "Use the defined renewal flow or require the user to authenticate again", "Continue using the expired token indefinitely", "Display the token publicly", "Delete the entire application", "Use the defined renewal flow or require the user to authenticate again"),
  q("Why should logout clear sensitive session data?", "To prevent another user of the device from reusing the session", "To improve screen brightness", "To remove application source code", "To disable all future logins", "To prevent another user of the device from reusing the session"),
  q("What is biometric authentication?", "Verifying identity using characteristics such as a fingerprint or face", "Verifying identity using only a username", "Encrypting a database backup", "Checking a device's screen size", "Verifying identity using characteristics such as a fingerprint or face"),
  q("Why should authorization also be enforced on the server?", "Client-side checks can be bypassed or modified", "Mobile apps cannot display restricted screens", "Servers cannot identify users", "It removes the need for authentication", "Client-side checks can be bypassed or modified"),
  q("What is a secure credential storage facility used for?", "Protecting sensitive tokens or keys using platform security features", "Storing application screenshots", "Managing screen transitions", "Increasing network speed", "Protecting sensitive tokens or keys using platform security features")
]);

addTopic("Mobile App Developer", "Notifications", [
  q("What is a push notification?", "A message delivered to an application or device through a notification service", "A message stored only in a local database", "A screen navigation command", "A device hardware update", "A message delivered to an application or device through a notification service"),
  q("What is a local notification?", "A notification scheduled or generated by the application on the device", "A notification delivered only by a remote server", "A message sent through a database query", "A notification that requires no device permission in every case", "A notification scheduled or generated by the application on the device"),
  q("What is a device push token used for?", "Identifying an app installation or device endpoint for push delivery", "Storing the user's password", "Encrypting the application database", "Identifying the mobile screen size", "Identifying an app installation or device endpoint for push delivery"),
  q("Why should notification permissions be requested appropriately?", "Users should understand and control whether notifications are allowed", "Every application must send notifications constantly", "It increases device storage", "It prevents users from uninstalling the app", "Users should understand and control whether notifications are allowed"),
  q("What is a notification channel on Android used for?", "Grouping notifications with user-configurable behavior", "Storing application source code", "Creating database backups", "Managing mobile screen resolution", "Grouping notifications with user-configurable behavior"),
  q("Why should notifications avoid displaying sensitive information on a locked screen?", "Others may see the content without unlocking the device", "It makes notifications arrive more slowly", "It prevents notification delivery", "It increases battery capacity", "Others may see the content without unlocking the device"),
  q("What is notification payload data?", "The content and metadata sent with a notification", "A device's physical battery", "A database index", "A programming language", "The content and metadata sent with a notification"),
  q("Why should notification handling account for duplicate messages?", "Network retries or provider behavior may result in repeated delivery", "Notifications are always delivered exactly once", "It prevents users from opening the app", "It removes the need for server validation", "Network retries or provider behavior may result in repeated delivery"),
  q("What is a notification deep link useful for?", "Opening a relevant screen when a user taps a notification", "Changing the device's IP address", "Encrypting local storage", "Updating the operating system", "Opening a relevant screen when a user taps a notification"),
  q("Why should users be able to manage notification preferences?", "To control message types and reduce unwanted interruptions", "To prevent all application updates", "To disable authentication", "To increase the number of advertisements", "To control message types and reduce unwanted interruptions")
]);

addTopic("Mobile App Developer", "Device features", [
  q("What is a runtime permission?", "Permission requested while the application is running when access is needed", "A permission granted automatically to every app forever", "A database access token", "A type of application icon", "Permission requested while the application is running when access is needed"),
  q("Which device component provides location information using satellite signals?", "GPS receiver", "Speaker", "Microphone", "Accelerometer", "GPS receiver"),
  q("Which sensor measures acceleration and can help detect device movement?", "Accelerometer", "Microphone", "Ambient light sensor", "Fingerprint reader", "Accelerometer"),
  q("Which sensor detects the device's orientation using Earth's magnetic field?", "Magnetometer", "Proximity sensor", "Microphone", "Barometer", "Magnetometer"),
  q("What is the purpose of a camera permission?", "Allowing an application to access the device camera", "Allowing an application to access every file automatically", "Allowing an application to change the operating system", "Allowing an application to read all network traffic", "Allowing an application to access the device camera"),
  q("Why should applications request only the device permissions they need?", "To reduce privacy risks and follow least-privilege principles", "To make the app larger", "To prevent all application updates", "To avoid writing error handling", "To reduce privacy risks and follow least-privilege principles"),
  q("What is a proximity sensor commonly used for?", "Detecting nearby objects, such as when a phone is held near the ear", "Measuring network bandwidth", "Scanning QR codes using GPS", "Recording audio", "Detecting nearby objects, such as when a phone is held near the ear"),
  q("What should an app do if a required permission is denied?", "Handle the denial gracefully and explain any necessary alternative", "Crash immediately", "Request every permission repeatedly", "Disable the entire device", "Handle the denial gracefully and explain any necessary alternative"),
  q("Why should battery-intensive background tasks be limited?", "To reduce power consumption and improve user experience", "To increase the number of app permissions", "To prevent local storage", "To make notifications impossible", "To reduce power consumption and improve user experience"),
  q("What is a platform API for device features?", "A supported interface for accessing capabilities such as camera, location, or sensors", "A type of database table", "A programming comment", "A Git branch", "A supported interface for accessing capabilities such as camera, location, or sensors")
]);

addTopic("Mobile App Developer", "Testing", [
  q("What is unit testing?", "Testing a small, isolated piece of code", "Testing only the entire production system", "Checking the app store description", "Measuring only network speed", "Testing a small, isolated piece of code"),
  q("What is integration testing?", "Testing whether multiple components work together correctly", "Testing a single variable in isolation", "Checking the application icon", "Testing only the device battery", "Testing whether multiple components work together correctly"),
  q("What is UI testing?", "Checking that user interface elements and interactions behave as expected", "Checking only the database schema", "Testing network cables", "Checking Git commit history", "Checking that user interface elements and interactions behave as expected"),
  q("What is an emulator used for?", "Running a simulated mobile device environment for development and testing", "Replacing all real-device testing", "Creating database backups", "Managing cloud billing", "Running a simulated mobile device environment for development and testing"),
  q("Why should mobile apps be tested on physical devices?", "Real devices reveal hardware, performance, and platform-specific behavior", "Emulators cannot display any screens", "Physical devices always behave identically", "Testing on devices removes the need for automated tests", "Real devices reveal hardware, performance, and platform-specific behavior"),
  q("What is a regression test?", "A test that checks whether existing functionality still works after changes", "A test that checks only new UI colors", "A test that deletes application data", "A test that measures device weight", "A test that checks whether existing functionality still works after changes"),
  q("What is a test case?", "A defined set of steps, inputs, and expected results", "A mobile phone's protective cover", "A database connection string", "A cloud service subscription", "A defined set of steps, inputs, and expected results"),
  q("Why is testing different screen sizes important?", "Layouts and interactions may behave differently across devices", "Every device has exactly the same display dimensions", "It automatically fixes security vulnerabilities", "It replaces accessibility testing", "Layouts and interactions may behave differently across devices"),
  q("What is crash reporting used for?", "Collecting information about application crashes to help investigate them", "Creating application screenshots", "Managing user subscriptions", "Encrypting device storage", "Collecting information about application crashes to help investigate them"),
  q("What is usability testing?", "Observing users as they complete tasks to evaluate ease of use", "Checking only source code formatting", "Testing network encryption algorithms", "Measuring database disk capacity", "Observing users as they complete tasks to evaluate ease of use")
]);

// ==========================================
// MOBILE APP DEVELOPER — API INTEGRATION
// ==========================================

addTopic("Mobile App Developer", "API integration", [
  q("What does API stand for?", "Application Programming Interface", "Advanced Programming Integration", "Application Process Internet", "Automated Program Instruction", "Application Programming Interface"),
  q("Which HTTP method is commonly used to retrieve data from an API?", "POST", "GET", "DELETE", "PATCH", "GET"),
  q("Which HTTP method is commonly used to create a new resource?", "GET", "DELETE", "POST", "HEAD", "POST"),
  q("What does JSON primarily provide in API communication?", "A format for exchanging structured data", "A method for encrypting passwords", "A mobile operating system", "A database engine", "A format for exchanging structured data"),
  q("What does HTTP status code 200 indicate?", "Resource not found", "Successful request", "Server error", "Unauthorized request", "Successful request"),
  q("What does HTTP status code 404 indicate?", "Successful request", "Internal server error", "Resource not found", "Access forbidden", "Resource not found"),
  q("Why is asynchronous API handling important in mobile applications?", "It prevents network requests from blocking the user interface", "It permanently removes network latency", "It stores every response in the source code", "It disables user interaction", "It prevents network requests from blocking the user interface"),
  q("What should a mobile application do when an API request fails?", "Continue as if the request succeeded", "Handle the error and provide appropriate feedback", "Delete the application data", "Ignore the response status", "Handle the error and provide appropriate feedback"),
  q("What is an API endpoint?", "A specific URL or address where an API resource or operation is available", "A mobile device's battery level", "A database password", "A user interface component", "A specific URL or address where an API resource or operation is available"),
  q("Why should sensitive API credentials not be hardcoded in a mobile app?", "They can potentially be extracted from the application package", "They make the application load faster", "They prevent JSON parsing", "They increase screen resolution", "They can potentially be extracted from the application package")
]);



// ==========================================
// DATA SCIENTIST — FOUNDATION
// ==========================================

addTopic("Data Scientist", "Python", [
  q("Which keyword is used to define a function in Python?", "func", "function", "def", "define", "def"),
  q("What is the output of len([10, 20, 30])?", "2", "3", "4", "10", "3"),
  q("Which data type stores key-value pairs?", "List", "Tuple", "Set", "Dictionary", "Dictionary"),
  q("Which operator is used for exponentiation in Python?", "^", "**", "//", "%", "**"),
  q("What does range(2, 6) generate?", "2, 3, 4, 5", "2, 3, 4, 5, 6", "1, 2, 3, 4, 5", "3, 4, 5, 6", "2, 3, 4, 5"),
  q("Which method adds an item to the end of a list?", "add()", "insert()", "append()", "extendOne()", "append()"),
  q("What is the result of 10 // 3 in Python?", "3.33", "3", "1", "4", "3"),
  q("Which statement handles an exception in Python?", "catch", "except", "error", "handle", "except"),
  q("What is the output of bool([])?", "True", "None", "False", "Error", "False"),
  q("Which keyword is used to import a module?", "include", "using", "require", "import", "import")
]);

addTopic("Data Scientist", "Basic mathematics", [
  q("What is the mean of 2, 4, 6 and 8?", "4", "5", "6", "8", "5"),
  q("What is the median of 3, 7, 9, 11 and 15?", "7", "8", "9", "11", "9"),
  q("What is the square of 12?", "124", "144", "132", "154", "144"),
  q("What is 20% of 250?", "25", "40", "50", "60", "50"),
  q("If x + 7 = 15, what is x?", "6", "7", "8", "9", "8"),
  q("What is the range of the values 4, 9, 12 and 18?", "12", "13", "14", "18", "14"),
  q("What is the probability of getting heads when tossing a fair coin?", "1/4", "1/3", "1/2", "1", "1/2"),
  q("What is the value of 3 squared plus 4 squared?", "12", "25", "49", "7", "25"),
  q("A dataset has values 5, 5, 7, 8 and 10. What is its mode?", "5", "7", "8", "10", "5"),
  q("If a value increases from 80 to 100, what is the percentage increase?", "20%", "25%", "30%", "40%", "25%")
]);

addTopic("Data Scientist", "Statistics", [
  q("What does the mean represent in a dataset?", "The most frequent value", "The middle value", "The arithmetic average", "The largest value", "The arithmetic average"),
  q("Which measure is most resistant to extreme outliers?", "Mean", "Median", "Range", "Variance", "Median"),
  q("What does standard deviation measure?", "Central value", "Data spread around the mean", "Number of observations", "Most frequent value", "Data spread around the mean"),
  q("What is the null hypothesis commonly represented by?", "H1", "H0", "Ha", "R2", "H0"),
  q("What does a p-value help assess?", "The probability of observing results at least as extreme under the null hypothesis", "The size of a dataset", "The number of missing values", "The accuracy of every prediction", "The probability of observing results at least as extreme under the null hypothesis"),
  q("What is a population in statistics?", "A subset selected for analysis", "The entire group being studied", "Only numerical observations", "A type of graph", "The entire group being studied"),
  q("What is a sample?", "The entire population", "A selected subset of a population", "A calculated average", "A probability distribution", "A selected subset of a population"),
  q("What does correlation measure?", "Causation between variables", "The strength and direction of association between variables", "The difference between medians", "The number of categories", "The strength and direction of association between variables"),
  q("What is the possible range of a correlation coefficient?", "0 to 1", "-1 to 1", "-10 to 10", "0 to 100", "-1 to 1"),
  q("What does a 95% confidence level mean in repeated sampling?", "95% of observations are correct", "95% of constructed intervals would contain the true parameter", "The sample mean is always within 5% of the population mean", "The null hypothesis has a 95% chance of being true", "95% of constructed intervals would contain the true parameter")
]);

addTopic("Data Scientist", "SQL", [
  q("Which SQL command retrieves data from a table?", "GET", "FETCH", "SELECT", "OPEN", "SELECT"),
  q("Which clause filters rows before grouping?", "HAVING", "WHERE", "ORDER BY", "GROUP BY", "WHERE"),
  q("Which clause groups rows that share values?", "GROUP BY", "ORDER BY", "DISTINCT", "JOIN", "GROUP BY"),
  q("Which function counts rows?", "SUM()", "TOTAL()", "COUNT()", "NUMBER()", "COUNT()"),
  q("Which clause filters groups after aggregation?", "WHERE", "HAVING", "LIMIT", "FROM", "HAVING"),
  q("Which JOIN returns only matching rows from both tables?", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN", "INNER JOIN", "INNER JOIN"),
  q("Which keyword removes duplicate rows from query results?", "UNIQUE", "DISTINCT", "SINGLE", "DIFFERENT", "DISTINCT"),
  q("Which command modifies existing rows in a table?", "CHANGE", "ALTER", "UPDATE", "MODIFY", "UPDATE"),
  q("Which constraint uniquely identifies each row in a table?", "FOREIGN KEY", "CHECK", "PRIMARY KEY", "DEFAULT", "PRIMARY KEY"),
  q("Which SQL expression sorts results in descending order?", "ORDER BY column ASC", "SORT column DESC", "ORDER BY column DESC", "GROUP BY column DESC", "ORDER BY column DESC")
]);


// ==========================================
// DATA SCIENTIST — CORE
// ==========================================

addTopic("Data Scientist", "NumPy", [
  q("Which function creates a NumPy array?", "np.list()", "np.array()", "np.create()", "np.vector()", "np.array()"),
  q("What does the shape attribute of an array return?", "Its data type", "Its dimensions and size along each dimension", "Its total memory usage", "Its maximum value", "Its dimensions and size along each dimension"),
  q("Which attribute returns the number of dimensions of an array?", "size", "shape", "ndim", "dtype", "ndim"),
  q("Which function creates an array filled with zeros?", "np.empty()", "np.zeros()", "np.full()", "np.blank()", "np.zeros()"),
  q("Which function calculates the arithmetic mean of array elements?", "np.average()", "np.mean()", "np.middle()", "np.center()", "np.mean()"),
  q("What does arr.reshape(2, 3) attempt to do?", "Sort the array", "Convert it into 2 rows and 3 columns", "Remove 2 elements", "Multiply each element by 3", "Convert it into 2 rows and 3 columns"),
  q("Which operator performs element-wise multiplication between compatible NumPy arrays?", "A @ B", "A * B", "A // B", "A ** B", "A * B"),
  q("Which function returns the maximum element of an array?", "np.high()", "np.max()", "np.top()", "np.maximum_value()", "np.max()"),
  q("What is broadcasting in NumPy?", "Sending arrays over a network", "Performing operations on arrays with compatible shapes", "Converting arrays into strings", "Sorting multidimensional arrays", "Performing operations on arrays with compatible shapes"),
  q("Which function generates evenly spaced values over a specified interval?", "np.arange()", "np.linspace()", "np.random()", "np.range()", "np.linspace()")
]);

addTopic("Data Scientist", "Pandas", [
  q("Which Pandas structure represents a two-dimensional labeled table?", "Series", "DataFrame", "Index", "Array", "DataFrame"),
  q("Which function reads a CSV file into a DataFrame?", "pd.open_csv()", "pd.read_csv()", "pd.load_csv()", "pd.csv_read()", "pd.read_csv()"),
  q("Which method displays the first five rows by default?", "tail()", "describe()", "head()", "info()", "head()"),
  q("Which attribute returns the column names of a DataFrame?", "columns", "rows", "values", "dtypes", "columns"),
  q("Which method identifies missing values in a DataFrame?", "isnull()", "iszero()", "empty()", "missing()", "isnull()"),
  q("Which method removes rows containing missing values by default?", "fillna()", "dropna()", "remove_null()", "replace()", "dropna()"),
  q("Which method replaces missing values with a specified value?", "dropna()", "fillna()", "reset_index()", "rename()", "fillna()"),
  q("Which method groups data based on one or more columns?", "sort_values()", "groupby()", "merge()", "concat()", "groupby()"),
  q("Which function combines DataFrames using matching key columns?", "pd.merge()", "pd.reshape()", "pd.sort()", "pd.filter()", "pd.merge()"),
  q("Which method provides summary statistics for numerical columns by default?", "head()", "describe()", "sample()", "count()", "describe()")
]);

addTopic("Data Scientist", "Data cleaning", [
  q("What is data cleaning?", "Creating new databases", "Identifying and correcting inaccurate, incomplete or inconsistent data", "Training a machine learning model", "Designing charts", "Identifying and correcting inaccurate, incomplete or inconsistent data"),
  q("What is a missing value?", "A value stored as zero", "An observation whose value is unavailable or unrecorded", "A duplicated row", "A negative number", "An observation whose value is unavailable or unrecorded"),
  q("Which approach can be used to handle missing numerical values?", "Always replace them with zero", "Impute them using an appropriate statistic such as the median", "Delete the entire dataset", "Convert all values to strings", "Impute them using an appropriate statistic such as the median"),
  q("What is a duplicate record?", "A record with a unique identifier", "A repeated record representing the same observation", "A record with missing values", "A record containing only numbers", "A repeated record representing the same observation"),
  q("Why should inconsistent date formats be standardized?", "To increase the number of records", "To support reliable parsing, comparison and analysis", "To remove all dates", "To convert dates into random values", "To support reliable parsing, comparison and analysis"),
  q("What is an outlier?", "A value that is unusually far from most observations", "The most frequent value", "A missing column", "A duplicate table", "A value that is unusually far from most observations"),
  q("Which method is commonly used to detect potential outliers using quartiles?", "IQR method", "One-hot encoding", "Min-max sorting", "String matching", "IQR method"),
  q("Why is it important to validate data types?", "To make every column a string", "To ensure values are represented appropriately for analysis", "To increase duplicate records", "To remove column names", "To ensure values are represented appropriately for analysis"),
  q("What is one-hot encoding used for?", "Removing numerical columns", "Representing categorical values as binary indicator columns", "Filling missing dates", "Detecting duplicate rows", "Representing categorical values as binary indicator columns"),
  q("Why should data cleaning decisions be documented?", "To make datasets larger", "To make transformations transparent and reproducible", "To avoid checking the results", "To hide missing values", "To make transformations transparent and reproducible")
]);

addTopic("Data Scientist", "Data visualization", [
  q("Which chart is commonly used to show trends over time?", "Pie chart", "Line chart", "Treemap", "Box plot", "Line chart"),
  q("Which chart is suitable for comparing values across categories?", "Bar chart", "Scatter plot", "Histogram", "Heatmap", "Bar chart"),
  q("Which chart shows the distribution of a numerical variable using bins?", "Pie chart", "Histogram", "Line chart", "Network graph", "Histogram"),
  q("Which chart helps visualize the relationship between two numerical variables?", "Pie chart", "Scatter plot", "Stacked bar chart", "Treemap", "Scatter plot"),
  q("What does a box plot commonly summarize?", "Only the mean", "Median, quartiles and potential outliers", "Only category names", "Time-series trends", "Median, quartiles and potential outliers"),
  q("What is the purpose of a chart legend?", "To calculate averages", "To explain the meaning of visual encodings or data series", "To remove outliers", "To sort the dataset", "To explain the meaning of visual encodings or data series"),
  q("Why should axes be labeled?", "To decorate the chart", "To clarify what quantities and units are represented", "To increase the number of data points", "To hide the scale", "To clarify what quantities and units are represented"),
  q("Which visualization is commonly used to display a correlation matrix?", "Heatmap", "Pie chart", "Area chart", "Funnel chart", "Heatmap"),
  q("What can a misleading truncated y-axis do in a bar chart?", "Improve data accuracy", "Exaggerate or distort apparent differences", "Remove missing values", "Normalize the dataset", "Exaggerate or distort apparent differences"),
  q("Which chart is useful for displaying parts of a whole across categories?", "Pie chart", "Scatter plot", "Line chart", "Histogram", "Pie chart")
]);

addTopic("Data Scientist", "Exploratory data analysis", [
  q("What is the primary purpose of exploratory data analysis (EDA)?", "To deploy a model", "To understand data structure, patterns and anomalies", "To create user interfaces", "To encrypt a database", "To understand data structure, patterns and anomalies"),
  q("Which method in Pandas provides column data types and non-null counts?", "head()", "info()", "sample()", "sort_values()", "info()"),
  q("Why calculate summary statistics during EDA?", "To understand central tendency and spread", "To automatically deploy models", "To remove every categorical column", "To generate passwords", "To understand central tendency and spread"),
  q("What can a correlation matrix help identify?", "Associations between numerical variables", "The exact cause of every outcome", "Missing file locations", "Database permissions", "Associations between numerical variables"),
  q("Why examine the distribution of a numerical feature?", "To understand its spread, skewness and possible outliers", "To rename the feature", "To convert it into a database", "To remove all observations", "To understand its spread, skewness and possible outliers"),
  q("What does a highly skewed distribution indicate?", "The data is perfectly symmetric", "The distribution has an asymmetric tail", "All values are identical", "The dataset has no numerical values", "The distribution has an asymmetric tail"),
  q("Why compare a target variable with individual features during EDA?", "To explore potential relationships with the target", "To guarantee model accuracy", "To delete the target variable", "To change the dataset format", "To explore potential relationships with the target"),
  q("What is data leakage in the context of model development?", "Using information during training that would not legitimately be available at prediction time", "Removing duplicate rows", "Splitting data into columns", "Visualizing a histogram", "Using information during training that would not legitimately be available at prediction time"),
  q("Why should train-test splitting be considered before certain preprocessing steps?", "To prevent information from the test set leaking into training transformations", "To increase the number of features", "To make every column categorical", "To avoid evaluating the model", "To prevent information from the test set leaking into training transformations"),
  q("What is a useful outcome of EDA?", "A better understanding of data quality and modeling considerations", "A guarantee that the model will be perfect", "An automatically selected production server", "A replacement for model evaluation", "A better understanding of data quality and modeling considerations")
]);


// ==========================================
// DATA SCIENTIST — SPECIALIZATION
// ==========================================

addTopic("Data Scientist", "Machine Learning", [
  q("What is supervised learning?", "Learning without any data", "Learning from labeled training data", "Learning only through rewards", "Learning without features", "Learning from labeled training data"),
  q("Which is an example of a classification problem?", "Predicting house prices", "Predicting whether an email is spam", "Estimating rainfall amount", "Predicting temperature", "Predicting whether an email is spam"),
  q("Which algorithm is commonly used for regression?", "Linear Regression", "K-Means", "Apriori", "DBSCAN", "Linear Regression"),
  q("What is clustering?", "Assigning observations to predefined labels", "Grouping similar observations without predefined labels", "Predicting continuous values", "Removing all features", "Grouping similar observations without predefined labels"),
  q("What is the purpose of a training dataset?", "To evaluate only final performance", "To fit the model and learn patterns", "To store application passwords", "To replace the target variable", "To fit the model and learn patterns"),
  q("What is overfitting?", "A model performs poorly on training and test data", "A model learns training data too closely and generalizes poorly", "A model has no parameters", "A model always predicts the mean", "A model learns training data too closely and generalizes poorly"),
  q("What is underfitting?", "A model is too simple to capture important patterns", "A model memorizes training examples", "A model has perfect test performance", "A model uses too many features", "A model is too simple to capture important patterns"),
  q("Which technique can help reduce overfitting?", "Increasing model complexity without limit", "Regularization", "Training on the test set", "Removing validation", "Regularization"),
  q("What is an unsupervised learning algorithm?", "Linear Regression", "Logistic Regression", "K-Means", "Decision Tree Classifier", "K-Means"),
  q("What is the main purpose of a validation dataset?", "To tune model choices and hyperparameters", "To permanently replace training data", "To store raw images", "To calculate database indexes", "To tune model choices and hyperparameters")
]);

addTopic("Data Scientist", "Model evaluation", [
  q("What does accuracy measure in classification?", "Correct predictions divided by total predictions", "False positives divided by all positives", "Correct positive predictions divided by predicted positives", "Errors divided by features", "Correct predictions divided by total predictions"),
  q("What is precision?", "True positives divided by all actual positives", "True positives divided by all predicted positives", "True negatives divided by all predictions", "Correct predictions divided by total predictions", "True positives divided by all predicted positives"),
  q("What is recall?", "True positives divided by all actual positives", "True positives divided by all predicted positives", "False positives divided by actual positives", "True negatives divided by all actual negatives", "True positives divided by all actual positives"),
  q("What does the F1-score combine?", "Accuracy and specificity", "Precision and recall", "Mean and median", "Bias and variance", "Precision and recall"),
  q("When is a confusion matrix useful?", "To inspect classification prediction outcomes", "To calculate database storage", "To normalize numerical features", "To visualize source code", "To inspect classification prediction outcomes"),
  q("What is mean squared error (MSE)?", "The average of absolute errors", "The average of squared prediction errors", "The percentage of correct classifications", "The square root of the mean error", "The average of squared prediction errors"),
  q("What does a lower MAE generally indicate?", "Larger average absolute prediction errors", "Smaller average absolute prediction errors", "More classification errors", "Higher feature correlation", "Smaller average absolute prediction errors"),
  q("Why should test data be kept separate from model training?", "To estimate performance on unseen data", "To increase training accuracy artificially", "To select the training labels", "To remove all model parameters", "To estimate performance on unseen data"),
  q("What is cross-validation?", "Evaluating a model across multiple train-validation splits", "Training on the test set repeatedly", "Removing all validation data", "Using only one observation", "Evaluating a model across multiple train-validation splits"),
  q("What does ROC-AUC measure?", "Area under the receiver operating characteristic curve", "Average of all feature values", "Number of model parameters", "Mean absolute prediction error", "Area under the receiver operating characteristic curve")
]);

addTopic("Data Scientist", "Feature engineering", [
  q("What is feature engineering?", "Creating or transforming input variables to improve model usefulness", "Deleting the target variable", "Deploying a database", "Writing application documentation", "Creating or transforming input variables to improve model usefulness"),
  q("What is one-hot encoding used for?", "Converting categorical values into binary indicator features", "Converting text into dates", "Removing numerical values", "Calculating standard deviation", "Converting categorical values into binary indicator features"),
  q("What does standardization typically do?", "Scales features to have mean 0 and standard deviation 1", "Scales all values between 0 and 1", "Removes all negative values", "Converts every value into an integer", "Scales features to have mean 0 and standard deviation 1"),
  q("What is min-max scaling?", "Transforming values to a specified range, commonly 0 to 1", "Converting values into text", "Removing all outliers", "Grouping data into clusters", "Transforming values to a specified range, commonly 0 to 1"),
  q("What is feature selection?", "Choosing relevant input features for a model", "Creating duplicate observations", "Increasing every feature value", "Replacing labels with random values", "Choosing relevant input features for a model"),
  q("Why might a date column be transformed into month and day-of-week features?", "To expose potentially useful calendar patterns", "To remove all temporal information", "To guarantee higher accuracy", "To convert dates into target labels", "To expose potentially useful calendar patterns"),
  q("What is a polynomial feature?", "A feature created using powers or interactions of existing features", "A feature that always contains text", "A feature with missing values only", "A feature used only for clustering", "A feature created using powers or interactions of existing features"),
  q("Why should feature scaling be fitted only on training data?", "To prevent information from validation or test data leaking into preprocessing", "To increase the number of test rows", "To remove the target variable", "To ensure all features are binary", "To prevent information from validation or test data leaking into preprocessing"),
  q("What is dimensionality reduction?", "Reducing the number of features while retaining useful information", "Increasing the number of observations", "Converting a dataset into a database", "Adding duplicate columns", "Reducing the number of features while retaining useful information"),
  q("What is data leakage during feature engineering?", "Using information unavailable at prediction time to create features", "Scaling features using training data", "Removing duplicate columns", "Creating a feature from a valid input", "Using information unavailable at prediction time to create features")
]);

addTopic("Data Scientist", "Scikit-learn", [
  q("Which Scikit-learn module contains common classification and regression algorithms?", "sklearn.model_selection", "sklearn.linear_model", "sklearn.preprocessing", "sklearn.metrics", "sklearn.linear_model"),
  q("Which function splits data into training and testing sets?", "train_test_split()", "split_dataset()", "divide_data()", "test_train()", "train_test_split()"),
  q("Which method trains a Scikit-learn estimator?", "transform()", "predict()", "fit()", "score_only()", "fit()"),
  q("Which method generates predictions from a fitted estimator?", "fit()", "predict()", "describe()", "encode()", "predict()"),
  q("Which Scikit-learn class implements logistic regression?", "LinearRegression", "LogisticRegression", "KMeans", "StandardScaler", "LogisticRegression"),
  q("Which class is commonly used to scale features to zero mean and unit variance?", "MinMaxScaler", "LabelEncoder", "StandardScaler", "OneHotEncoder", "StandardScaler"),
  q("Which utility helps combine preprocessing steps and an estimator into one workflow?", "Pipeline", "DataFrame", "Dictionary", "ArrayList", "Pipeline"),
  q("Which function can calculate classification accuracy?", "mean_squared_error()", "accuracy_score()", "r2_score()", "mean_absolute_error()", "accuracy_score()"),
  q("What does random_state help control in functions such as train_test_split()?", "The number of features", "The randomization for reproducible results", "The model's learning rate", "The dataset's data type", "The randomization for reproducible results"),
  q("Why use cross_val_score()?", "To evaluate an estimator across cross-validation splits", "To remove missing values", "To create database tables", "To deploy a model automatically", "To evaluate an estimator across cross-validation splits")
]);

// ==========================================
// FINAL VALIDATION AND CLEANUP
// ==========================================

// 1. Merge duplicate career/topic entries.
const uniqueTopics = new Map();

questionBank.forEach((item) => {
  const key = `${item.career}|||${item.topic}`;

  if (!uniqueTopics.has(key)) {
    uniqueTopics.set(key, {
      ...item,
      questions: [...item.questions]
    });
  } else {
    uniqueTopics.get(key).questions.push(...item.questions);
  }
});

// 2. Remove duplicate questions within each topic.
questionBank.length = 0;

uniqueTopics.forEach((item) => {
  const uniqueQuestions = new Map();

  item.questions.forEach((question) => {
    uniqueQuestions.set(question.question, question);
  });

  questionBank.push({
    ...item,
    questions: Array.from(uniqueQuestions.values())
  });
});

// 3. Validate every topic and question.
questionBank.forEach((item) => {
  if (!item.career || !item.topic) {
    throw new Error("A question bank entry is missing its career or topic.");
  }

  if (item.questions.length < 10) {
    throw new Error(
      `Not enough questions: ${item.career} - ${item.topic}`
    );
  }

  item.questions.forEach((question, index) => {
    if (!question.question || !Array.isArray(question.options)) {
      throw new Error(
        `Invalid question: ${item.career} - ${item.topic}, Question ${index + 1}`
      );
    }

    if (question.options.length !== 4) {
      throw new Error(
        `Expected 4 options: ${item.career} - ${item.topic}, Question ${index + 1}`
      );
    }

    if (new Set(question.options).size !== 4) {
      throw new Error(
        `Duplicate options: ${item.career} - ${item.topic}, Question ${index + 1}`
      );
    }

    if (!question.options.includes(question.answer)) {
      throw new Error(
        `Correct answer does not match an option: ${item.career} - ${item.topic}, Question ${index + 1}`
      );
    }
  });
});

// 4. Export the completed question bank.
export default questionBank;