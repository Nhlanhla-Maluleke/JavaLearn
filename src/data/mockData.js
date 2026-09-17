// Stand-in for calls to the Spring Boot backend.

export const currentStudent = {
  id: 'stu-104',
  name: 'Nhlanhla M.',
  initials: 'NM',
  totalXP: 0,
};

export const leaderboard = [
  { rank: 1, name: 'Thandiwe K.', initials: 'TK', xp: 1180 },
  { rank: 2, name: 'Sam R.', initials: 'SR', xp: 960 },
  { rank: 3, name: 'Nhlanhla M.', initials: 'NM', xp: 0, isCurrentUser: true },
];

// --- Auth ----------------------------------------------------------------
export const mockUsers = [
  { id: 'stu-104', username: 'student1', password: 'student123', role: 'student', name: 'Nhlanhla M.', initials: 'NM' },
  { id: 'lec-11',  username: 'prof_java', password: 'lecturer123', role: 'lecturer', name: 'Dr. Naidoo', initials: 'DN' },
  { id: 'adm-01',  username: 'admin_sys', password: 'admin123', role: 'admin', name: 'Priya Govender', initials: 'PG' },
];

// --- Lecturer ------------------------------------------------------------
export const currentLecturer = {
  id: 'lec-11',
  name: 'Dr. Naidoo',
  initials: 'DN',
  department: 'Computer Science',
};

export const classProgress = [
  { id: 'stu-101', name: 'Thandiwe K.', initials: 'TK', world: 'World 2: Control Flow',       percent: 92, xp: 1180, lastActive: '1h ago'  },
  { id: 'stu-104', name: 'Nhlanhla M.', initials: 'NM', world: 'World 2: Control Flow',       percent: 61, xp: 640,  lastActive: 'Just now' },
  { id: 'stu-107', name: 'Kagiso P.',   initials: 'KP', world: 'World 1: Java Foundations',   percent: 12, xp: 120,  lastActive: '4d ago'   },
];

