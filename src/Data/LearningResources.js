
const sharedResources = {
    "Computer and programming fundamentals": {
        description: "Understand how computers work, what programming is, and how software is developed.",
        resources: [
            {
                title: "Introduction to Programming",
                type: "Tutorial",
                url: "https://www.geeksforgeeks.org/introduction-to-programming-languages/",
                purpose: "Understand programming concepts and how programs are written."
            },
            {
                title: "How Computers Work",
                type: "Video",
                url: "https://www.youtube.com/watch?v=QZwneRb-zqA",
                purpose: "Learn the basic working of computers, hardware and software."
            }
        ]
    },

    "Choose one programming language": {
        description: "Choose one language to begin your programming journey. You can select Java, Python or JavaScript.",
        options: [
            {
                name: "Java",
                description: "A popular object-oriented language used in enterprise and backend development."
            },
            {
                name: "Python",
                description: "A beginner-friendly language used in software development, automation and AI."
            },
            {
                name: "JavaScript",
                description: "A language used to build interactive websites and full-stack applications."
            }
        ]
    },

    "Variables and data types": {
        description: "Learn how to store information using variables and understand different data types.",
        languageSpecific: {
            Java: [
                {
                    title: "Java Variables and Data Types",
                    type: "Tutorial",
                    url: "https://www.w3schools.com/java/java_variables.asp",
                    purpose: "Learn variable declaration, data types and how values are stored."
                },
                {
                    title: "Java Data Types",
                    type: "Official Documentation",
                    url: "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html",
                    purpose: "Understand Java's primitive and reference data types."
                }
            ],
            Python: [
                {
                    title: "Python Variables",
                    type: "Tutorial",
                    url: "https://www.w3schools.com/python/python_variables.asp",
                    purpose: "Learn how to create variables and assign values."
                },
                {
                    title: "Python Built-in Types",
                    type: "Official Documentation",
                    url: "https://docs.python.org/3/library/stdtypes.html",
                    purpose: "Understand Python's built-in data types."
                }
            ],
            JavaScript: [
                {
                    title: "JavaScript Variables",
                    type: "Tutorial",
                    url: "https://javascript.info/variables",
                    purpose: "Understand let, const and variable declarations."
                },
                {
                    title: "JavaScript Data Types",
                    type: "Tutorial",
                    url: "https://javascript.info/types",
                    purpose: "Learn primitive and object data types in JavaScript."
                }
            ]
        }
    },

    "Conditions and loops": {
        description: "Learn decision-making and repetition using conditional statements and loops.",
        languageSpecific: {
            Java: [
                {
                    title: "Java Control Flow Statements",
                    type: "Official Tutorial",
                    url: "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flow.html",
                    purpose: "Learn if-else, switch and looping statements."
                }
            ],
            Python: [
                {
                    title: "Python Conditions",
                    type: "Tutorial",
                    url: "https://www.w3schools.com/python/python_conditions.asp",
                    purpose: "Learn if, elif and else statements."
                },
                {
                    title: "Python While and For Loops",
                    type: "Official Tutorial",
                    url: "https://docs.python.org/3/tutorial/controlflow.html",
                    purpose: "Understand loops and control flow."
                }
            ],
            JavaScript: [
                {
                    title: "Conditional Statements",
                    type: "Tutorial",
                    url: "https://javascript.info/ifelse",
                    purpose: "Learn conditional branching."
                },
                {
                    title: "Loops",
                    type: "Tutorial",
                    url: "https://javascript.info/while-for",
                    purpose: "Understand while, for and other looping structures."
                }
            ]
        }
    },

    "Functions or methods": {
        description: "Learn how to divide programs into reusable blocks of code.",
        languageSpecific: {
            Java: [
                {
                    title: "Defining Methods in Java",
                    type: "Official Tutorial",
                    url: "https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html",
                    purpose: "Understand method declaration, parameters and return values."
                }
            ],
            Python: [
                {
                    title: "Python Functions",
                    type: "Official Tutorial",
                    url: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
                    purpose: "Learn how to define and call functions."
                }
            ],
            JavaScript: [
                {
                    title: "JavaScript Functions",
                    type: "Tutorial",
                    url: "https://javascript.info/function-basics",
                    purpose: "Understand function declarations, parameters and return values."
                }
            ]
        }
    },

    "Arrays and strings": {
        description: "Learn how to store, access and manipulate collections of values and text.",
        languageSpecific: {
            Java: [
                {
                    title: "Java Arrays",
                    type: "Official Tutorial",
                    url: "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html",
                    purpose: "Learn array creation, indexing and traversal."
                },
                {
                    title: "Java String Class",
                    type: "Official Documentation",
                    url: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html",
                    purpose: "Explore Java string operations and methods."
                }
            ],
            Python: [
                {
                    title: "Python Lists",
                    type: "Official Tutorial",
                    url: "https://docs.python.org/3/tutorial/introduction.html#lists",
                    purpose: "Understand lists, indexing and list operations."
                },
                {
                    title: "Python String Methods",
                    type: "Official Documentation",
                    url: "https://docs.python.org/3/library/stdtypes.html#string-methods",
                    purpose: "Learn common string operations."
                }
            ],
            JavaScript: [
                {
                    title: "JavaScript Arrays",
                    type: "Tutorial",
                    url: "https://javascript.info/array",
                    purpose: "Learn array creation, indexing and array methods."
                },
                {
                    title: "JavaScript Strings",
                    type: "Tutorial",
                    url: "https://javascript.info/string",
                    purpose: "Understand string manipulation and common methods."
                }
            ]
        }
    },

    "Basic problem solving": {
        description: "Apply programming fundamentals to solve simple logical and coding problems.",
        resources: [
            {
                title: "HackerRank Problem Solving",
                type: "Practice Platform",
                url: "https://www.hackerrank.com/domains/algorithms",
                purpose: "Practice beginner-friendly programming and problem-solving challenges."
            },
            {
                title: "GeeksforGeeks Practice",
                type: "Practice Platform",
                url: "https://www.geeksforgeeks.org/explore",
                purpose: "Solve coding problems and improve logical thinking."
            }
        ]
    },

    "Object-Oriented Programming": {
        description: "Understand object-oriented programming concepts and how they help organize software.",
        languageSpecific: {
            Java: [
                {
                    title: "Object-Oriented Programming Concepts",
                    type: "Official Tutorial",
                    url: "https://docs.oracle.com/javase/tutorial/java/concepts/",
                    purpose: "Learn classes, objects, inheritance, polymorphism and abstraction."
                }
            ],
            Python: [
                {
                    title: "Python Classes",
                    type: "Official Tutorial",
                    url: "https://docs.python.org/3/tutorial/classes.html",
                    purpose: "Understand classes, objects, inheritance and methods."
                }
            ],
            JavaScript: [
                {
                    title: "JavaScript Classes",
                    type: "Tutorial",
                    url: "https://javascript.info/class",
                    purpose: "Learn classes, constructors and inheritance in JavaScript."
                }
            ]
        }
    },

    "Data Structures": {
        description: "Learn how data is organized and stored for efficient access and modification.",
        resources: [
            {
                title: "Data Structures",
                type: "Tutorial",
                url: "https://www.geeksforgeeks.org/data-structures/",
                purpose: "Explore arrays, linked lists, stacks, queues, trees and graphs."
            },
            {
                title: "Visualizing Data Structures",
                type: "Interactive Tool",
                url: "https://visualgo.net/en",
                purpose: "Understand how common data structures work through visualizations."
            }
        ]
    },

    "Algorithms": {
        description: "Understand common algorithms and learn how to analyze their efficiency.",
        resources: [
            {
                title: "Algorithms",
                type: "Tutorial",
                url: "https://www.geeksforgeeks.org/fundamentals-of-algorithms/",
                purpose: "Learn searching, sorting, recursion and other algorithmic techniques."
            },
            {
                title: "Big-O Cheat Sheet",
                type: "Reference",
                url: "https://www.bigocheatsheet.com/",
                purpose: "Compare the time and space complexity of common algorithms."
            }
        ]
    },

    "SQL and databases": {
        description: "Learn how applications store, retrieve and manage structured data.",
        resources: [
            {
                title: "SQL Tutorial",
                type: "Tutorial",
                url: "https://www.w3schools.com/sql/",
                purpose: "Learn SQL queries, filtering, sorting and joins."
            },
            {
                title: "PostgreSQL Tutorial",
                type: "Official Tutorial",
                url: "https://www.postgresql.org/docs/current/tutorial.html",
                purpose: "Understand relational database concepts using PostgreSQL."
            }
        ]
    },

    "Git and GitHub": {
        description: "Learn version control and how developers collaborate on software projects.",
        resources: [
            {
                title: "Git Handbook",
                type: "Guide",
                url: "https://docs.github.com/en/get-started/using-git/about-git",
                purpose: "Understand Git and its role in software development."
            },
            {
                title: "GitHub Skills",
                type: "Interactive Practice",
                url: "https://skills.github.com/",
                purpose: "Practice repositories, commits, branches and collaboration."
            }
        ]
    },

    "Basic networking": {
        description: "Understand how computers communicate and exchange information over networks.",
        resources: [
            {
                title: "Computer Networking",
                type: "Tutorial",
                url: "https://www.geeksforgeeks.org/computer-network-tutorials/",
                purpose: "Learn IP addresses, protocols, DNS and networking fundamentals."
            },
            {
                title: "How the Internet Works",
                type: "Guide",
                url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work",
                purpose: "Understand the basic architecture of the internet."
            }
        ]
    },

    "HTTP and APIs": {
        description: "Learn how applications communicate through HTTP and exchange data using APIs.",
        resources: [
            {
                title: "An Overview of HTTP",
                type: "Guide",
                url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
                purpose: "Understand HTTP requests, responses, methods and status codes."
            },
            {
                title: "Introduction to Web APIs",
                type: "Guide",
                url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction",
                purpose: "Learn how web applications interact with APIs."
            }
        ]
    },

    "Choose a development area": {
        description: "Explore different software development areas and choose one that interests you.",
        optionsLabel: "Choose a Development Area",
        options: [
            {
                name: "Frontend Development",
                description: "Build the user interfaces people interact with."
            },
            {
                name: "Backend Development",
                description: "Build server-side logic, APIs and application services."
            },
            {
                name: "Full Stack Development",
                description: "Work on both frontend and backend applications."
            },
            {
                name: "Mobile Development",
                description: "Build applications for mobile devices."
            },
            {
                name: "Data and AI",
                description: "Work with data processing, analytics and intelligent systems."
            },
            {
                name: "Cloud and DevOps",
                description: "Build, deploy and manage software infrastructure."
            }
        ]
    },

    "Learn the relevant framework or platform": {
        description: "Explore frameworks and platforms used to build production-ready applications.",
        resources: [
            {
                title: "React Documentation",
                type: "Official Documentation",
                url: "https://react.dev/learn",
                purpose: "Learn component-based frontend development."
            },
            {
                title: "Node.js Documentation",
                type: "Official Documentation",
                url: "https://nodejs.org/en/learn",
                purpose: "Understand server-side JavaScript development."
            },
            {
                title: "Spring Boot",
                type: "Official Documentation",
                url: "https://spring.io/projects/spring-boot",
                purpose: "Explore Java-based backend application development."
            },
            {
                title: "Django Documentation",
                type: "Official Documentation",
                url: "https://docs.djangoproject.com/en/stable/",
                purpose: "Explore Python web application development."
            }
        ]
    },

    "Build real-world applications": {
        description: "Apply your knowledge by developing complete applications that solve practical problems.",
        resources: [
            {
                title: "The Odin Project",
                type: "Project-Based Curriculum",
                url: "https://www.theodinproject.com/",
                purpose: "Learn web development through practical projects."
            },
            {
                title: "Frontend Mentor",
                type: "Project Practice",
                url: "https://www.frontendmentor.io/",
                purpose: "Build frontend projects using real-world design challenges."
            },
            {
                title: "GitHub Explore",
                type: "Project Inspiration",
                url: "https://github.com/explore",
                purpose: "Explore open-source projects and learn how developers structure applications."
            }
        ]
    },

    "Learn testing": {
        description: "Understand how to test software and identify errors before applications reach users.",
        resources: [
            {
                title: "Testing JavaScript",
                type: "Guide",
                url: "https://testing-library.com/docs/",
                purpose: "Learn testing principles and tools for JavaScript applications."
            },
            {
                title: "Jest Documentation",
                type: "Official Documentation",
                url: "https://jestjs.io/docs/getting-started",
                purpose: "Learn JavaScript testing with Jest."
            },
            {
                title: "Postman Learning Center",
                type: "Learning Resource",
                url: "https://learning.postman.com/",
                purpose: "Learn how to test and validate APIs."
            }
        ]
    },

    "Learn deployment": {
        description: "Learn how to make applications available to users through hosting and deployment.",
        resources: [
            {
                title: "Vercel Documentation",
                type: "Official Documentation",
                url: "https://vercel.com/docs",
                purpose: "Learn how to deploy frontend applications."
            },
            {
                title: "Render Documentation",
                type: "Official Documentation",
                url: "https://render.com/docs",
                purpose: "Learn how to deploy web services and backend applications."
            },
            {
                title: "GitHub Pages",
                type: "Official Documentation",
                url: "https://docs.github.com/en/pages",
                purpose: "Understand how to host static websites."
            }
        ]
    },

    "System Design": {
        description: "Learn how to design software systems that meet functional and non-functional requirements.",
        resources: [
            {
                title: "System Design Primer",
                type: "Learning Guide",
                url: "https://github.com/donnemartin/system-design-primer",
                purpose: "Explore system design concepts, scalability and architecture."
            },
            {
                title: "System Design Basics",
                type: "Tutorial",
                url: "https://www.geeksforgeeks.org/system-design-tutorial/",
                purpose: "Understand fundamental system design concepts."
            }
        ]
    },

    "Cloud fundamentals": {
        description: "Understand cloud computing, its service models and how applications use cloud infrastructure.",
        resources: [
            {
                title: "AWS Cloud Essentials",
                type: "Learning Resource",
                url: "https://aws.amazon.com/getting-started/",
                purpose: "Explore cloud computing and common AWS services."
            },
            {
                title: "Microsoft Azure Fundamentals",
                type: "Learning Path",
                url: "https://learn.microsoft.com/en-us/training/paths/azure-fundamentals-describe-cloud-concepts/",
                purpose: "Learn cloud concepts, service types and deployment models."
            }
        ]
    },

    "Application security": {
        description: "Understand common application vulnerabilities and learn secure development practices.",
        resources: [
            {
                title: "OWASP Top 10",
                type: "Security Guide",
                url: "https://owasp.org/www-project-top-ten/",
                purpose: "Learn about common web application security risks."
            },
            {
                title: "PortSwigger Web Security Academy",
                type: "Interactive Learning",
                url: "https://portswigger.net/web-security",
                purpose: "Practice understanding and identifying web security vulnerabilities."
            }
        ]
    },

    "Performance optimization": {
        description: "Learn how to improve application speed, responsiveness and resource usage.",
        resources: [
            {
                title: "Web Performance",
                type: "Guide",
                url: "https://web.dev/learn/performance",
                purpose: "Learn techniques for improving web application performance."
            },
            {
                title: "Chrome DevTools Performance",
                type: "Official Guide",
                url: "https://developer.chrome.com/docs/devtools/performance/overview",
                purpose: "Learn to analyze and diagnose performance problems."
            }
        ]
    },

    "Scalable architecture": {
        description: "Understand architectural approaches that help applications handle increasing users and workloads.",
        resources: [
            {
                title: "AWS Well-Architected Framework",
                type: "Architecture Guide",
                url: "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html",
                purpose: "Explore reliability, security, performance and cost considerations."
            },
            {
                title: "Microservices Architecture",
                type: "Guide",
                url: "https://microservices.io/",
                purpose: "Understand microservices and distributed application architecture."
            }
        ]
    },

    "Introduction to Java and JVM": {
        description: "Understand Java, its features, the JVM, JDK, JRE and how Java programs are compiled and executed.",
        resources: [
            {
                title: "Getting Started with Java",
                type: "Official Tutorial",
                url: "https://dev.java/learn/first-steps/first-java-code/getting-started/",
                purpose: "Understand Java basics and how Java programs are compiled and executed."
            },
            {
                title: "Java Technology Overview",
                type: "Official Tutorial",
                url: "https://docs.oracle.com/javase/tutorial/getStarted/intro/overview.html",
                purpose: "Learn about Java technology, platform independence and the JVM."
            }
        ]
    },

    "Installing JDK and setting up an IDE": {
        description: "Learn how to install the Java Development Kit and configure an environment for Java programming.",
        resources: [
            {
                title: "OpenJDK Downloads",
                type: "Official Download",
                url: "https://jdk.java.net/",
                purpose: "Download and install the Java Development Kit."
            },
            {
                title: "Getting Started with Java",
                type: "Official Guide",
                url: "https://dev.java/learn/getting-started/",
                purpose: "Learn how to set up Java and run your first program."
            },
            {
                title: "IntelliJ IDEA",
                type: "Development Tool",
                url: "https://www.jetbrains.com/idea/",
                purpose: "Explore an IDE for writing, running and debugging Java programs."
            }
        ]
    },

    "Java program structure": {
        description: "Understand the structure of a Java program, including classes, the main method, statements and compilation.",
        resources: [
            {
                title: "Java First Steps",
                type: "Official Tutorial",
                url: "https://docs.oracle.com/javase/tutorial/getStarted/application/",
                purpose: "Understand the structure and execution of a basic Java application."
            },
            {
                title: "Getting Started with Java",
                type: "Official Tutorial",
                url: "https://dev.java/learn/first-steps/first-java-code/getting-started/",
                purpose: "Write and execute your first Java program."
            }
        ]
    },

    "Operators and expressions": {
        description: "Learn arithmetic, relational, logical, assignment and unary operators in Java.",
        resources: [
            {
                title: "Java Operators",
                type: "Official Tutorial",
                url: "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html",
                purpose: "Understand different Java operators and how expressions are evaluated."
            },
            {
                title: "Java Language Basics",
                type: "Official Learning Resource",
                url: "https://dev.java/learn/language-basics/",
                purpose: "Explore Java syntax, expressions and operators."
            }
        ]
    },

    "Conditional statements": {
        description: "Learn how to control program execution using if, if-else, nested conditions and switch statements.",
        resources: [
            {
                title: "The if-then and if-then-else Statements",
                type: "Official Tutorial",
                url: "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/if.html",
                purpose: "Understand conditional execution and decision-making."
            },
            {
                title: "Java Language Basics",
                type: "Official Learning Resource",
                url: "https://dev.java/learn/language-basics/",
                purpose: "Learn Java control flow and conditional statements."
            }
        ]
    },

    "Loops": {
        description: "Learn how to repeat instructions using for, while, do-while and enhanced for loops.",
        resources: [
            {
                title: "The for, while and do-while Statements",
                type: "Official Tutorial",
                url: "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/while.html",
                purpose: "Understand different looping structures in Java."
            },
            {
                title: "Branching Statements",
                type: "Official Tutorial",
                url: "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/branch.html",
                purpose: "Learn break and continue statements."
            }
        ]
    },

    "Methods and parameters": {
        description: "Understand how to create reusable methods, pass parameters, return values and use method overloading.",
        resources: [
            {
                title: "Defining Methods in Java",
                type: "Official Tutorial",
                url: "https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html",
                purpose: "Learn method declaration, parameters, return types and method calls."
            },
            {
                title: "Java Methods",
                type: "Official Learning Resource",
                url: "https://dev.java/learn/",
                purpose: "Explore Java programming concepts and method fundamentals."
            }
        ]
    },
};

