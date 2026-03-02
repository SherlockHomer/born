'use client';

import { motion } from 'framer-motion';

const insights = [
  {
    icon: '🏥',
    text: '月子中心选当地均价以上，中等预算建议顶配月嫂到家',
  },
  {
    icon: '🤖',
    text: '准备好豆包AI，吃喝拉撒睡多话题聊，AI医生随时问',
  },
];

export default function CoreInsights() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="mb-8 bg-cream-100 rounded-2xl p-5 border border-cream-200"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">💡</span>
        <h2 className="text-base font-semibold text-gray-700">核心观点</h2>
      </div>
      <ul className="space-y-2">
        {insights.map((insight, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
            <span className="flex-shrink-0">{insight.icon}</span>
            <span>{insight.text}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
