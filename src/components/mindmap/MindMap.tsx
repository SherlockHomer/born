'use client';

import { useCallback } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import CustomNode from './CustomNode';
import { initialNodes, initialEdges } from './mindmapData';

const nodeTypes = {
  mindMapNode: CustomNode,
};

export default function MindMap() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  const onInit = useCallback(() => {
    // Optional: fit view on init
  }, []);

  return (
    <div className="w-full h-[600px] bg-cream-50 rounded-3xl overflow-hidden shadow-soft-lg">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onInit={onInit}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{
          padding: 0.2,
          minZoom: 0.5,
          maxZoom: 1.5,
        }}
        minZoom={0.3}
        maxZoom={2}
        defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
        attributionPosition="bottom-left"
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#e3c99a"
        />
        <Controls
          className="!bg-cream-100 !border-cream-300 !rounded-xl !shadow-soft"
          showInteractive={false}
        />
        <MiniMap
          className="!bg-cream-100 !border-cream-300 !rounded-xl"
          nodeColor={(node) => {
            const data = node.data as { color?: string };
            return data?.color || '#fbd0d9';
          }}
          maskColor="rgba(253, 249, 243, 0.8)"
        />
      </ReactFlow>
    </div>
  );
}
