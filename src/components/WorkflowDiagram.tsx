import React, { useCallback, useEffect } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  NodeTypes,
  BackgroundVariant,
  Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Box, Button, VStack, HStack, Text, Badge, useColorModeValue } from '@chakra-ui/react';
import { FaTrash } from 'react-icons/fa';

// Import integration tools data
import { IntegrationTool } from '../data/integrationTools';

// Custom node component for workflow tools
const WorkflowNode = ({ data }: { data: any }) => {
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  return (
    <Box
      bg={bgColor}
      border="2px solid"
      borderColor={borderColor}
      borderRadius="lg"
      p={4}
      minW="200px"
      maxW="280px"
      boxShadow="lg"
      _hover={{
        borderColor: 'blue.400',
        boxShadow: 'xl',
        transform: 'translateY(-2px)'
      }}
      transition="all 0.3s"
    >
      <VStack spacing={3} align="stretch">
        <HStack spacing={3}>
          <Box
            w="40px"
            h="40px"
            borderRadius="lg"
            overflow="hidden"
            bg="gray.50"
            display="flex"
            alignItems="center"
            justifyContent="center"
            flexShrink={0}
          >
            <img
              src={data.logoUrl}
              alt={`${data.name} logo`}
              style={{
                width: '28px',
                height: '28px',
                objectFit: 'contain'
              }}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  parent.style.display = 'flex';
                  parent.style.alignItems = 'center';
                  parent.style.justifyContent = 'center';
                  parent.style.backgroundColor = '#E2E8F0';
                  parent.style.borderRadius = '8px';
                  parent.innerHTML = `<div style="font-size: 18px; font-weight: bold; color: #4A5568;">${data.name.charAt(0).toUpperCase()}</div>`;
                }
              }}
            />
          </Box>
          <Box flex={1}>
            <Text fontSize="lg" fontWeight="bold" color="gray.800" noOfLines={1}>
              {data.name}
            </Text>
            <Badge colorScheme="blue" variant="subtle" fontSize="xs">
              {data.category}
            </Badge>
          </Box>
        </HStack>
        <Text fontSize="sm" color="gray.600" noOfLines={2}>
          {data.description}
        </Text>
      </VStack>
    </Box>
  );
};

// Define node types
const nodeTypes: NodeTypes = {
  workflowNode: WorkflowNode,
};

// Start with empty workflow
const initialNodes: Node[] = [];
const initialEdges: Edge[] = [];

interface WorkflowDiagramProps {
  selectedTool?: IntegrationTool | null;
  onToolAdded?: () => void;
}

export const WorkflowDiagram: React.FC<WorkflowDiagramProps> = ({ selectedTool, onToolAdded }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Automatically add selected tool to workflow
  useEffect(() => {
    if (selectedTool) {
      const newNode: Node = {
        id: `${Date.now()}`, // Use timestamp for unique ID
        type: 'workflowNode',
        position: {
          x: Math.random() * 400 + 200,
          y: Math.random() * 200 + 150
        },
        data: {
          name: selectedTool.name,
          description: selectedTool.description,
          category: selectedTool.category,
          logoUrl: selectedTool.logoUrl
        },
      };

      setNodes((nds) => [...nds, newNode]);
      onToolAdded?.();
    }
  }, [selectedTool, setNodes, onToolAdded]);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const clearWorkflow = useCallback(() => {
    setNodes([]);
    setEdges([]);
  }, [setNodes, setEdges]);


  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  return (
    <Box
      bg={bgColor}
      borderRadius="xl"
      border="1px solid"
      borderColor={borderColor}
      overflow="hidden"
      position="relative"
      h="600px"
      w="full"
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
      >
        <MiniMap
          nodeColor="#3182ce"
          maskColor="rgba(255, 255, 255, 0.2)"
        />
        <Controls />
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} />

        {/* Control Panel */}
        <Panel position="top-right">
          <Button
            size="sm"
            variant="outline"
            colorScheme="red"
            onClick={clearWorkflow}
            leftIcon={<FaTrash />}
            isDisabled={nodes.length === 0}
          >
            Clear Workflow
          </Button>
        </Panel>
      </ReactFlow>
    </Box>
  );
};
