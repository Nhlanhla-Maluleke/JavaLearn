-- Seed data for the `excercise` table (note: table name matches the
-- existing typo in Exercise.java's @Table annotation).
--
-- This version starts with a full reset of the table, so it's safe to
-- run even if earlier partial/failed attempts left stray or duplicate
-- rows behind. If you have exercise completions in `user_progress` you
-- want to keep, do NOT run this — the ExerciseID values will change
-- and existing progress records will point at ids that no longer
-- exist. For a fresh testing setup this is fine.
--
-- Columns used: SectionID (varchar(45)), Type, Difficulty, Content.
-- HintID is left out entirely (it's nullable) -- hints aren't
-- implemented; the frontend always shows a generic hint message.
--
-- Each exercise's Content JSON now includes a "question" key even for
-- FILL_IN_THE_BLANK exercises, set to either "Fill in the Blank" or
-- "Identify the Error". The frontend's mapExerciseFromApi uses
-- content.question for the exercise title before falling back to a
-- generic type label, so this is what makes the two exercise types
-- show distinct titles instead of both saying "Fill in the Blank".
--
-- SectionID values are 'SEC001' through 'SEC007', matching the
-- `lesson` table convention and each lesson's `sectionCode` field in
-- the frontend's src/components/data.js:
--   SEC001 = Basics of Programming   SEC005 = Functions
--   SEC002 = Selection               SEC006 = Testing
--   SEC003 = Iteration               SEC007 = Arrays
--   SEC004 = Strings
--
-- Type must be exactly one of: 'MultipleChoice', 'TRUE_FALSE',
-- 'FILL_IN_THE_BLANK'.

USE java_learn;

-- Full reset: clears every existing row (including any duplicates or
-- partial rows from earlier attempts) and restarts the auto-increment
-- counter, so this always produces a clean set of exactly 28 rows.
-- TRUNCATE clears the table and resets AUTO_INCREMENT in one step,
-- and (unlike DELETE) isn't blocked by MySQL Workbench's Safe Update
-- Mode, since it doesn't need a WHERE clause on a key column.
TRUNCATE TABLE excercise;

-- =========================================================
-- SECTION SEC001: Basics of Programming
-- =========================================================
INSERT INTO excercise (SectionID, Type, Difficulty, Content) VALUES
('SEC001', 'MultipleChoice', 20,
 '{"question":"Which method prints text to the console in Java?","options":["System.out.println()","console.log()","print()","echo()"],"answer":"System.out.println()"}'),
('SEC001', 'TRUE_FALSE', 20,
 '{"question":"Java source files must be compiled before they can run.","answer":true}'),
('SEC001', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Fill in the Blank","code":"System.out.____(\\"Hello, World!\\");","answer":"println"}'),
('SEC001', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Identify the Error","code":"public class main { }","answer":"Main"}');

-- =========================================================
-- SECTION SEC002: Selection
-- =========================================================
INSERT INTO excercise (SectionID, Type, Difficulty, Content) VALUES
('SEC002', 'MultipleChoice', 20,
 '{"question":"Which keyword starts a conditional branch in Java?","options":["if","loop","switch-case","for"],"answer":"if"}'),
('SEC002', 'TRUE_FALSE', 20,
 '{"question":"An else block can exist without an if block.","answer":false}'),
('SEC002', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Fill in the Blank","code":"if (age >= 18) { ____.out.println(\\"Adult\\"); }","answer":"System"}'),
('SEC002', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Identify the Error","code":"if (x = 5) { }","answer":"=="}');

-- =========================================================
-- SECTION SEC003: Iteration
-- =========================================================
INSERT INTO excercise (SectionID, Type, Difficulty, Content) VALUES
('SEC003', 'MultipleChoice', 20,
 '{"question":"Which loop is guaranteed to run at least once?","options":["do-while","while","for","for-each"],"answer":"do-while"}'),
('SEC003', 'TRUE_FALSE', 20,
 '{"question":"A for-each loop can modify the index of the collection it iterates over.","answer":false}'),
('SEC003', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Fill in the Blank","code":"for (int i = 0; i < 5; i____) { }","answer":"++"}'),
('SEC003', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Identify the Error","code":"while (true) { if (done) reak; }","answer":"break"}');

-- =========================================================
-- SECTION SEC004: Strings
-- =========================================================
INSERT INTO excercise (SectionID, Type, Difficulty, Content) VALUES
('SEC004', 'MultipleChoice', 20,
 '{"question":"Which method returns the number of characters in a String?","options":["length()","size()","count()","len()"],"answer":"length()"}'),
('SEC004', 'TRUE_FALSE', 20,
 '{"question":"Strings in Java are mutable.","answer":false}'),
('SEC004', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Fill in the Blank","code":"String name = \\"Java\\"; int len = name.____();","answer":"length"}'),
('SEC004', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Identify the Error","code":"String a = \\"Hi\\"; String b = \\"Hi\\"; if (a = b) { }","answer":"=="}');

-- =========================================================
-- SECTION SEC005: Functions
-- =========================================================
INSERT INTO excercise (SectionID, Type, Difficulty, Content) VALUES
('SEC005', 'MultipleChoice', 20,
 '{"question":"What keyword is used to send a value back from a method?","options":["return","yield","output","send"],"answer":"return"}'),
('SEC005', 'TRUE_FALSE', 20,
 '{"question":"A method with a void return type can still use the return keyword.","answer":true}'),
('SEC005', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Fill in the Blank","code":"public static int add(int a, int b) { ____ a + b; }","answer":"return"}'),
('SEC005', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Identify the Error","code":"public static void greet() { }\\ngreet;","answer":"greet()"}');

-- =========================================================
-- SECTION SEC006: Testing
-- =========================================================
INSERT INTO excercise (SectionID, Type, Difficulty, Content) VALUES
('SEC006', 'MultipleChoice', 20,
 '{"question":"Which annotation marks a method as a JUnit test?","options":["@Test","@Check","@Verify","@Run"],"answer":"@Test"}'),
('SEC006', 'TRUE_FALSE', 20,
 '{"question":"A single failing assertion stops the rest of that test method from running.","answer":true}'),
('SEC006', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Fill in the Blank","code":"assertEquals(5, ____(2, 3));","answer":"add"}'),
('SEC006', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Identify the Error","code":"asertEquals(4, result);","answer":"assertEquals"}');

-- =========================================================
-- SECTION SEC007: Arrays
-- =========================================================
INSERT INTO excercise (SectionID, Type, Difficulty, Content) VALUES
('SEC007', 'MultipleChoice', 20,
 '{"question":"What is the index of the first element in a Java array?","options":["0","1","-1","depends on the array"],"answer":"0"}'),
('SEC007', 'TRUE_FALSE', 20,
 '{"question":"The size of a Java array can change after it is created.","answer":false}'),
('SEC007', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Fill in the Blank","code":"int[] nums = new int[5]; int size = nums.____;","answer":"length"}'),
('SEC007', 'FILL_IN_THE_BLANK', 25,
 '{"question":"Identify the Error","code":"int[] nums = {1, 2, 3}; int last = nums[3];","answer":"nums[2]"}');