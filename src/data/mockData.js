// Stand-in for calls to the Spring Boot backend.

export const currentStudent = {
  id: 'stu-104',
  name: 'Nhlanhla M.',
  initials: 'NM',
  totalXP: 0,
};

export const leaderboard = [
  { rank: 1, name: 'Thandiwe K.', initials: 'TK', xp: 1180 },
  { rank: 2, name: 'Sam R.',      initials: 'SR', xp: 960  },
  { rank: 3, name: 'Nhlanhla M.', initials: 'NM', xp: 0, isCurrentUser: true },
];

// --- Auth ----------------------------------------------------------------
export const mockUsers = [
  { id: 'stu-104', username: 'student1',  password: 'student123',  role: 'student',  name: 'Nhlanhla M.',    initials: 'NM' },
  { id: 'lec-11',  username: 'prof_java', password: 'lecturer123', role: 'lecturer', name: 'Dr. Naidoo',     initials: 'DN' },
  { id: 'adm-01',  username: 'admin_sys', password: 'admin123',    role: 'admin',    name: 'Priya Govender', initials: 'PG' },
];

// --- Lecturer ------------------------------------------------------------
export const currentLecturer = {
  id: 'lec-11',
  name: 'Dr. Naidoo',
  initials: 'DN',
  department: 'Computer Science',
};

export const classProgress = [
  { id: 'stu-101', name: 'Thandiwe K.', initials: 'TK', world: 'World 2: Control Flow',     percent: 92, xp: 1180, lastActive: '1h ago'  },
  { id: 'stu-104', name: 'Nhlanhla M.', initials: 'NM', world: 'World 2: Control Flow',     percent: 61, xp: 640,  lastActive: 'Just now' },
  { id: 'stu-107', name: 'Kagiso P.',   initials: 'KP', world: 'World 1: Java Foundations', percent: 12, xp: 120,  lastActive: '4d ago'   },
];

