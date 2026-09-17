/**
 * Publishing philosophy:
 *
 * WORLDS are the unit of publishing. A world has three states:
 *   Draft     → visible only to the lecturer, not to students
 *   Published → visible to students with all its saved content
 *   Archived  → hidden from students, kept for records
 *
 * CONTENT inside a world (lessons, exercises, challenges, quests)
 * is just "saved" — it is live when its parent world is published.
 * Individual content items do NOT have their own publish/archive
 * status. The lecturer edits content, saves it, and the world
 * publish switch controls student visibility.
 */

export const STATUS_TONE  = { draft: 'neutral', published: 'green', archived: 'amber' };
export const STATUS_LABEL = { draft: 'Draft',   published: 'Published', archived: 'Archived' };

export const KIND_LABEL = {
  world: 'World', lesson: 'Lesson', exercises: 'Exercises',
  challenge: 'Challenge', quest: 'Quest',
};

export const LESSON_TYPE_LABEL = { reading: 'Reading', video: 'Video', example: 'Example' };

/**
 * Returns status transitions for a world.
 * Returns [] for non-world content — content items just save, no publish needed.
 */
export function getNextActions(status, kind = 'world') {
  if (kind !== 'world') return [];
  if (status === 'draft')     return [{ to: 'published', label: 'Publish'          }];
  if (status === 'published') return [{ to: 'archived',  label: 'Archive'          }];
  if (status === 'archived')  return [{ to: 'draft',     label: 'Restore to draft' }];
  return [];
}