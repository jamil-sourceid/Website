import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Input,
  InputGroup,
  InputLeftElement,
  Text,
  Badge,
  VStack,
  HStack,
  Button,
} from '@chakra-ui/react';
import { FaSearch } from 'react-icons/fa';
import { IntegrationTool, integrationTools } from '../data/integrationTools';

// Consistent text style to match navbar
const textStyle = {
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  fontWeight: "normal",
  letterSpacing: "0.2px",
};

interface IntegrationSearchProps {
  onToolSelect?: (tool: IntegrationTool) => void;
}

export const IntegrationSearch: React.FC<IntegrationSearchProps> = ({
  onToolSelect
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTools, setFilteredTools] = useState<IntegrationTool[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(10);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Filter tools based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredTools([]);
      setVisibleCount(10);
      setIsDropdownOpen(false);
    } else {
      const filtered = integrationTools.filter(tool =>
        tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredTools(filtered);
      setVisibleCount(10); // Reset visible count for new search
      setIsDropdownOpen(filtered.length > 0);
    }
  }, [searchTerm]);

  const handleToolSelect = (tool: IntegrationTool) => {
    onToolSelect?.(tool);
    setSearchTerm('');
    setIsDropdownOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleInputFocus = () => {
    if (searchTerm.trim() && filteredTools.length > 0) {
      setIsDropdownOpen(true);
    }
  };

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 10, filteredTools.length));
  };


  return (
    <Box w="full" position="relative" ref={containerRef}>
      {/* Search Bar with Dropdown */}
      <Box>
        <InputGroup size="lg">
          <InputLeftElement pointerEvents="none">
            <FaSearch color="gray.400" />
          </InputLeftElement>
          <Input
            placeholder="Search for integration tools..."
            value={searchTerm}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            bg="white"
            border="2px solid"
            borderColor="gray.200"
            _hover={{
              borderColor: "gray.300",
              boxShadow: "md"
            }}
            _focus={{
              borderColor: "blue.400",
              boxShadow: "0 0 0 1px #3182ce",
              outline: "none"
            }}
            borderRadius="lg"
            fontSize="md"
            {...textStyle}
          />
        </InputGroup>

        {/* Dropdown Results */}
        {isDropdownOpen && filteredTools.length > 0 && (
          <Box
            position="absolute"
            top="100%"
            left={0}
            right={0}
            bg="white"
            borderRadius="lg"
            border="1px solid"
            borderColor="gray.200"
            boxShadow="lg"
            maxH="300px"
            overflowY="auto"
            zIndex={1000}
            mt={1}
          >
            <VStack spacing={0} align="stretch">
              {filteredTools.slice(0, visibleCount).map((tool, index) => (
                <Box
                  key={tool.id}
                  p={3}
                  cursor="pointer"
                  _hover={{
                    bg: "gray.50",
                    borderRadius: index === 0 ? "lg lg 0 0" :
                                index === filteredTools.slice(0, visibleCount).length - 1 ? "0 0 lg lg" : "0"
                  }}
                  _first={{ borderTopRadius: "lg" }}
                  _last={{ borderBottomRadius: "lg" }}
                  onClick={() => handleToolSelect(tool)}
                  transition="all 0.2s"
                >
                  <HStack spacing={3}>
                    <Box
                      w="32px"
                      h="32px"
                      borderRadius="md"
                      overflow="hidden"
                      bg="gray.50"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      flexShrink={0}
                    >
                      <img
                        src={tool.logoUrl}
                        alt={`${tool.name} logo`}
                        style={{
                          width: '24px',
                          height: '24px',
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
                            parent.style.borderRadius = '4px';
                            parent.innerHTML = `<div style="font-size: 12px; font-weight: bold; color: #4A5568;">${tool.name.charAt(0).toUpperCase()}</div>`;
                          }
                        }}
                      />
                    </Box>
                    <Box flex={1}>
                      <HStack spacing={2} align="center">
                        <Text
                          fontSize="sm"
                          fontWeight="medium"
                          color="gray.800"
                          noOfLines={1}
                        >
                          {tool.name}
                        </Text>
                        <Badge
                          colorScheme="blue"
                          variant="subtle"
                          fontSize="xs"
                          size="sm"
                        >
                          {tool.category}
                        </Badge>
                      </HStack>
                      <Text
                        fontSize="xs"
                        color="gray.600"
                        noOfLines={1}
                        mt={0.5}
                      >
                        {tool.description}
                      </Text>
                    </Box>
                  </HStack>
                </Box>
              ))}
            </VStack>

            {/* Load More Button */}
            {visibleCount < filteredTools.length && (
              <Box
                p={2}
                textAlign="center"
                borderTop="1px solid"
                borderColor="gray.100"
                bg="gray.25"
                borderBottomRadius="lg"
              >
                <Button
                  size="xs"
                  variant="outline"
                  colorScheme="blue"
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    loadMore();
                  }}
                  _hover={{
                    bg: "blue.50",
                    borderColor: "blue.300"
                  }}
                >
                  Load More ({filteredTools.length - visibleCount} remaining)
                </Button>
              </Box>
            )}
          </Box>
        )}

        {/* No results message */}
        {searchTerm && !isDropdownOpen && filteredTools.length === 0 && (
          <Box
            position="absolute"
            top="100%"
            left={0}
            right={0}
            bg="white"
            borderRadius="lg"
            border="1px solid"
            borderColor="gray.200"
            boxShadow="lg"
            zIndex={1000}
            mt={1}
            p={4}
            textAlign="center"
          >
            <Text fontSize="sm" color="gray.500">
              No tools found matching "{searchTerm}"
            </Text>
          </Box>
        )}
      </Box>
    </Box>
  );
};