// --- Content library -------------------------------------------------------
// Pre-loaded with ONE world and ONE quest as working examples.
// Lessons are stored here too — they are hidden from the Content Library
// list (which shows only worlds and quests) but load into the Edit modal
// when the lecturer edits World 1, and into the student's Content tab.
//
// LESSON PAGINATION RULE:
//   Lesson items that share the same title → grouped into ONE page
//   (the page shows reading + example + video all together).
//   Lesson items with a DIFFERENT title → a separate page.
//   The student uses the Prev / Next bar at the bottom to move between pages.
export const contentLibrary = [

  // ── World 1 ──────────────────────────────────────────────────────────
  {
    id: 'c-w1',
    kind: 'world',
    title: 'World 1: Java Foundations',
    status: 'published',
    updatedAt: '2 weeks ago',
    description: 'Variables, primitive types, and your first lines of Java.',
    totalXP: 100,
  },

  // ── Lesson 1: Variables & Primitive Types ────────────────────────────
  // All three items share the same title → one lesson page.
  // Page shows: Reading → Worked Example → Video (in that order).
  {
    id: 'c-l1-reading',
    kind: 'lesson', lessonType: 'reading',
    world: 'World 1: Java Foundations',
    title: 'Variables & Primitive Types',
    status: 'published', updatedAt: '2 weeks ago',
    body: `In Java, every value has a type. The four most common primitive types are:

int — stores whole numbers like 0, 42, or -7. No decimals allowed.

double — stores decimal numbers like 3.14 or -0.5.

boolean — stores only true or false.

String — stores text (note the capital S — it is a class, not a primitive).

A few rules to remember:
- Every statement ends with a semicolon ;
- The type comes before the variable name
- Strings go inside double quotes`,
  },

  {
    id: 'c-l1-example',
    kind: 'lesson', lessonType: 'example',
    world: 'World 1: Java Foundations',
    title: 'Variables & Primitive Types',
    status: 'published', updatedAt: '2 weeks ago',
    body: [
      {
        content: `int age = 21;\ndouble price = 9.99;\nboolean passed = true;\nString name = "Nhlanhla";\n\nSystem.out.println(name);   // Nhlanhla\nSystem.out.println(age);    // 21`,
        explanation: 'Each line declares a variable: type on the left, name in the middle, value on the right. System.out.println() prints the value to the console.',
      },
      {
        content: `int a = 10;\nint b = 3;\nint sum  = a + b;   // 13\nint diff = a - b;   // 7\nint prod = a * b;   // 30\nint quot = a / b;   // 3 (integer division)\n\nSystem.out.println("Sum: " + sum);`,
        explanation: 'Integer division drops the remainder — 10 / 3 gives 3, not 3.33. Use double if you need the decimal part.',
      },
    ],
  },

  {
    id: 'c-l1-video',
    kind: 'lesson', lessonType: 'video',
    world: 'World 1: Java Foundations',
    title: 'Variables & Primitive Types',
    status: 'published', updatedAt: '2 weeks ago',
    body: 'https://www.youtube.com/watch?v=eIrMbAQSU34',
  },

  // ── Lesson 2: Methods & Output ────────────────────────────────────────
  // Different title → separate page. Student presses Next to reach it.
  // Pressing Prev goes back to Lesson 1.
  {
    id: 'c-l2-reading',
    kind: 'lesson', lessonType: 'reading',
    world: 'World 1: Java Foundations',
    title: 'Methods & Output',
    status: 'published', updatedAt: '2 weeks ago',
    body: `A method is a named block of code that does a specific job.

The most important method in Java is main — it is where every program starts running.

System.out.println() is a built-in method that prints a line of text to the console. The text goes inside the brackets and must be wrapped in double quotes if it is a String.

You can also print numbers and the result of calculations directly:

System.out.println(10 + 5);   // prints 15
System.out.println("Score: " + 42);   // prints Score: 42

The + operator joins a String to another value — this is called concatenation.`,
  },

  {
    id: 'c-l2-example',
    kind: 'lesson', lessonType: 'example',
    world: 'World 1: Java Foundations',
    title: 'Methods & Output',
    status: 'published', updatedAt: '2 weeks ago',
    body: [
      {
        content: `public class Hello {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n        System.out.println("XP earned: " + 10);\n    }\n}`,
        explanation: 'The class wraps everything. Inside main, each System.out.println() call prints one line. Strings go in double quotes; numbers do not.',
      },
      {
        content: `String name = "Nhlanhla";\nint score = 95;\nSystem.out.println("Name: " + name);\nSystem.out.println("Score: " + score);\n// Output:\n// Name: Nhlanhla\n// Score: 95`,
        explanation: 'Variables can be printed by concatenating them to a String with +. Java automatically converts the int to text when joining.',
      },
    ],
  },

  {
    id: 'c-l2-video',
    kind: 'lesson', lessonType: 'video',
    world: 'World 1: Java Foundations',
    title: 'Methods & Output',
    status: 'published', updatedAt: '2 weeks ago',
    body: 'https://www.youtube.com/watch?v=RRubcjpTkks',
  },

  // ── Quest ─────────────────────────────────────────────────────────────
  {
    id: 'c-q1',
    kind: 'quest',
    title: 'Print a Greeting',
    description: 'Complete the program so it prints exactly: Hello, Java!',
    template: `public class Greeter {\n    public static void ___(String[] args) {\n        System.out.println("___, ___!");\n    }\n}`,
    answer:   `public class Greeter {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}`,
    blanks: ['main', 'Hello', 'Java'],
    xp: 20,
    status: 'published',
    updatedAt: '1 day ago',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    expiresAt:   new Date(Date.now() + 22 * 60 * 60 * 1000).toISOString(),
    world: 'World 1: Java Foundations',
  },

];

export const systemUsers = [
  { id: 'lec-11',  name: 'Dr. Naidoo',     username: 'prof_java',    role: 'lecturer', status: 'active',    createdAt: '2025-01-15' },
  { id: 'lec-12',  name: 'Prof. Adebayo',  username: 'prof_adebayo', role: 'lecturer', status: 'active',    createdAt: '2025-02-20' },
  { id: 'stu-104', name: 'Nhlanhla M.',    username: 'student1',     role: 'student',  status: 'active',    createdAt: '2025-08-20' },
  { id: 'stu-107', name: 'Kagiso P.',      username: 'kagiso_p',     role: 'student',  status: 'suspended', createdAt: '2025-09-01' },
  { id: 'adm-01',  name: 'Priya Govender', username: 'admin_sys',   role: 'admin',    status: 'active',    createdAt: '2024-11-01' },
];

export const currentSystemAdmin = {
  id: 'adm-01',
  name: 'Priya Govender',
  initials: 'PG',
};