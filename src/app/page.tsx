'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import CoreInsights from '@/components/home/CoreInsights';

const MindMap = dynamic(() => import('@/components/mindmap/MindMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] bg-cream-100 rounded-3xl animate-pulse flex items-center justify-center">
      <span className="text-4xl animate-float">👶</span>
    </div>
  ),
});

export default function Home() {
  return (
    <div className="container-main py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          欢迎来到
          <span className="text-pink-500"> 新手爸妈指南</span>
          <span className="ml-2">👶</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          从怀孕到育儿，我们陪你一起走过每一个温馨时刻。
          点击下方脑图探索更多内容！
        </p>
      </motion.div>

      <CoreInsights />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <MindMap />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-12 text-center"
      >
        <p className="text-gray-500 text-sm">
          💡 提示：可以拖拽和缩放脑图，点击节点查看详细内容
        </p>
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        <FeatureCard
          icon="🤰"
          title="怀孕阶段"
          description="孕早期、孕中期、孕晚期的全方位指导"
          href="/pregnancy"
          color="bg-pink-100"
        />
        <FeatureCard
          icon="🌸"
          title="产后月子"
          description="产后恢复、月子饮食、心理调适"
          href="/postpartum"
          color="bg-lavender-100"
        />
        <FeatureCard
          icon="👶"
          title="育儿指南"
          description="新生儿护理、婴儿期、幼儿期成长"
          href="/baby"
          color="bg-mint-100"
        />
      </motion.section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  href,
  color,
}: {
  icon: string;
  title: string;
  description: string;
  href: string;
  color: string;
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -5 }}
      className={`
        block p-8 rounded-3xl ${color}
        border-2 border-transparent hover:border-pink-200
        shadow-soft hover:shadow-soft-lg
        transition-all duration-300
      `}
    >
      <span className="text-5xl block mb-4">{icon}</span>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.a>
  );
}
