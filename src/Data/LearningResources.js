
const learningResources = {
    "Computer and programming fundamentals": {
        description: "Understand how computers work and how programs are created.",
        resources: [
            {
                title: "Introduction to Programming",
                type: "Tutorial",
                url: "https://www.geeksforgeeks.org/introduction-to-programming-languages/",
                purpose: "Understand programming concepts and how instructions are given to a computer."
            }
        ]
    },

    "Choose one programming language": {
        description: "Select one programming language to begin your programming journey.",
        options: [
            {
                name: "Java",
                description: "Popular for enterprise applications and backend development."
            },
            {
                name: "Python",
                description: "Beginner-friendly and widely used in automation, data and AI."
            },
            {
                name: "JavaScript",
                description: "Used for web development on both frontend and backend."
            }
        ]
    },

    "Variables and data types": {
        description: "Learn how variables store information and how different data types represent values.",
        languageSpecific: {
            Java: [
                {
                    title: "Java Variables",
                    type: "Documentation",
                    url: "https://dev.java/learn/language-basics/variables/",
                    purpose: "Understand variable declaration, initialization and data types."
                }
            ],
            Python: [
                {
                    title: "Python Tutorial",
                    type: "Documentation",
                    url: "https://docs.python.org/3/tutorial/introduction.html",
                    purpose: "Understand numbers, strings and variable assignments."
                }
            ],
            JavaScript: [
                {
                    title: "JavaScript Variables",
                    type: "Documentation",
                    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables",
                    purpose: "Learn var, let, const and JavaScript data types."
                }
            ]
        }
    },

    "Conditions and loops": {
        description: "Control program execution using conditional statements and loops.",
        languageSpecific: {
            Java: [
                {
                    title: "Java Control Flow",
                    type: "Documentation",
                    url: "https://dev.java/learn/language-basics/controlling-flow/",
                    purpose: "Learn conditional statements and looping constructs."
                }
            ],
            Python: [
                {
                    title: "Python Control Flow",
                    type: "Documentation",
                    url: "https://docs.python.org/3/tutorial/controlflow.html",
                    purpose: "Learn if statements, for loops and while loops."
                }
            ],
            JavaScript: [
                {
                    title: "JavaScript Control Flow",
                    type: "Documentation",
                    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
                    purpose: "Learn conditions, loops and control flow."
                }
            ]
        }
    },

    "Functions or methods": {
        description: "Understand reusable blocks of code and how to organize program logic.",
        languageSpecific: {
            Java: [
                {
                    title: "Java Methods",
                    type: "Documentation",
                    url: "https://dev.java/learn/methods/",
                    purpose: "Learn method declaration, parameters and return values."
                }
            ],
            Python: [
                {
                    title: "Python Functions",
                    type: "Documentation",
                    url: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
                    purpose: "Learn how to define and call functions."
                }
            ],
            JavaScript: [
                {
                    title: "JavaScript Functions",
                    type: "Documentation",
                    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions",
                    purpose: "Understand function declarations, parameters and return values."
                }
            ]
        }
    },

    "Arrays and strings": {
        description: "Learn how to store and manipulate collections of data and text.",
        languageSpecific: {
            Java: [
                {
                    title: "Java Arrays",
                    type: "Documentation",
                    url: "https://dev.java/learn/language-basics/arrays/",
                    purpose: "Understand array declaration, initialization and access."
                }
            ],
            Python: [
                {
                    title: "Python Data Structures",
                    type: "Documentation",
                    url: "https://docs.python.org/3/tutorial/datastructures.html",
                    purpose: "Learn lists and common collection operations."
                }
            ],
            JavaScript: [
                {
                    title: "JavaScript Arrays",
                    type: "Documentation",
                    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections",
                    purpose: "Learn arrays and common array operations."
                }
            ]
        }
    },

    "Basic problem solving": {
        description: "Develop logical thinking and learn to solve programming problems.",
        resources: [
            {
                title: "HackerRank Practice",
                type: "Practice",
                url: "https://www.hackerrank.com/domains/algorithms",
                purpose: "Practise programming logic and problem solving."
            },
            {
                title: "GeeksforGeeks Practice",
                type: "Practice",
                url: "https://www.geeksforgeeks.org/explore",
                purpose: "Solve beginner-friendly coding problems."
            }
        ]
    },

    "Object-Oriented Programming": {
        description: "Learn classes, objects and the principles of object-oriented programming.",
        languageSpecific: {
            Java: [
                {
                    title: "Java Object-Oriented Programming",
                    type: "Documentation",
                    url: "https://dev.java/learn/classes-objects/",
                    purpose: "Learn classes, objects and object-oriented concepts."
                }
            ],
            Python: [
                {
                    title: "Python Classes",
                    type: "Documentation",
                    url: "https://docs.python.org/3/tutorial/classes.html",
                    purpose: "Understand classes, objects and inheritance."
                }
            ],
            JavaScript: [
                {
                    title: "JavaScript Classes",
                    type: "Documentation",
                    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes",
                    purpose: "Learn class syntax, constructors and inheritance."
                }
            ]
        }
    },

    "Data Structures": {
        description: "Understand how data is organized and stored efficiently.",
        resources: [
            {
                title: "GeeksforGeeks Data Structures",
                type: "Tutorial",
                url: "https://www.geeksforgeeks.org/data-structures/",
                purpose: "Learn arrays, linked lists, stacks, queues, trees and other data structures."
            }
        ]
    },

    "Algorithms": {
        description: "Learn systematic approaches to solving computational problems.",
        resources: [
            {
                title: "GeeksforGeeks Algorithms",
                type: "Tutorial",
                url: "https://www.geeksforgeeks.org/fundamentals-of-algorithms/",
                purpose: "Understand searching, sorting and algorithmic techniques."
            }
        ]
    },

    "SQL and databases": {
        description: "Learn how to store, retrieve and manage application data.",
        resources: [
            {
                title: "SQL Tutorial",
                type: "Tutorial",
                url: "https://www.w3schools.com/sql/",
                purpose: "Practise SQL queries and database operations."
            }
        ]
    },

    "Git and GitHub": {
        description: "Learn version control and how developers collaborate on projects.",
        resources: [
            {
                title: "Git Documentation",
                type: "Documentation",
                url: "https://git-scm.com/doc",
                purpose: "Learn Git commands, commits, branches and version control."
            },
            {
                title: "GitHub Skills",
                type: "Practice",
                url: "https://skills.github.com/",
                purpose: "Practise using GitHub through interactive exercises."
            }
        ]
    },

    "Basic networking": {
        description: "Understand how computers communicate over networks.",
        resources: [
            {
                title: "MDN Networking",
                type: "Documentation",
                url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
                purpose: "Understand web communication and HTTP fundamentals."
            }
        ]
    },

    "HTTP and APIs": {
        description: "Learn how applications communicate and exchange information.",
        resources: [
            {
                title: "MDN HTTP Overview",
                type: "Documentation",
                url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
                purpose: "Understand HTTP requests, responses and methods."
            }
        ]
    },

    "Learn the relevant framework or platform": {
        description: "Explore frameworks and platforms related to your chosen development area.",
        resources: [
            {
                title: "MDN Web Development",
                type: "Documentation",
                url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
                purpose: "Explore frontend web development technologies."
            }
        ]
    },

    "Build real-world applications": {
        description: "Apply your programming knowledge by building practical applications.",
        resources: [
            {
                title: "Frontend Mentor",
                type: "Practice",
                url: "https://www.frontendmentor.io/",
                purpose: "Practise building real-world frontend projects."
            }
        ]
    },

    "Learn testing": {
        description: "Understand how to test applications and identify errors.",
        resources: [
            {
                title: "MDN Testing",
                type: "Documentation",
                url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Testing",
                purpose: "Explore web application testing."
            }
        ]
    },

    "Learn deployment": {
        description: "Learn how to make applications available to users.",
        resources: [
            {
                title: "Vercel Documentation",
                type: "Documentation",
                url: "https://vercel.com/docs",
                purpose: "Learn how to deploy web applications."
            }
        ]
    }
};

export default learningResources;
