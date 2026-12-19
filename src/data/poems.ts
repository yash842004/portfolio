import type { Poem } from './types';

/**
 * Add your own poems here. Remove the placeholder entry (placeholder: true) once you have.
 *
 * {
 *   title: 'Your title',
 *   lines: ['First line', 'Second line', '', 'A blank string makes a stanza break'],
 *   date: 'March 2026',     // optional
 *   category: 'Nature',     // optional
 * },
 */
export const poems: Poem[] = [
  {
    title: 'Your poem title',
    lines: [
      'This space is reserved for an original poem.',
      'Add your own writing in src/data/poems.ts:',
      '',
      'a title, its lines,',
      'and, if you like, a date and a category.',
    ],
    category: 'Placeholder',
    placeholder: true,
  },
];
