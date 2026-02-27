'use client';

import { useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Breadcrumb } from '@/components/layout';
import { SearchResults } from '@/components/search';
import { useSearch } from '@/hooks/useSearch';
import { ContentItem } from '@/lib/types';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [content, setContent] = useState<ContentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { results, search } = useSearch(content);

  useEffect(() => {
    // Load all content for search
    async function loadContent() {
      try {
        const response = await fetch('/search-index.json');
        if (response.ok) {
          const data = await response.json();
          setContent(data);
        }
      } catch {
        console.error('Failed to load search index');
      } finally {
        setIsLoading(false);
      }
    }
    loadContent();
  }, []);

  useEffect(() => {
    if (query && content.length > 0) {
      search(query);
    }
  }, [query, content, search]);

  return (
    <div className="container-main py-12">
      <Breadcrumb items={[{ label: '搜索结果' }]} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="page-title">
          搜索结果
          {query && (
            <span className="text-pink-500 ml-2">「{query}」</span>
          )}
        </h1>
        {!isLoading && results.length > 0 && (
          <p className="text-gray-600">
            找到 {results.length} 个相关结果
          </p>
        )}
      </motion.div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <span className="text-4xl animate-float block mb-4">🔍</span>
            <p className="text-gray-500">正在搜索...</p>
          </div>
        </div>
      ) : (
        <SearchResults results={results} query={query} />
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="container-main py-12">
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <span className="text-4xl animate-float block mb-4">🔍</span>
              <p className="text-gray-500">加载中...</p>
            </div>
          </div>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
