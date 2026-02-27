'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import SearchBar from '../search/SearchBar';

const navItems = [
  { href: '/', label: '首页', icon: '🏠' },
  { href: '/pregnancy', label: '怀孕', icon: '🤰' },
  { href: '/postpartum', label: '月子', icon: '🌸' },
  { href: '/baby', label: '育儿', icon: '👶' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-cream-50/90 backdrop-blur-md border-b border-cream-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">👶</span>
            <span className="font-bold text-lg text-pink-600 hidden sm:block">
              新手爸妈指南
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    px-4 py-2 rounded-full text-sm font-medium transition-all
                    ${
                      isActive
                        ? 'bg-pink-100 text-pink-700'
                        : 'text-gray-600 hover:bg-cream-100 hover:text-pink-600'
                    }
                  `}
                >
                  <span className="mr-1">{item.icon}</span>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <SearchBar />

            <nav className="flex md:hidden items-center gap-1">
              {navItems.map(item => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`
                      p-2 rounded-full text-lg transition-all
                      ${
                        isActive
                          ? 'bg-pink-100'
                          : 'hover:bg-cream-100'
                      }
                    `}
                    title={item.label}
                  >
                    {item.icon}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
