'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ContentMeta, categoryColors } from '@/lib/types';
import { Tag } from '../ui';

interface ContentCardProps {
  content: ContentMeta;
  index?: number;
}

export default function ContentCard({ content, index = 0 }: ContentCardProps) {
  const colors = categoryColors[content.category];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link
        href={`/${content.category}/${content.slug}`}
        className={`
          block p-6 rounded-2xl border-2 transition-all
          bg-white hover:shadow-soft-lg group
          ${colors.border} hover:border-pink-300
        `}
      >
        <div className="flex items-start gap-4">
          <motion.span
            whileHover={{ scale: 1.2, rotate: 10 }}
            className="text-4xl block"
          >
            {content.icon}
          </motion.span>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-pink-600 transition-colors">
              {content.title}
            </h3>
            {content.excerpt && (
              <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                {content.excerpt}
              </p>
            )}
            {content.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {content.tags.slice(0, 3).map((tag) => (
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
}
