export const STATUS_TONE = {
  draft: 'neutral',
  published: 'green',
  archived: 'red',
};

export const STATUS_LABEL = {
  draft: 'Draft',
  published: 'Published',
  archived: 'Archived',
};

export const KIND_LABEL = {
  world: 'World',
  lesson: 'Lesson',
  exercises: 'Exercises',
  challenge: 'Challenge',
};

export const LESSON_TYPE_LABEL = {
  reading: 'Reading',
  video: 'Video',
  example: 'Example',
};

/** What a piece of content can move to next from its current status. */
export function getNextActions(status) {
  if (status === 'draft') return [{ to: 'published', label: 'Publish' }];
  if (status === 'published') return [{ to: 'archived', label: 'Archive' }];
  if (status === 'archived') return [{ to: 'draft', label: 'Restore to draft' }];
  return [];
}
