'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

type TagVariant = 'pink' | 'mint' | 'lavender' | 'cream';

interface TagProps {
  children: React.ReactNode;
  variant?: TagVariant;
  href?: string;
  onClick?: () => void;
}

const variantStyles: Record<TagVariant, string> = {
  pink: 'bg-pink-100 text-pink-700 hover:bg-pink-200',
  mint: 'bg-mint-100 text-mint-700 hover:bg-mint-200',
  lavender: 'bg-lavender-100 text-lavender-700 hover:bg-lavender-200',
  cream: 'bg-cream-200 text-cream-800 hover:bg-cream-300',
};

export default function Tag({
  children,
  variant = 'pink',
  href,
  onClick,
}: TagProps) {
  const baseClass = `
    inline-flex items-center px-3 py-1 rounded-full text-sm font-medium
    transition-colors duration-200 cursor-pointer
    ${variantStyles[variant]}
  `;

  const content = (
    <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={baseClass}
      onClick={onClick}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