const learningResources = {
    "Software Engineer": {
        "Computer and programming fundamentals": sharedResources["Computer and programming fundamentals"],
        "Choose one programming language": sharedResources["Choose one programming language"],
        "Variables and data types": sharedResources["Variables and data types"],
        "Conditions and loops": sharedResources["Conditions and loops"],
        "Functions or methods": sharedResources["Functions or methods"],
        "Arrays and strings": sharedResources["Arrays and strings"],
        "Basic problem solving": sharedResources["Basic problem solving"],

        "Object-Oriented Programming": sharedResources["Object-Oriented Programming"],
        "Data Structures": sharedResources["Data Structures"],
        "Algorithms": sharedResources["Algorithms"],
        "SQL and databases": sharedResources["SQL and databases"],
        "Git and GitHub": sharedResources["Git and GitHub"],
        "Basic networking": sharedResources["Basic networking"],
        "HTTP and APIs": sharedResources["HTTP and APIs"],

        "Choose a development area": sharedResources["Choose a development area"],
        "Learn the relevant framework or platform": sharedResources["Learn the relevant framework or platform"],
        "Build real-world applications": sharedResources["Build real-world applications"],
        "Learn testing": sharedResources["Learn testing"],
        "Learn deployment": sharedResources["Learn deployment"],

        "System Design": sharedResources["System Design"],
        "Cloud fundamentals": sharedResources["Cloud fundamentals"],
        "Application security": sharedResources["Application security"],
        "Performance optimization": sharedResources["Performance optimization"],
        "Scalable architecture": sharedResources["Scalable architecture"]
        },

    "Java Developer": {
        "Introduction to Java and JVM":
            sharedResources["Introduction to Java and JVM"],

        "Installing JDK and setting up an IDE":
            sharedResources["Installing JDK and setting up an IDE"],

        "Java program structure":
            sharedResources["Java program structure"],

        "Variables and data types": {
            description: sharedResources["Variables and data types"].description,
            resources: sharedResources["Variables and data types"].languageSpecific.Java
        },

        "Operators and expressions":
            sharedResources["Operators and expressions"],

        "Conditional statements":
            sharedResources["Conditional statements"],

        "Loops":
            sharedResources["Loops"],

        "Methods and parameters":
            sharedResources["Methods and parameters"],

        "Arrays and strings": {
            description: sharedResources["Arrays and strings"].description,
            resources: sharedResources["Arrays and strings"].languageSpecific.Java
        }
    },

    ...sharedResources
};

export default learningResources;