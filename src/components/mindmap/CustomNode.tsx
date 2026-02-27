'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { MindMapNodeData } from './mindmapData';

function CustomNode({ data, id }: NodeProps) {
  const router = useRouter();
  const nodeData = data as unknown as MindMapNodeData;
  const isCenter = id === 'center';

  const handleClick = () => {
    if (nodeData.path) {
      router.push(nodeData.path);
    }
  };

  return (
    <>
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-transparent !border-0"
      />
      <motion.div
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className={`
          px-4 py-3 rounded-2xl cursor-pointer
          shadow-soft hover:shadow-soft-lg
          transition-shadow duration-300
          ${isCenter ? 'px-6 py-4' : ''}
        `}
        style={{
          backgroundColor: nodeData.color || '#fbd0d9',
        }}
      >
        <div className="flex items-center gap-2">
          {nodeData.icon && (
            <span className={`${isCenter ? 'text-3xl' : 'text-xl'}`}>
              {nodeData.icon}
            </span>
          )}
          <span
            className={`
              font-medium text-gray-800
              ${isCenter ? 'text-xl' : 'text-base'}
            `}
          >
            {nodeData.label}
          </span>
        </div>
        {nodeData.description && (
          <p className="text-sm text-gray-600 mt-1">{nodeData.description}</p>
        )}
      </motion.div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-transparent !border-0"
      />
      <Handle
        type="source"
        position={Position.Left}
        id="left"
        className="!bg-transparent !border-0"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="right"
        className="!bg-transparent !border-0"
      />
    </>
  );
}

export default memo(CustomNode);
