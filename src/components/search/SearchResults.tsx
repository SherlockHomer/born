'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { SearchResult, categoryLabels, categoryColors } from '@/lib/types';
import { Tag } from '../ui';

interface SearchResultsProps {
  results: SearchResult[];
  query: string;
}

// Helper function to highlight exact query matches in text
function highlightExactMatches(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;

  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase().trim();
  const indices: Array<[number, number]> = [];

  let pos = 0;
  while ((pos = lowerText.indexOf(lowerQuery, pos)) !== -1) {
    indices.push([pos, pos + lowerQuery.length - 1]);
    pos += lowerQuery.length;
  }

  if (indices.length === 0) return text;

  const result: React.ReactNode[] = [];
  let lastIndex = 0;

  for (const [start, end] of indices) {
    if (start > lastIndex) {
      result.push(<span key={`t-${lastIndex}`}>{text.slice(lastIndex, start)}</span>);
    }
    result.push(
      <mark key={`h-${start}`} className="bg-pink-200 text-pink-800 rounded px-0.5">
        {text.slice(start, end + 1)}
      </mark>
    );
    lastIndex = end + 1;
  }

  if (lastIndex < text.length) {
    result.push(<span key={`t-${lastIndex}`}>{text.slice(lastIndex)}</span>);
  }

  return <>{result}</>;
}

export default function SearchResults({ results, query }: SearchResultsProps) {
  if (results.length === 0 && query) {
    return (
      <div className="text-center py-16">
        <span className="text-6xl mb-4 block">🔍</span>
        <p className="text-gray-500 text-lg">
          没有找到与「{query}」相关的内容
        </p>
        <p className="text-gray-400 mt-2">
          试试其他关键词吧
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {results.map((result, index) => {
        const { item } = result;
        const colors = categoryColors[item.category];

        return (
          <motion.div
            key={`${item.category}-${item.slug}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Link
              href={`/${item.category}/${item.slug}`}
              className={`
                block p-6 rounded-2xl border-2 transition-all
                bg-white hover:shadow-soft-lg
                ${colors.border} hover:border-pink-300
              `}
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`
                        px-2 py-0.5 text-xs font-medium rounded-full
                        ${colors.bg} ${colors.text}
                      `}
                    >
                      {categoryLabels[item.category]}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {highlightExactMatches(item.title, query)}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {highlightExactMatches(item.excerpt || '', query)}
                  </p>
                  {item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {item.tags.slice(0, 3).map((tag) => (
                        <Tag key={tag} variant="cream">
                          {tag}
                        </Tag>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