// --- Content library -----------------------------------------------------
// Lessons are keyed by world title (must match `World ${n}: ${name}` from
// worldsData.js). Each world gets: reading → example → video so the
// Content tab always flows theory → see it → watch it.
export const contentLibrary = [
  // ── Worlds (lecturer-created containers) ─────────────────────────────
  { id: 'c-w1', kind: 'world', title: 'World 1: Java Foundations', status: 'published', updatedAt: '2 weeks ago' },
  { id: 'c-w2', kind: 'world', title: 'World 2: Control Flow',     status: 'published', updatedAt: '1 week ago'  },
  { id: 'c-w3', kind: 'world', title: 'World 3: Loops & Arrays',   status: 'published', updatedAt: '3 days ago'  },

  // ── World 1 lessons ───────────────────────────────────────────────────
  {
    id: 'c-l1-reading',
    kind: 'lesson', lessonType: 'reading',
    world: 'World 1: Java Foundations',
    title: 'Variables & Primitive Types',
    status: 'published', updatedAt: '2 weeks ago',
    body: `Java is a statically typed language — every value you store must have a declared type. There are four primitive types you will use constantly:

int
Stores whole numbers with no decimal part.
  int age = 21;
  int score = -5;

double
Stores numbers with a decimal part (double-precision floating point).
  double price = 9.99;
  double pi = 3.14159;

boolean
Stores exactly two values: true or false. Nothing else.
  boolean passed = true;
  boolean isLoggedIn = false;

String
Stores a sequence of characters. Note the capital S — String is a class, not a primitive.
  String name = "Nhlanhla";
  String greeting = "Hello, World!";

Declaration rules
  • Type always comes before the variable name.
  • Every statement ends with a semicolon ;
  • Variable names are case-sensitive: age and Age are different variables.
  • Use camelCase for multi-word names: firstName, totalScore.`,
  },
  {
    id: 'c-l1-example',
    kind: 'lesson', lessonType: 'example',
    world: 'World 1: Java Foundations',
    title: 'Declaring and Using Variables',
    status: 'published', updatedAt: '2 weeks ago',
    body: [
      {
        content: `int age = 21;
double price = 9.99;
boolean passed = true;
String name = "Nhlanhla";

System.out.println(name);   // Nhlanhla
System.out.println(age);    // 21`,
        explanation: 'Each line declares a variable: type on the left, name in the middle, value on the right. System.out.println() prints the value of a variable to the console. The // starts an inline comment that Java ignores at runtime.',
      },
      {
        content: `int a = 10;
int b = 3;
int sum  = a + b;   // 13
int diff = a - b;   // 7
int prod = a * b;   // 30
int quot = a / b;   // 3  (integer division — no remainder)

System.out.println("Sum: " + sum);`,
        explanation: 'Once declared, variables can be used in arithmetic expressions. Notice that integer division drops the remainder — 10 / 3 gives 3, not 3.33. If you need the decimal part, use double instead of int.',
      },
    ],
  },
  {
    id: 'c-l1-video',
    kind: 'lesson', lessonType: 'video',
    world: 'World 1: Java Foundations',
    title: 'Java Variables — Video Walkthrough',
    status: 'published', updatedAt: '2 weeks ago',
    body: 'https://www.youtube.com/watch?v=eIrMbAQSU34',
  },

    // ── Pre-loaded quests — lecturer editable ───────────────────────────
  {
    id: 'c-q1',
    kind: 'quest',
    title: 'Print a Greeting',
    description: 'Complete the program so it prints exactly: Hello, Java!',
    template: `public class Greeter {\n    public static void ___(String[] args) {\n        System.out.println("___, ___!");\n    }\n}`,
    answer:   `public class Greeter {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}`,
    blanks: ['main', 'Hello', 'Java'],
    xp: 20, status: 'published', updatedAt: '1 day ago',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    expiresAt:   new Date(Date.now() + 22 * 60 * 60 * 1000).toISOString(),
    world: 'World 1: Java Foundations',
  },
  {
    id: 'c-q2',
    kind: 'quest',
    title: 'Sum Two Numbers',
    description: 'Declare two int variables, add them together, and print the result.',
    template: `int a = ___;\nint b = ___;\nint sum = a ___ b;\nSystem.out.println(___);\n// Expected output: 15`,
    answer:   `int a = 10;\nint b = 5;\nint sum = a + b;\nSystem.out.println(sum);\n// Expected output: 15`,
    blanks: ['10', '5', '+', 'sum'],
    xp: 20, status: 'published', updatedAt: '1 day ago',
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    expiresAt:   new Date(Date.now() + 19 * 60 * 60 * 1000).toISOString(),
    world: 'World 1: Java Foundations',
  },

  // ── World 2 lessons ───────────────────────────────────────────────────
  {
    id: 'c-l2-reading',
    kind: 'lesson', lessonType: 'reading',
    world: 'World 2: Control Flow',
    title: 'if / else and Comparison Operators',
    status: 'published', updatedAt: '10 days ago',
    body: `Programs make decisions using if statements. The code inside the braces only runs when the condition evaluates to true.

Basic structure
  if (condition) {
      // runs when condition is true
  } else {
      // runs when condition is false
  }

Comparison operators
  ==    equal to            score == 100
  !=    not equal to        name != "guest"
  >     greater than        age > 18
  <     less than           price < 50.0
  >=    greater or equal    score >= 50
  <=    less or equal       count <= 10

Common mistake
  = is assignment: score = 100 stores 100 into score.
  == is comparison: score == 100 asks "is score equal to 100?"
  Using = inside a condition is a compile error in Java.

Chaining decisions with else if
  if (score >= 90) {
      grade = "A";
  } else if (score >= 75) {
      grade = "B";
  } else if (score >= 50) {
      grade = "C";
  } else {
      grade = "F";
  }

Java checks each condition from top to bottom and runs only the first matching block.`,
  },
  {
    id: 'c-l2-example',
    kind: 'lesson', lessonType: 'example',
    world: 'World 2: Control Flow',
    title: 'if / else in Practice',
    status: 'published', updatedAt: '10 days ago',
    body: [
      {
        content: `int score = 72;

if (score >= 50) {
    System.out.println("Pass");
} else {
    System.out.println("Fail");
}
// Output: Pass`,
        explanation: 'Java evaluates score >= 50, which is true (72 is greater than 50), so it runs the first block and prints "Pass". The else block is skipped entirely.',
      },
      {
        content: `int hour = 14;
String greeting;

if (hour < 12) {
    greeting = "Good morning";
} else if (hour < 18) {
    greeting = "Good afternoon";
} else {
    greeting = "Good evening";
}

System.out.println(greeting);
// Output: Good afternoon`,
        explanation: 'hour < 12 is false (14 is not less than 12), so Java moves to the next condition. hour < 18 is true (14 is less than 18), so greeting is set to "Good afternoon" and the remaining else block is skipped.',
      },
    ],
  },
  {
    id: 'c-l2-video',
    kind: 'lesson', lessonType: 'video',
    world: 'World 2: Control Flow',
    title: 'Java if/else — Video Walkthrough',
    status: 'published', updatedAt: '10 days ago',
    body: 'https://www.youtube.com/watch?v=MY03bt_0JQI',
  },

  // ── World 3 lessons ───────────────────────────────────────────────────
  {
    id: 'c-l3-reading',
    kind: 'lesson', lessonType: 'reading',
    world: 'World 3: Loops & Arrays',
    title: 'Loops and Arrays',
    status: 'published', updatedAt: '3 days ago',
    body: `Loops let you repeat a block of code without copying it. Arrays let you store multiple values of the same type in a single variable.

The for loop
  for (initialise; condition; update) {
      // body — runs while condition is true
  }

Example: print 0 through 4
  for (int i = 0; i < 5; i++) {
      System.out.println(i);
  }

  • int i = 0   — create a counter starting at zero
  • i < 5       — keep looping while i is less than 5
  • i++          — add 1 to i after each iteration

Arrays
  // Declare an array of 3 ints
  int[] scores = {85, 92, 78};

  // Access by index (first index is always 0)
  System.out.println(scores[0]);  // 85
  System.out.println(scores[2]);  // 78

  // Length property
  System.out.println(scores.length);  // 3

Looping over an array
  for (int i = 0; i < scores.length; i++) {
      System.out.println(scores[i]);
  }

The most common bug: off-by-one
  Using <= instead of < in the condition is the classic off-by-one error. If the array has 3 elements (indices 0, 1, 2), then i <= scores.length lets i reach 3 — which doesn't exist and throws an ArrayIndexOutOfBoundsException.`,
  },
  {
    id: 'c-l3-example',
    kind: 'lesson', lessonType: 'example',
    world: 'World 3: Loops & Arrays',
    title: 'Working with Loops and Arrays',
    status: 'published', updatedAt: '3 days ago',
    body: [
      {
        content: `int[] marks = {70, 85, 60, 90, 75};
int total = 0;

for (int i = 0; i < marks.length; i++) {
    total = total + marks[i];
}

double average = (double) total / marks.length;
System.out.println("Average: " + average);
// Output: Average: 76.0`,
        explanation: 'The loop visits each element of marks one by one, adding it to total. After the loop, total holds the sum of all five marks (380). Dividing by marks.length (5) gives the average. The (double) cast ensures we get a decimal result rather than integer division.',
      },
      {
        content: `int[] arr = {5, 3, 8, 1, 4};

// Bubble sort — largest values bubble to the right each pass
for (int i = 0; i < arr.length - 1; i++) {
    for (int j = 0; j < arr.length - 1 - i; j++) {
        if (arr[j] > arr[j + 1]) {
            int temp  = arr[j];
            arr[j]    = arr[j + 1];
            arr[j + 1] = temp;
        }
    }
}
// arr is now {1, 3, 4, 5, 8}`,
        explanation: 'Each pass through the outer loop guarantees the largest remaining unsorted value reaches its final position. The inner loop shrinks by one each pass (arr.length - 1 - i) because the rightmost i elements are already sorted. The temp variable is the standard three-step swap.',
      },
    ],
  },
  {
    id: 'c-l3-video',
    kind: 'lesson', lessonType: 'video',
    world: 'World 3: Loops & Arrays',
    title: 'Java Loops & Arrays — Video Walkthrough',
    status: 'published', updatedAt: '3 days ago',
    body: 'https://www.youtube.com/watch?v=eXCC6_qRRok',
  },

  // ── Exercises (lecturer-authored question sets) ───────────────────────
  { id: 'c-q1', kind: 'exercises', world: 'World 2: Control Flow', title: 'Control Flow Quiz', status: 'published', updatedAt: '1 week ago',
    questions: [
      { type: 'multipleChoice', prompt: 'Which loop runs at least once?', options: ['for','while','do-while','for-each'], correctIndex: 2, hint: 'It checks its condition after the first pass.' },
    ] },

  // ── Challenges (timed debug exercises) ───────────────────────────────
  { id: 'c-c1', kind: 'challenge', world: 'World 3: Loops & Arrays', title: 'Spot the Off-by-One', status: 'published', updatedAt: '2 hours ago',
    questions: [
      { type: 'identifyError', prompt: 'Click the line that contains the bug.', timeLimitSeconds: 30, buggyLineIndex: 1,
        hint: '<= vs < changes how many times a loop runs.',
        codeLines: ['int total = 0;','for (int i = 0; i <= 5; i++) {','    total = total + i;','}','System.out.println(total);'] },
    ] },

  // --- Admin: system users -----------------------------------------------
];

