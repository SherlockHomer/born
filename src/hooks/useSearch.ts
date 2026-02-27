'use client';

import { useState, useMemo, useCallback } from 'react';
import Fuse, { IFuseOptions } from 'fuse.js';
import { ContentItem, SearchResult } from '@/lib/types';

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

export function useSearch(content: ContentItem[]) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);

  const fuse = useMemo(() => new Fuse(content, fuseOptions), [content]);

  const search = useCallback(
    (searchQuery: string) => {
      setQuery(searchQuery);

      if (!searchQuery.trim()) {
        setResults([]);
        return;
      }

      const searchResults = fuse.search(searchQuery);
      setResults(
        searchResults.map(result => ({
          item: result.item,
          matches: result.matches?.map(match => ({
            key: match.key || '',
            value: match.value || '',
            indices: match.indices as Array<[number, number]>,
          })),
          score: result.score,
        }))
      );
    },
    [fuse]
  );

  return { query, results, search };
}
