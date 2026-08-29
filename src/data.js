/* =========================================================
   DEFAULT LESSONS
========================================================= */

export const DEFAULT_LESSONS = [
  {
    id: 1,
    title: "Basics of Programming",
    reading:
      "Learn the fundamental concepts of programming and how Java programs are structured.",
    video: "",
    examples: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java");
    }
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 2,
    title: "Selection",
    reading:
      "Selection allows a program to make decisions using conditions such as if, else if and else.",
    video: "",
    examples: `int score = 75;

if (score >= 50) {
    System.out.println("Pass");
} else {
    System.out.println("Fail");
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 3,
    title: "Iteration",
    reading:
      "Iteration allows a program to repeat instructions using loops such as for, while and do-while.",
    video: "",
    examples: `for (int i = 0; i < 10; i++) {
    System.out.println(i);
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 4,
    title: "Strings",
    reading:
      "Strings are used to store sequences of characters in Java.",
    video: "",
    examples: `String name = "Java";
System.out.println(name);
System.out.println(name.length());`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 5,
    title: "Functions",
    reading:
      "Methods allow Java programs to organise reusable pieces of code.",
    video: "",
    examples: `public static int add(int a, int b) {
    return a + b;
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 6,
    title: "Testing",
    reading:
      "Testing helps programmers verify that their programs behave as expected.",
    video: "",
    examples: `int result = 10 + 5;

if (result == 15) {
    System.out.println("Test passed");
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 7,
    title: "Arrays",
    reading:
      "Arrays allow Java programs to store multiple values of the same type.",
    video: "",
    examples: `int[] numbers = {10, 20, 30, 40};
System.out.println(numbers[0]);`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
];

/* =========================================================
   DEFAULT EXERCISES
========================================================= */

export const DEFAULT_EXERCISES = [
  {
    id: 1,
    sectionId: 1,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "Read the question carefully and remember the basic Java concepts covered in this lesson.",
    question:
      "Which method is used to print text to the console in Java?",
    answers: [
      "System.out.println()",
      "console.log()",
      "print.console()",
      "System.printText()",
    ],
    correctAnswer: 0,
  },
  {
    id: 2,
    sectionId: 1,
    title: "True or False",
    type: "standard",
    description:
      "Decide whether statements about Java basics are true or false.",
    xp: 20,
    hint:
      "Think about whether the statement follows the Java rules you learned in the lesson.",
  },
  {
    id: 3,
    sectionId: 1,
    title: "Fill in the Blank",
    type: "fillBlank",
    description:
      "Complete the missing part of the Java code below.",
    xp: 30,
    hint:
      "This is the method used to print a line of text followed by a new line.",
    code: `System.out.____("Hello Java");`,
    answer: "println",
  },
  {
    id: 4,
    sectionId: 1,
    title: "Identify the Error",
    type: "standard",
    description:
      "Find and correct errors in Java code.",
    xp: 30,
    hint:
      "Check the code carefully for syntax errors, incorrect keywords, missing symbols and incorrect variable usage.",
  },

  {
    id: 5,
    sectionId: 2,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "Java's && and || operators are short-circuit operators.",
    question: `What does the following code print?

int x = 0;

if (x != 0 && (10 / x) > 1) {
    System.out.println("yes");
} else {
    System.out.println("no");
}`,
    answers: [
      "yes",
      "no",
      "ArithmeticException is thrown",
      "Compilation error",
    ],
    correctAnswer: 1,
  },
  {
    id: 6,
    sectionId: 2,
    title: "True or False",
    type: "standard",
    description:
      "Decide whether statements about if/else selection are true or false.",
    xp: 20,
    hint:
      "Remember that an if/else chain only ever runs one of its branches.",
  },
  {
    id: 7,
    sectionId: 2,
    title: "Fill in the Blank",
    type: "fillBlank",
    description:
      "Complete the missing part of the Java code below.",
    xp: 30,
    hint:
      "This keyword introduces the branch that runs when the if condition is false.",
    code: `if (score >= 50) {
    System.out.println("Pass");
} ____ {
    System.out.println("Fail");
}`,
    answer: "else",
  },
  {
    id: 8,
    sectionId: 2,
    title: "Identify the Error",
    type: "standard",
    description:
      "Find and correct errors in Java selection code.",
    xp: 30,
    hint:
      "Look closely at the condition syntax and the placement of curly braces.",
  },

  {
    id: 9,
    sectionId: 3,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "The continue statement skips straight to the next loop iteration.",
    question: `What is the value of total after this loop runs?

int total = 0;

for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0) continue;
    total += i;
}

System.out.println(total);`,
    answers: [
      "9",
      "15",
      "6",
      "Compilation error",
    ],
    correctAnswer: 0,
  },
  {
    id: 10,
    sectionId: 3,
    title: "True or False",
    type: "standard",
    description:
      "Decide whether statements about loops are true or false.",
    xp: 20,
    hint:
      "Think about how many times the loop body actually runs.",
  },
  {
    id: 11,
    sectionId: 3,
    title: "Fill in the Blank",
    type: "fillBlank",
    description:
      "Complete the missing part of the Java code below.",
    xp: 30,
    hint:
      "This keyword starts a loop that has an initialiser, condition and update.",
    code: `____ (int i = 0; i < 10; i++) {
    System.out.println(i);
}`,
    answer: "for",
  },
  {
    id: 12,
    sectionId: 3,
    title: "Identify the Error",
    type: "standard",
    description:
      "Find and correct errors in Java loop code.",
    xp: 30,
    hint:
      "Check the loop's initialiser, condition and update statement carefully.",
  },

  {
    id: 13,
    sectionId: 4,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "== compares object references, while .equals() compares String contents.",
    question: `What does this code print?

String a = "java";
String b = new String("java");

System.out.println(a == b);
System.out.println(a.equals(b));`,
    answers: [
      "true then true",
      "false then true",
      "false then false",
      "true then false",
    ],
    correctAnswer: 1,
  },
  {
    id: 14,
    sectionId: 4,
    title: "True or False",
    type: "standard",
    description:
      "Decide whether statements about Strings are true or false.",
    xp: 20,
    hint:
      "Remember that Strings in Java are immutable once created.",
  },
  {
    id: 15,
    sectionId: 4,
    title: "Fill in the Blank",
    type: "fillBlank",
    description:
      "Complete the missing part of the Java code below.",
    xp: 30,
    hint:
      "This method returns how many characters are in a String.",
    code: `String name = "Java";
System.out.println(name.____());`,
    answer: "length",
  },
  {
    id: 16,
    sectionId: 4,
    title: "Identify the Error",
    type: "standard",
    description:
      "Find and correct errors in Java String code.",
    xp: 30,
    hint:
      "Check whether Strings are being compared correctly.",
  },

  {
    id: 17,
    sectionId: 5,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "Java passes primitive parameters by value.",
    question: `What is printed by main() after calling update()?

public static void update(int x) {
    x = x + 10;
}

public static void main(String[] args) {
    int num = 5;
    update(num);
    System.out.println(num);
}`,
    answers: [
      "5",
      "15",
      "10",
      "Compilation error",
    ],
    correctAnswer: 0,
  },
  {
    id: 18,
    sectionId: 5,
    title: "True or False",
    type: "standard",
    description:
      "Decide whether statements about methods are true or false.",
    xp: 20,
    hint:
      "Think about what a method needs in its signature to send a value back.",
  },
  {
    id: 19,
    sectionId: 5,
    title: "Fill in the Blank",
    type: "fillBlank",
    description:
      "Complete the missing part of the Java code below.",
    xp: 30,
    hint:
      "This keyword sends a value back to whatever called the method.",
    code: `public static int add(int a, int b) {
    ____ a + b;
}`,
    answer: "return",
  },
  {
    id: 20,
    sectionId: 5,
    title: "Identify the Error",
    type: "standard",
    description:
      "Find and correct errors in Java method code.",
    xp: 30,
    hint:
      "Check the method's return type against what it actually returns.",
  },

  {
    id: 21,
    sectionId: 6,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "Statement coverage guarantees every statement has run at least once.",
    question:
      "A test suite executes every statement in a program but still misses a bug that only appears when two specific inputs are combined. What does this illustrate?",
    answers: [
      "The test suite is complete but not correct",
      "The test suite achieves full statement coverage but is not exhaustive",
      "The program contains a syntax error",
      "The test suite is redundant and should be reduced",
    ],
    correctAnswer: 1,
  },
  {
    id: 22,
    sectionId: 6,
    title: "True or False",
    type: "standard",
    description:
      "Decide whether statements about testing are true or false.",
    xp: 20,
    hint:
      "Think about the difference between a test passing and a program actually being correct.",
  },
  {
    id: 23,
    sectionId: 6,
    title: "Fill in the Blank",
    type: "fillBlank",
    description:
      "Complete the missing part of the Java code below.",
    xp: 30,
    hint:
      "This is the word that should appear when the test's expected result matches the actual result.",
    code: `if (result == 15) {
    System.out.println("Test ____");
}`,
    answer: "passed",
  },
  {
    id: 24,
    sectionId: 6,
    title: "Identify the Error",
    type: "standard",
    description:
      "Find and correct errors in Java test code.",
    xp: 30,
    hint:
      "Check the comparison being used and whether the expected value is correct.",
  },

  {
    id: 25,
    sectionId: 7,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "An array of length 5 has valid indices 0 through 4.",
    question: `What happens when this code runs?

int[] numbers = new int[5];

numbers[5] = 10;

System.out.println(numbers[5]);`,
    answers: [
      "It prints 10",
      "It prints 0",
      "ArrayIndexOutOfBoundsException is thrown",
      "Compilation error",
    ],
    correctAnswer: 2,
  },
  {
    id: 26,
    sectionId: 7,
    title: "True or False",
    type: "standard",
    description:
      "Decide whether statements about arrays are true or false.",
    xp: 20,
    hint:
      "Remember that array indices in Java start at 0.",
  },
  {
    id: 27,
    sectionId: 7,
    title: "Fill in the Blank",
    type: "fillBlank",
    description:
      "Complete the missing part of the Java code below.",
    xp: 30,
    hint:
      "This field tells you how many elements an array holds.",
    code: `int[] numbers = {10, 20, 30};

int total = numbers.____;`,
    answer: "length",
  },
  {
    id: 28,
    sectionId: 7,
    title: "Identify the Error",
    type: "standard",
    description:
      "Find and correct errors in Java array code.",
    xp: 30,
    hint:
      "Check the array's declared size against the indices being used.",
  },
];

export const MIN_PASSWORD_LENGTH = 4;
export const MAX_USERNAME_LENGTH = 15;
