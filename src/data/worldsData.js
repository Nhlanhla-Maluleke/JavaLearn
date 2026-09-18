import { EXERCISE_XP } from '../utils/levelUtils';
import { contentLibrary } from './mockData';

// The curriculum a student actually plays. In production this is what the
// lecturer's published content compiles down to — same shapes the
// ExerciseEngine already consumes, so nothing needs translating.
//
// Only `status: 'published'` worlds are ever shown to students.
const RAW_WORLDS = [
  {
    id: 'w1',
    number: 1,
    name: 'Java Foundations',
    description: 'Variables, primitive types, and your first lines of Java.',
    status: 'published',
    exercises: [
      {
        id: 'w1-e1',
        type: 'multipleChoice',
        prompt: 'Which keyword declares a variable that cannot be reassigned?',
        options: ['static', 'final', 'const', 'immutable'],
        correctAnswer: 'final',
        hint: 'It also shows up in "final exam" — something that\'s locked in.',
      },
      {
        id: 'w1-e2',
        type: 'trueFalse',
        prompt: 'An int can store the value 3.14.',
        correctAnswer: false,
        hint: 'Think about whether an int has room for anything after the decimal point.',
      },
      {
        id: 'w1-e3',
        type: 'fillInBlank',
        promptLabel: 'Declare an int called age and assign it the value 21.',
        promptTemplate: 'int age = ___;',
        correctAnswer: 'int age = 21;',
        hint: 'An int holds whole numbers — no quotes needed.',
      },
      {
        id: 'w1-e4',
        type: 'dragDropMatch',
        prompt: 'Match each type to a valid value.',
        pairs: [
          { left: 'int',     right: '25'      },
          { left: 'double',  right: '3.14'    },
          { left: 'boolean', right: 'true'    },
          { left: 'String',  right: '"hello"' },
        ],
        hint: 'Whole numbers, decimals, true/false, and text each belong to a different type.',
      },
      {
        id: 'w1-e5',
        type: 'orderTheCode',
        prompt: 'Order these lines into a valid Java class that prints a greeting.',
        lines: [
          'public class Greeter {',
          '    public static void main(String[] args) {',
          '        System.out.println("Hi!");',
          '    }',
          '}',
        ],
        correctOrder: [0, 1, 2, 3, 4],
        hint: 'The class opens first, then main, then the statement — closing braces mirror that order.',
      },
      {
        id: 'w1-e6',
        type: 'identifyError',
        prompt: 'Click the line that contains the bug.',
        timeLimitSeconds: 30,
        codeLines: [
          'int count = 0;',
          'String name = 42;',
          'count = count + 1;',
          'System.out.println(name);',
        ],
        buggyLineIndex: 1,
        hint: 'One of these assigns a number to something that expects text.',
      },
    ],
  },
  {
    id: 'w2',
    number: 2,
    name: 'Control Flow',
    description: 'if/else, comparisons, and making your code decide things.',
    status: 'published',
    exercises: [
      {
        id: 'w2-e1',
        type: 'multipleChoice',
        prompt: 'Which operator checks whether two values are equal?',
        options: ['=', '==', '=>', 'equals'],
        correctAnswer: '==',
        hint: 'A single = assigns. You need the one that compares.',
      },
      {
        id: 'w2-e2',
        type: 'trueFalse',
        prompt: 'An else block can exist without an if.',
        correctAnswer: false,
        hint: 'What would it be an alternative to?',
      },
      {
        id: 'w2-e3',
        type: 'fillInBlank',
        promptLabel: 'Write an if statement that runs when score is at least 50.',
        promptTemplate: 'if (___) {',
        correctAnswer: 'if (score >= 50) {',
        hint: '"At least" means greater than *or equal to*.',
      },
      {
        id: 'w2-e4',
        type: 'orderTheCode',
        prompt: 'Order these lines into a working if/else block.',
        lines: [
          'if (score >= 50) {',
          '    System.out.println("Pass");',
          '} else {',
          '    System.out.println("Fail");',
          '}',
        ],
        correctOrder: [0, 1, 2, 3, 4],
        hint: 'The else always comes after the if block closes.',
      },
      {
        id: 'w2-e5',
        type: 'identifyError',
        prompt: 'Click the line that contains the bug.',
        timeLimitSeconds: 30,
        codeLines: [
          'int score = 72;',
          'if (score = 100) {',
          '    System.out.println("Perfect");',
          '}',
        ],
        buggyLineIndex: 1,
        hint: 'Inside a condition, = and == do very different things.',
      },
      {
        id: 'w2-e6',
        type: 'dragDropMatch',
        prompt: 'Match each comparison operator to what it checks.',
        pairs: [
          { left: '==', right: 'equal to'        },
          { left: '!=', right: 'not equal to'     },
          { left: '>=', right: 'greater or equal' },
          { left: '<',  right: 'less than'        },
        ],
        hint: 'Two symbols together usually mean "or equal to" is included.',
      },
    ],
  },
  {
    id: 'w3',
    number: 3,
    name: 'Loops & Arrays',
    description: 'Repeating work efficiently and storing collections of values.',
    status: 'published',
    exercises: [
      {
        id: 'w3-e1',
        type: 'multipleChoice',
        prompt: 'What is the first index of a Java array?',
        options: ['0', '1', '-1', 'Depends on the array'],
        correctAnswer: '0',
        hint: 'Java counts from the same number most programming languages do.',
      },
      {
        id: 'w3-e2',
        type: 'trueFalse',
        prompt: 'A do-while loop always runs at least once.',
        correctAnswer: true,
        hint: 'Where does a do-while check its condition — before or after the body?',
      },
      {
        id: 'w3-e3',
        type: 'dragDropMatch',
        prompt: 'Match each loop part to what it does.',
        pairs: [
          { left: 'int i = 0', right: 'start'     },
          { left: 'i < 5',     right: 'condition' },
          { left: 'i++',       right: 'update'    },
        ],
        hint: 'Read a for-loop header left to right: where it begins, when it keeps going, how it changes.',
      },
      {
        id: 'w3-e4',
        type: 'orderTheCode',
        prompt: 'Order these lines to print every item in an array.',
        lines: [
          'int[] nums = {1, 2, 3};',
          'for (int i = 0; i < nums.length; i++) {',
          '    System.out.println(nums[i]);',
          '}',
        ],
        correctOrder: [0, 1, 2, 3],
        hint: 'You need the array to exist before you can loop over it.',
      },
      {
        id: 'w3-e5',
        type: 'identifyError',
        prompt: 'Click the line that contains the off-by-one bug.',
        timeLimitSeconds: 30,
        codeLines: [
          'int[] nums = {1, 2, 3};',
          'for (int i = 0; i <= nums.length; i++) {',
          '    System.out.println(nums[i]);',
          '}',
        ],
        buggyLineIndex: 1,
        hint: 'With length 3, valid indices are 0, 1, 2 — what does <= let i reach?',
      },
      {
        id: 'w3-e6',
        type: 'fillInBlank',
        promptLabel: 'Complete the for-loop condition to iterate while i is less than 5.',
        promptTemplate: 'for (int i = 0; ___; i++) {',
        correctAnswer: 'for (int i = 0; i < 5; i++) {',
        hint: 'The middle part of a for-loop is the condition — it must eventually become false.',
      },
    ],
  },
];

export function worldTotalXP(world) {
  return world.exercises.reduce((sum, ex) => sum + (EXERCISE_XP[ex.type] || 0), 0);
}

/**
 * Get published lessons for a world, preserving the order in which the
 * lecturer created them (contentLibrary insertion order).
 *
 * Grouping on the student side (WorldDetailView) groups by title — lessons
 * sharing the same title form one lesson page (reading + example + video).
 * Distinct titles become separate pages (Lesson 1, Lesson 2, …).
 *
 * We deliberately do NOT sort by lessonType here because that would mix
 * lessons from different pages together. The grouping function in
 * WorldDetailView sorts within each page (reading → example → video).
 */
function lessonsForWorld(worldTitle) {
  return contentLibrary.filter(
    (item) =>
      item.kind === 'lesson' &&
      item.status === 'published' &&
      item.world === worldTitle
  );
  // No .sort() — preserve insertion order so lessons created first
  // appear on earlier pages.
}

export const publishedWorlds = RAW_WORLDS.filter((w) => w.status === 'published')
  .sort((a, b) => a.number - b.number)
  .map((w) => ({
    ...w,
    totalXP: worldTotalXP(w),
    lessons: lessonsForWorld(`World ${w.number}: ${w.name}`),
  }));