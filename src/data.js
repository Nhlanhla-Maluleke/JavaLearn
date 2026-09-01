/* =========================================================
   DEFAULT LESSONS
========================================================= */

export const DEFAULT_LESSONS = [
  {
    id: 1,
    title: "Basics of Programming",
    reading: `* Learn the fundamental concepts of programming and how Java programs are structured.
* A *variable* is a named storage location that holds a value during program execution.
* Every Java variable has a type, a name, and a value.
* The type determines what kind of value can be stored and what operations can be performed.
* A variable must be declared before it can normally be used in code.
* The value stored in a variable can generally be changed by assigning a new value to it.
* A variable name should describe the data represented by the variable.
* A variable declaration specifies the variable's type and name using Type variableName;.
* Local variables must be assigned an initial value before Java allows them to be read.
* The assignment operator is =.
* Java provides several primitive data types for representing basic values.
* int is commonly used for ordinary integer calculations.
* double is commonly used for decimal calculations.
* boolean is used for logical conditions.
* char stores a single Unicode character rather than a complete String.`,
    video: "https://www.youtube.com/watch?v=aNNoRa667xw\nhttps://www.youtube.com/watch?v=xVQGUgcXSNA",
    examples: `// 1. First Program Basics
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java");
    }
}

// 2. Declaring and assigning variables
int age;
age = 20;

// 3. Float and boolean declaration
double price = 49.99;
boolean passed = true;

// 4. Multiple primitive declarations
int score;
double temperature;
char grade;
boolean complete;

// 5. Assignment update
int points = 75;
points = 80;

// 6. Expression assignment
int x = 10;
int y = 20;
int total = x + y;

// 7. Primitive variables initialization
int count = 10;
long population = 8000000L;
double average = 72.5;

// 8. Integer arithmetic
int a = 10;
int b = 3;
int sum = a + b;

// 9. Decimal arithmetic
double itemPrice = 19.95;
double quantity = 3;
double cost = itemPrice * quantity;

// 10. Boolean evaluation
boolean loggedIn = true;
if (loggedIn) {
    System.out.println("Active session");
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 2,
    title: "Selection",
    reading: `* Selection allows a program to make decisions using conditions such as if, else if, and else statements.
* Selection structures evaluate boolean expressions to choose which path of execution to follow.
* Without selection, programs execute every line sequentially without adapting to runtime conditions.
* The if statement executes a block of code only when its condition evaluates to true.
* If the condition is false, the code inside the block is skipped entirely.
* The if-else statement provides two alternative paths of execution.
* One block runs if the condition evaluates to true, and the alternative runs if false.
* Programs often require checking multiple conditions sequentially using else-if chains.
* Nesting if statements inside one another handles complex decision trees.
* Relational operators like ==, !=, <, >, <=, and >= create boolean comparison conditions.
* Logical operators like &&, ||, and ! combine or invert multiple selection conditions.
* Braces {} group multiple statements into a single executable block under an if branch.
* Without braces, an if statement normally controls only the single statement immediately following it.
* Java stops testing conditions in an else-if chain after the first true condition is met.
* Using clear conditional logic prevents bugs and makes branching control flows easy to maintain.`,
    video: "https://www.youtube.com/watch?v=cwPhMqH-IsE",
    examples: `// 1. Simple if statement
int score = 75;
if (score >= 50) {
    System.out.println("Pass");
}

// 2. if-else statement
int gradeScore = 40;
if (gradeScore >= 50) {
    System.out.println("Passed");
} else {
    System.out.println("Failed");
}

// 3. Else-if ladder
int marks = 82;
if (marks >= 75) {
    System.out.println("Distinction");
} else if (marks >= 50) {
    System.out.println("Pass");
} else {
    System.out.println("Fail");
}

// 4. Nested if statement
boolean isMember = true;
double purchaseAmount = 120.0;
if (isMember) {
    if (purchaseAmount > 100.0) {
        System.out.println("Discount applied!");
    }
}

// 5. Logical AND in selection
int age = 20;
boolean hasId = true;
if (age >= 18 && hasId) {
    System.out.println("Access granted");
}

// 6. Logical OR in selection
String day = "Saturday";
if (day.equals("Saturday") || day.equals("Sunday")) {
    System.out.println("Weekend!");
}

// 7. Compound statement block
int balance = 500;
if (balance > 200) {
    System.out.println("Valid balance.");
    System.out.println("You may proceed.");
}

// 8. Single-statement omission of braces
int temp = 30;
if (temp > 25) System.out.println("Warm day");

// 9. Switch case selection
int choice = 2;
switch (choice) {
    case 1: System.out.println("One"); break;
    case 2: System.out.println("Two"); break;
    default: System.out.println("Other");
}

// 10. Negation operator in check
boolean isClosed = false;
if (!isClosed) {
    System.out.println("Store is open!");
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 3,
    title: "Iteration",
    reading: `* Flow control repetition statements allow a program to repeat execution blocks using loops.
* The main categories of loops include while, do-while, and for loops.
* A while loop tests its boolean condition before executing its body.
* A while loop can execute zero or more times depending on initial condition values.
* Loop control variables must be properly initialized before loop evaluation.
* Loop control variables must be updated inside the loop to avoid infinite execution.
* A do-while loop executes its body once before testing its condition.
* A do-while loop guarantees that its body will execute at least once.
* A for loop combines initialization, condition testing, and updating in a single statement.
* A for loop is commonly used when the number of repetitions is controlled by a counter.
* Variables declared in a for loop initialization have a scope limited strictly to that loop.
* Nested loops place one loop inside another for multidimensional patterns or tables.
* The break statement immediately terminates the nearest enclosing loop.
* The continue statement skips the remainder of the current iteration and starts the next.
* Choosing the correct loop structure ensures clean, readable, and efficient iterative algorithms.`,
    video: "https://www.youtube.com/watch?v=IPkwAyMBMC4\nhttps://www.youtube.com/watch?v=X-xVpEg06aE",
    examples: `// 1. While loop counting
int count = 1;
while (count <= 3) {
    System.out.println(count);
    count++;
}

// 2. Do-while loop execution
int number = 1;
do {
    System.out.println("Num: " + number);
    number++;
} while (number <= 2);

// 3. For loop basic counter
for (int i = 0; i < 4; i++) {
    System.out.println("For index: " + i);
}

// 4. For loop variable scoping
for (int n = 1; n < 3; n++) {
    System.out.println("Scoped n: " + n);
}

// 5. Nested loops for matrix coordinates
for (int row = 1; row <= 2; row++) {
    for (int col = 1; col <= 2; col++) {
        System.out.println("R" + row + "C" + col);
    }
}

// 6. Break statement usage
for (int i = 0; i < 10; i++) {
    if (i == 3) {
        break;
    }
    System.out.println("Break test: " + i);
}

// 7. Continue statement usage
for (int i = 1; i <= 4; i++) {
    if (i == 2) {
        continue;
    }
    System.out.println("Continue test: " + i);
}

// 8. Accumulator pattern in loop
int total = 0;
for (int i = 1; i <= 3; i++) {
    total += i;
}
System.out.println("Total sum: " + total);

// 9. Array iteration pattern
int[] values = {10, 20, 30};
for (int idx = 0; idx < values.length; idx++) {
    System.out.println("Val: " + values[idx]);
}

// 10. Enhanced for loop syntax
for (int val : values) {
    System.out.println("Enhanced val: " + val);
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 4,
    title: "Strings",
    reading: `* Strings are objects in Java used to represent and manipulate sequences of characters.
* Unlike primitive types, Strings have built-in methods for efficient text analysis.
* Once a String object is created, its internal value is immutable and cannot be changed.
* Any operation modifying a string actually creates a brand-new String object in memory.
* Because Strings are reference types, using == compares memory addresses rather than contents.
* To accurately check if two strings have matching text, use the equals() method.
* The equalsIgnoreCase() method compares text content while ignoring uppercase and lowercase differences.
* The length() method returns the total number of characters contained in a string.
* The charAt(index) method retrieves a single character located at a specific index position.
* The substring(start, end) method extracts a specific portion of text from a larger string.
* The indexOf(substring) method locates the first position of a character or sub-string.
* String concatenation can be performed using the + operator or the concat() method.
* Converting text case can be achieved via toUpperCase() and toLowerCase() methods.
* The compareTo() method lexicographically compares two strings for sorting purposes.
* Proper String handling avoids common reference bugs and optimizes memory management.`,
    video: "https://www.youtube.com/watch?v=VElPtzsDEWU\nhttps://www.youtube.com/watch?v=Ml08Trm5a58",
    examples: `// 1. Creating and printing strings
String greeting = "Hello, Java Developer!";
System.out.println(greeting);

// 2. Checking string length
int length = greeting.length();
System.out.println("Length: " + length);

// 3. Content comparison vs reference equality
String text1 = "Java";
String text2 = new String("Java");
System.out.println(text1 == text2);       // false
System.out.println(text1.equals(text2)); // true

// 4. Extracting characters
String language = "Programming";
char firstChar = language.charAt(0);
System.out.println("First char: " + firstChar);

// 5. Substring extraction
String sub = language.substring(3, 7);
System.out.println("Substring: " + sub);

// 6. Case transformation
String title = "java programming";
System.out.println(title.toUpperCase());

// 7. Concatenation methods
String firstName = "Ada";
String lastName = "Lovelace";
String fullName = firstName.concat(" ").concat(lastName);
System.out.println(fullName);

// 8. Index searching
int idx = language.indexOf("gram");
System.out.println("Index found: " + idx);

// 9. Case-insensitive comparison
String s1 = "Hello";
String s2 = "hello";
System.out.println(s1.equalsIgnoreCase(s2)); // true

// 10. Lexicographical comparison
int comp = "Apple".compareTo("Banana");
System.out.println("Comparison value: " + comp);`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 5,
    title: "Functions",
    reading: `* Methods (functions) allow Java programs to organize reusable code into modular blocks.
* Modular functions reduce code redundancy and simplify complex problem solving.
* A method declaration includes access modifiers, return types, names, and parameters.
* If a method does not return any value, its return type is specified as void.
* Parameters act as local variables accepting input values called arguments.
* Java passes primitive parameter types by value into method scopes.
* Modifications to primitive parameters inside a method do not affect original variables.
* The return statement terminates method execution and sends output back to the caller.
* The data type returned must strictly match the return type in the method signature.
* Static methods can be invoked directly from within other static context blocks.
* Method overloading allows multiple methods to share names with unique parameter signatures.
* Local variables inside methods are hidden from external calling scopes.
* Clean functional design improves software readability and maintainability.
* Helper methods encapsulate repetitive arithmetic or text validation tasks cleanly.
* Well-structured method parameters establish clear boundaries for data flow.`,
    video: "https://www.youtube.com/watch?v=v5p_SUfi710\nhttps://www.youtube.com/watch?v=JKecvKiNX2I",
    examples: `// 1. Simple void method with no parameters
public static void displayWelcomeMessage() {
    System.out.println("Welcome to Java Functions!");
}

// 2. Method returning a primitive calculation value
public static int calculateSquare(int number) {
    return number * number;
}

// 3. Method with multiple parameters
public static String formatFullName(String first, String last) {
    return last + ", " + first;
}

// 4. Main execution caller block
public static void main(String[] args) {
    displayWelcomeMessage();
    int result = calculateSquare(5);
    System.out.println("Square: " + result);
}

// 5. Method handling boolean flags
public static boolean isEven(int n) {
    return n % 2 == 0;
}

// 6. Void method taking parameters
public static void printSum(int a, int b) {
    System.out.println("Sum is: " + (a + b));
}

// 7. Method overloading example
public static int add(int a, int b) {
    return a + b;
}

// 8. Overloaded method with doubles
public static double add(double a, double b) {
    return a + b;
}

// 9. Method returning double average
public static double getAverage(int[] arr) {
    int sum = 0;
    for(int val : arr) sum += val;
    return (double) sum / arr.length;
}

// 10. Utility method invocation wrapper
public static void runChecks() {
    printSum(10, 20);
    System.out.println("Is 4 even? " + isEven(4));
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 6,
    title: "Testing",
    reading: `* Testing helps programmers verify that software behaves correctly before deployment.
* Systematic test cases ensure code reliability and catch regression errors early.
* Unit tests focus on verifying small code units like individual methods in isolation.
* Testing frameworks use assertions to compare actual results with expected outcomes.
* If an assertion evaluates to false, test runners flag the test as failed.
* Test coverage metrics measure what proportion of code logic is executed by a suite.
* Boundary value testing checks edge cases like minimum and maximum limits.
* Automated testing allows rapid regression validation during continuous integration cycles.
* Manual execution prints help simulate simple console unit validation checks.
* Expected versus actual value checks form the foundation of assertion logic.
* Invalid input error handling must be explicitly verified through test cases.
* Comprehensive testing reduces production bugs and strengthens software resilience.
* Test suites document expected functional behavior for future developers.
* Writing testable modular code simplifies the debugging process significantly.
* Quality metrics guide developers toward unexecuted logic branches and error handlers.`,
    video: "https://www.youtube.com/watch?v=vZm0lHciFsQ\nhttps://www.youtube.com/watch?v=flpmSXVTqBI",
    examples: `// 1. Basic addition unit test simulation
public class TestRunner {
    public static int add(int a, int b) {
        return a + b;
    }

    public static void testAdd() {
        int expected = 15;
        int actual = add(10, 5);
        if (actual == expected) {
            System.out.println("Test Passed: add()");
        } else {
            System.out.println("Test Failed: add()");
        }
    }
}

// 2. Score range validation function
public static boolean validateScore(int score) {
    return score >= 0 && score <= 100;
}

// 3. Testing boundary valid inputs
public static void testValidScore() {
    boolean res = validateScore(50);
    if(res) System.out.println("Score validation passed.");
}

// 4. Testing boundary invalid inputs
public static void testInvalidScore() {
    boolean res = validateScore(150);
    if(!res) System.out.println("Out of bounds correctly caught.");
}

// 5. String length test assertion
public static void testStringLength() {
    String text = "Java";
    if(text.length() == 4) System.out.println("Length check passed.");
}

// 6. Null check assertion utility
public static void testNotNull(Object obj) {
    if(obj != null) System.out.println("Object is not null.");
}

// 7. Division accuracy test block
public static void testDivision() {
    double result = 10.0 / 4.0;
    if(result == 2.5) System.out.println("Division test passed.");
}

// 8. Array bounds verification test
public static void testArraySize() {
    int[] arr = new int[5];
    if(arr.length == 5) System.out.println("Array size verified.");
}

// 9. Boolean flag test logic
public static void testFlagState() {
    boolean status = true;
    if(status) System.out.println("Flag status check passed.");
}

// 10. Main test execution suite runner
public static void main(String[] args) {
    TestRunner.testAdd();
    testValidScore();
    testInvalidScore();
    testStringLength();
    testDivision();
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 7,
    title: "Arrays",
    reading: `* An array is useful when a program needs to store multiple values of the same type.
* In Java, an array is a special kind of object with a fixed length once created.
* The type shared by all elements in an array is called its base type.
* Array declarations specify base types followed by square brackets and variable names.
* The new operator creates the array object instance in system memory.
* Java array index positions always begin at zero (0).
* For an array of length N, valid indices range from 0 to N - 1.
* Attempting to access an index outside valid bounds throws an ArrayIndexOutOfBoundsException.
* The length field provides the exact number of elements stored in an array.
* Computed indices inside loop counters allow systematic batch element processing.
* Array initializer syntax supplies default elements during variable declaration.
* Primitive numeric array elements automatically initialize to zero (0).
* Reference type elements default to null references upon creation.
* Arrays can be passed as arguments into methods or returned from functions.
* Two-dimensional arrays represent tables using rows and columns via nested indices.`,
    video: "https://www.youtube.com/watch?v=9dr2mHYYoug\nhttps://www.youtube.com/watch?v=ah5bAnGpmKY",
    examples: `// 1. Array declaration and creation
double[] score = new double[5];

// 2. Assigning values by index
score[0] = 90.0;
score[1] = 85.5;

// 3. Array initializer syntax
int[] scores = {80, 75, 90, 65, 88};

// 4. Accessing array length property
System.out.println("Length: " + scores.length);

// 5. Looping through array elements
for (int index = 0; index < scores.length; index++) {
    System.out.println("Element: " + scores[index]);
}

// 6. Finding the maximum value
int max = scores[0];
for (int i = 1; i < scores.length; i++) {
    if (scores[i] > max) max = scores[i];
}
System.out.println("Max score: " + max);

// 7. Summing array elements accumulator
int sum = 0;
for (int val : scores) {
    sum += val;
}
System.out.println("Sum total: " + sum);

// 8. Different base types declaration
char[] letters = {'A', 'B', 'C'};
String[] names = {"Java", "Python", "C++"};

// 9. Passing array to method
public static int getArraySum(int[] arr) {
    int total = 0;
    for(int x : arr) total += x;
    return total;
}

// 10. Two-dimensional array grid creation
int[][] matrix = new int[2][2];
matrix[0][0] = 1;
matrix[1][1] = 9;`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
];

/* =========================================================
   DEFAULT EXERCISES
========================================================= */

export const DEFAULT_EXERCISES = [
  // SECTION 1: Basics of Programming
  {
    id: 1,
    sectionId: 1,
    title: "Quiz",
    type: "quiz",
    description: "Test your understanding with multiple-choice questions.",
    xp: 25,
    hint: "Read the question carefully and remember basic Java concepts.",
    question: "Which method is used to print text to the console in Java?",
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
    type: "quiz",
    description: "Decide whether statements about Java basics are true or false.",
    xp: 25,
    hint: "Think about whether the statement follows standard Java compilation rules.",
    question: "Java source code files must always end with the .java extension.",
    answers: ["True", "False"],
    correctAnswer: 0,
  },
  {
    id: 3,
    sectionId: 1,
    title: "Fill in the Blank",
    type: "fillBlank",
    description: "Complete the missing part of the Java code below.",
    xp: 25,
    hint: "This is the standard method used to print a line of text.",
    code: `System.out.____("Hello Java");`,
    answer: "println",
  },
  {
    id: 4,
    sectionId: 1,
    title: "Identify the Error",
    type: "fillBlank",
    description: "Find and correct errors in Java code.",
    xp: 25,
    hint: "Check class capitalization rules in Java keywords (must be 4 characters).",
    code: `public class main {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}`,
    answer: "Main",
  },

  // SECTION 2: Selection
  {
    id: 5,
    sectionId: 2,
    title: "Quiz",
    type: "quiz",
    description: "Test your understanding with multiple-choice questions.",
    xp: 25,
    hint: "Java's && and || operators use short-circuit evaluation.",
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
    type: "quiz",
    description: "Decide whether statements about if/else selection are true or false.",
    xp: 25,
    hint: "Remember that an else block is optional.",
    question: "An else block is strictly required whenever you use an if statement.",
    answers: ["True", "False"],
    correctAnswer: 1,
  },
  {
    id: 7,
    sectionId: 2,
    title: "Fill in the Blank",
    type: "fillBlank",
    description: "Complete the missing part of the Java code below.",
    xp: 25,
    hint: "This keyword introduces the alternative fallback branch.",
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
    type: "fillBlank",
    description: "Find and correct errors in Java selection code.",
    xp: 25,
    hint: "Check comparison operators versus assignment operators.",
    code: `int x = 10;
if (x = 10) {
    System.out.println("Equal");
}`,
    answer: "==  ",
  },

  // SECTION 3: Iteration
  {
    id: 9,
    sectionId: 3,
    title: "Quiz",
    type: "quiz",
    description: "Test your understanding with multiple-choice questions.",
    xp: 25,
    hint: "The continue statement skips straight to the next loop iteration.",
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
    type: "quiz",
    description: "Decide whether statements about loops are true or false.",
    xp: 25,
    hint: "Think about loop body guarantees.",
    question: "A do-while loop guarantees that its body will execute at least once.",
    answers: ["True", "False"],
    correctAnswer: 0,
  },
  {
    id: 11,
    sectionId: 3,
    title: "Fill in the Blank",
    type: "fillBlank",
    description: "Complete the missing part of the Java code below.",
    xp: 25,
    hint: "This keyword starts a loop with initialization, condition, and update sections.",
    code: `____ (int i = 0; i < 10; i++) {
    System.out.println(i);
}`,
    answer: "for",
  },
  {
    id: 12,
    sectionId: 3,
    title: "Identify the Error",
    type: "fillBlank",
    description: "Find and correct errors in Java loop code.",
    xp: 25,
    hint: "Check loop update direction parameters.",
    code: `for (int i = 0; i < 5; i--) {
    System.out.println(i);
}`,
    answer: "i++ ",
  },

  // SECTION 4: Strings
  {
    id: 13,
    sectionId: 4,
    title: "Quiz",
    type: "quiz",
    description: "Test your understanding with multiple-choice questions.",
    xp: 25,
    hint: "== compares object references, while .equals() compares text content.",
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
    type: "quiz",
    description: "Decide whether statements about Strings are true or false.",
    xp: 25,
    hint: "Remember that String instances are immutable.",
    question: "Java Strings are mutable, meaning their character contents can be modified directly after creation.",
    answers: ["True", "False"],
    correctAnswer: 1,
  },
  {
    id: 15,
    sectionId: 4,
    title: "Fill in the Blank",
    type: "fillBlank",
    description: "Complete the missing part of the Java code below.",
    xp: 25,
    hint: "This method returns how many characters are in a String.",
    code: `String name = "Java";
System.out.println(name.____());`,
    answer: "length",
  },
  {
    id: 16,
    sectionId: 4,
    title: "Identify the Error",
    type: "fillBlank",
    description: "Find and correct errors in Java String code.",
    xp: 25,
    hint: "Check how string contents should be compared.",
    code: `String str = "Hello";
if (str == "Hello") {
    System.out.println("Match");
}`,
    answer: ".eq ",
  },

  // SECTION 5: Functions
  {
    id: 17,
    sectionId: 5,
    title: "Quiz",
    type: "quiz",
    description: "Test your understanding with multiple-choice questions.",
    xp: 25,
    hint: "Java passes primitive parameters by value.",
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
    type: "quiz",
    description: "Decide whether statements about methods are true or false.",
    xp: 25,
    hint: "Void methods do not return values.",
    question: "A method with a void return type can use a return statement to send a value back to the caller.",
    answers: ["True", "False"],
    correctAnswer: 1,
  },
  {
    id: 19,
    sectionId: 5,
    title: "Fill in the Blank",
    type: "fillBlank",
    description: "Complete the missing part of the Java code below.",
    xp: 25,
    hint: "This keyword sends a computed value back to the caller.",
    code: `public static int add(int a, int b) {
    ____ a + b;
}`,
    answer: "return",
  },
  {
    id: 20,
    sectionId: 5,
    title: "Identify the Error",
    type: "fillBlank",
    description: "Find and correct errors in Java method code.",
    xp: 25,
    hint: "Check return types versus returned values.",
    code: `public static int getNumber() {
    System.out.println(5);
}`,
    answer: "void",
  },

  // SECTION 6: Testing
  {
    id: 21,
    sectionId: 6,
    title: "Quiz",
    type: "quiz",
    description: "Test your understanding with multiple-choice questions.",
    xp: 25,
    hint: "Statement coverage guarantees execution of every statement at least once.",
    question: "A test suite executes every statement in a program but still misses a bug that only appears when two specific inputs are combined. What does this illustrate?",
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
    type: "quiz",
    description: "Decide whether statements about testing are true or false.",
    xp: 25,
    hint: "Coverage does not imply absolute bug freedom.",
    question: "Achieving 100% statement coverage guarantees that a program is completely free of all logic bugs.",
    answers: ["True", "False"],
    correctAnswer: 1,
  },
  {
    id: 23,
    sectionId: 6,
    title: "Fill in the Blank",
    type: "fillBlank",
    description: "Complete the missing part of the Java code below.",
    xp: 25,
    hint: "This word indicates a successful test outcome.",
    code: `if (result == 15) {
    System.out.println("Test ____");
}`,
    answer: "passed",
  },
  {
    id: 24,
    sectionId: 6,
    title: "Identify the Error",
    type: "fillBlank",
    description: "Find and correct errors in Java test code.",
    xp: 25,
    hint: "Check comparison operator syntax.",
    code: `int result = 10;
if (result = 15) {
    System.out.println("Match");
}`,
    answer: "==  ",
  },

  // SECTION 7: Arrays
  {
    id: 25,
    sectionId: 7,
    title: "Quiz",
    type: "quiz",
    description: "Test your understanding with multiple-choice questions.",
    xp: 25,
    hint: "An array of length 5 has valid indices 0 through 4.",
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
    type: "quiz",
    description: "Decide whether statements about arrays are true or false.",
    xp: 25,
    hint: "Remember that Java indices start at index 0.",
    question: "The valid indices for an array of length N range from 1 to N inclusive.",
    answers: ["True", "False"],
    correctAnswer: 1,
  },
  {
    id: 27,
    sectionId: 7,
    title: "Fill in the Blank",
    type: "fillBlank",
    description: "Complete the missing part of the Java code below.",
    xp: 25,
    hint: "This field tells you how many elements an array holds.",
    code: `int[] numbers = {10, 20, 30};

int total = numbers.____;`,
    answer: "length",
  },
  {
    id: 28,
    sectionId: 7,
    title: "Identify the Error",
    type: "fillBlank",
    description: "Find and correct errors in Java array code.",
    xp: 25,
    hint: "Check boundary limits on array size declarations.",
    code: `int[] values = new int[5];
values[5] = 10;`,
    answer: "< 5 ",
  },
];

export const MIN_PASSWORD_LENGTH = 8;
export const MAX_USERNAME_LENGTH = 15;