export const systemUsers = [
  { id: 'lec-11', name: 'Dr. Naidoo',      username: 'prof_java',   role: 'lecturer', status: 'active',    createdAt: '2025-01-15' },
  { id: 'lec-12', name: 'Prof. Adebayo',   username: 'prof_adebayo',role: 'lecturer', status: 'active',    createdAt: '2025-02-20' },
  { id: 'stu-104', name: 'Nhlanhla M.',    username: 'student1',    role: 'student',  status: 'active',    createdAt: '2025-08-20' },
  { id: 'stu-107', name: 'Kagiso P.',      username: 'kagiso_p',    role: 'student',  status: 'suspended', createdAt: '2025-09-01' },
  { id: 'adm-01', name: 'Priya Govender', username: 'admin_sys',   role: 'admin',    status: 'active',    createdAt: '2024-11-01' },
];

export const currentSystemAdmin = {
  id: 'adm-01',
  name: 'Priya Govender',
  initials: 'PG',
};

// --- Quests ----------------------------------------------------------------
// Quests are multi-blank fill-in exercises with a 24-hour window.
// Each blank in the code template is marked with ___ and the lecturer
// provides the fully correct version as the answer.
export const questsData = [
  {
    id: 'q-1',
    title: 'Print a Greeting',
    description: 'Complete the program so it prints exactly: Hello, Java!',
    template: `public class Greeter {\n    public static void ___(String[] args) {\n        System.out.println("___, ___!");\n    }\n}`,
    answer:   `public class Greeter {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}`,
    blanks: ['main', 'Hello', 'Java'],
    xp: 20,
    status: 'published',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    expiresAt:   new Date(Date.now() + 22 * 60 * 60 * 1000).toISOString(),
    world: 'World 1: Java Foundations',
  },
  {
    id: 'q-2',
    title: 'Sum Two Numbers',
    description: 'Declare two int variables, add them together, and print the result.',
    template: `int a = ___;\nint b = ___;\nint sum = a ___ b;\nSystem.out.println(___);\n// Expected output: 15`,
    answer:   `int a = 10;\nint b = 5;\nint sum = a + b;\nSystem.out.println(sum);\n// Expected output: 15`,
    blanks: ['10', '5', '+', 'sum'],
    xp: 20,
    status: 'published',
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    expiresAt:   new Date(Date.now() + 19 * 60 * 60 * 1000).toISOString(),
    world: 'World 1: Java Foundations',
  },
];
