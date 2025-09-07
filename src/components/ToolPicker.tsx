import React, { useState } from 'react';
import {
  Box,
  VStack,
  Text,
  Select,
  Flex,
  Icon,
  useColorModeValue,
  useBreakpointValue,
  HStack,
} from '@chakra-ui/react';
import { FaChevronRight, FaTools, FaRobot, FaDatabase, FaCog } from 'react-icons/fa';

// Define tool types
interface Tool {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType;
  category: string;
}

// Available tools for each node
const availableTools: Record<string, Tool[]> = {
  'JobFeed': [
    { id: 'linkedin', name: 'LinkedIn Scraper', description: 'Extract job postings from LinkedIn', icon: FaTools, category: 'Data Source' },
    { id: 'indeed', name: 'Indeed API', description: 'Fetch job listings from Indeed', icon: FaDatabase, category: 'Data Source' },
    { id: 'glassdoor', name: 'Glassdoor Parser', description: 'Parse job data from Glassdoor', icon: FaRobot, category: 'Data Source' },
    { id: 'custom', name: 'Custom Feed', description: 'Connect to custom job feed', icon: FaCog, category: 'Integration' },
  ],
  'ZoomInfo': [
    { id: 'enrichment', name: 'Contact Enrichment', description: 'Enrich company data with contacts', icon: FaTools, category: 'Data Processing' },
    { id: 'matching', name: 'Company Matching', description: 'Match companies with hiring managers', icon: FaDatabase, category: 'Data Processing' },
    { id: 'validation', name: 'Data Validation', description: 'Validate and clean contact data', icon: FaRobot, category: 'Data Processing' },
    { id: 'export', name: 'Data Export', description: 'Export enriched dataset', icon: FaCog, category: 'Integration' },
  ],
  'JobDiva': [
    { id: 'push', name: 'Data Push', description: 'Push enriched data to JobDiva', icon: FaTools, category: 'Integration' },
    { id: 'sync', name: 'Bidirectional Sync', description: 'Sync data between systems', icon: FaDatabase, category: 'Integration' },
    { id: 'mapping', name: 'Field Mapping', description: 'Map fields between systems', icon: FaRobot, category: 'Data Processing' },
    { id: 'webhook', name: 'Webhook Integration', description: 'Real-time data updates', icon: FaCog, category: 'Integration' },
  ],
};

interface ToolNodeProps {
  title: string;
  position: 'left' | 'middle' | 'right';
}

const ToolNode: React.FC<ToolNodeProps> = ({ title, position }) => {
  const [selectedToolId, setSelectedToolId] = useState<string>('');
  const tools = availableTools[title] || [];

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');
  const hoverBg = useColorModeValue('gray.50', 'gray.700');

  const selectedTool = tools.find(tool => tool.id === selectedToolId);

  return (
    <Box
      bg={bgColor}
      border="1px solid"
      borderColor={borderColor}
      borderRadius="xl"
      p={6}
      minW="280px"
      maxW="320px"
      boxShadow="lg"
      _hover={{
        boxShadow: 'xl',
        transform: 'translateY(-2px)',
        transition: 'all 0.2s',
      }}
      position="relative"
    >
      {/* Node Header */}
      <VStack spacing={4} align="stretch">
        <Box textAlign="center">
          <Text fontSize="lg" fontWeight="bold" color="gray.800" mb={2}>
            {title}
          </Text>
          <Text fontSize="sm" color="gray.600">
            Select Tool
          </Text>
        </Box>

        {/* Tool Selector */}
        <Box>
          <Select
            placeholder="Choose a tool..."
            value={selectedToolId}
            onChange={(e) => setSelectedToolId(e.target.value)}
            size="md"
            bg={hoverBg}
            borderColor={borderColor}
            _hover={{ borderColor: 'blue.300' }}
            _focus={{ borderColor: 'blue.400', boxShadow: '0 0 0 1px #3182ce' }}
          >
            {tools.map((tool) => (
              <option key={tool.id} value={tool.id}>
                {tool.name}
              </option>
            ))}
          </Select>
        </Box>

        {/* Selected Tool Details */}
        {selectedTool && (
          <Box
            p={4}
            bg={hoverBg}
            borderRadius="md"
            border="1px solid"
            borderColor="gray.200"
          >
            <HStack spacing={3} mb={2}>
              <Icon as={selectedTool.icon} color="blue.500" />
              <Text fontSize="sm" fontWeight="semibold" color="gray.700">
                {selectedTool.category}
              </Text>
            </HStack>
            <Text fontSize="sm" color="gray.600" lineHeight="1.4">
              {selectedTool.description}
            </Text>
          </Box>
        )}

        {/* Vertical Picker - Available Tools */}
        <Box>
          <Text fontSize="sm" fontWeight="semibold" color="gray.700" mb={3}>
            Available Tools:
          </Text>
          <VStack spacing={2} align="stretch" maxH="200px" overflowY="auto">
            {tools.map((tool) => (
              <Box
                key={tool.id}
                p={3}
                borderRadius="md"
                cursor="pointer"
                bg={selectedToolId === tool.id ? 'blue.50' : hoverBg}
                border={selectedToolId === tool.id ? '1px solid' : '1px solid'}
                borderColor={selectedToolId === tool.id ? 'blue.200' : 'transparent'}
                _hover={{ bg: 'blue.25' }}
                onClick={() => setSelectedToolId(tool.id)}
                transition="all 0.2s"
              >
                <HStack spacing={3} align="start">
                  <Icon as={tool.icon} color="gray.500" mt={0.5} />
                  <VStack spacing={0} align="start" flex={1}>
                    <Text fontSize="sm" fontWeight="medium" color="gray.800">
                      {tool.name}
                    </Text>
                    <Text fontSize="xs" color="gray.600" lineHeight="1.3">
                      {tool.description}
                    </Text>
                  </VStack>
                </HStack>
              </Box>
            ))}
          </VStack>
        </Box>
      </VStack>

      {/* Arrow indicator for middle and right nodes */}
      {(position === 'left' || position === 'middle') && (
        <Box
          position="absolute"
          right="-15px"
          top="50%"
          transform="translateY(-50%)"
          color="gray.400"
          zIndex={1}
        >
          <FaChevronRight size={20} />
        </Box>
      )}
    </Box>
  );
};

export const ToolPicker: React.FC = () => {
  const containerPadding = useBreakpointValue({ base: 4, md: 8 });
  const spacing = useBreakpointValue({ base: 6, md: 8 });

  return (
    <Box py={{ base: 8, md: 12 }} bg="gray.50">
      <Box maxW="7xl" mx="auto" px={containerPadding}>
        <VStack spacing={8} align="center">
          <Box textAlign="center" maxW="3xl">
            <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold" color="gray.800" mb={4}>
              Configure Your Workflow Tools
            </Text>
            <Text fontSize="md" color="gray.600" lineHeight="1.6">
              Select and configure the specific tools for each step in your automated workflow.
              Choose from various data sources, processing tools, and integration options.
            </Text>
          </Box>

          {/* Tool Nodes Container */}
          <Flex
            direction={{ base: "column", md: "row" }}
            align="center"
            justify="center"
            gap={spacing}
            w="full"
            maxW="1200px"
            position="relative"
          >
            <ToolNode title="JobFeed" position="left" />
            <ToolNode title="ZoomInfo" position="middle" />
            <ToolNode title="JobDiva" position="right" />
          </Flex>
        </VStack>
      </Box>
    </Box>
  );
};

