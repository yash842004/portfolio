import type { GalleryItem } from './types';

/**
 * Your own nature and wildlife photographs.
 * 1. Put images in public/gallery/ (ideally .webp or .jpg, about 1200px on the long side).
 * 2. Set src to 'gallery/<file>' and give width/height plus a descriptive alt text.
 * Items without src render as empty frames, so the layout is visible before photos are added.
 * Images are shown in monochrome and reveal colour on hover.
 */
export const gallery: GalleryItem[] = [
  { alt: 'Photograph placeholder', caption: 'Add a photograph' },
  { alt: 'Photograph placeholder', caption: 'Add a photograph' },
  { alt: 'Photograph placeholder', caption: 'Add a photograph' },
  { alt: 'Photograph placeholder', caption: 'Add a photograph' },
];
