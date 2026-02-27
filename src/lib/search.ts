import Fuse, { IFuseOptions } from 'fuse.js';
import { ContentItem, SearchResult } from './types';

const fuseOptions: IFuseOptions<ContentItem> = {
  keys: [
    { name: 'title', weight: 2 },
    { name: 'tags', weight: 1.5 },
    { name: 'content', weight: 1 },
    { name: 'excerpt', weight: 1 },
  ],
  threshold: 0.3,
  includeMatches: true,
  includeScore: true,
  minMatchCharLength: 2,
};

export function createSearchIndex(content: ContentItem[]): Fuse<ContentItem> {
  return new Fuse(content, fuseOptions);
}

export function searchContent(
  fuse: Fuse<ContentItem>,
  query: string
): SearchResult[] {
  if (!query.trim()) {
    return [];
  }

  const results = fuse.search(query);

  return results.map(result => ({
    item: result.item,
    matches: result.matches?.map(match => ({
      key: match.key || '',
      value: match.value || '',
      indices: match.indices as Array<[number, number]>,
    })),
    score: result.score,
  }));
}

export function highlightText(
  text: string,
  indices: Array<[number, number]>
): { text: string; highlight: boolean }[] {
  if (!indices || indices.length === 0) {
    return [{ text, highlight: false }];
  }

  const result: { text: string; highlight: boolean }[] = [];
  let lastIndex = 0;

  for (const [start, end] of indices) {
    if (start > lastIndex) {
      result.push({ text: text.slice(lastIndex, start), highlight: false });
    }
    result.push({ text: text.slice(start, end + 1), highlight: true });
    lastIndex = end + 1;
  }

  if (lastIndex < text.length) {
    result.push({ text: text.slice(lastIndex), highlight: false });
  }

  return result;
}
