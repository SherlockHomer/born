import { getAllContent } from './content';
import { ContentItem } from './types';

let cachedContent: ContentItem[] | null = null;

export function getCachedContent(): ContentItem[] {
  if (!cachedContent) {
    cachedContent = getAllContent();
  }
  return cachedContent;
}

export function generateSearchIndex(): ContentItem[] {
  return getAllContent().map(item => ({
    ...item,
    content: item.content.slice(0, 500),
  }));
}
