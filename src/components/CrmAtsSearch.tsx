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
} from '@chakra-ui/react';
import { FaSearch } from 'react-icons/fa';
import { IntegrationTool, integrationTools } from '../data/integrationTools';

const textStyle = {
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  fontWeight: "normal",
  letterSpacing: "0.2px",
};

interface CrmAtsSearchProps {
  onToolSelect?: (tool: IntegrationTool) => void;
}

export const CrmAtsSearch: React.FC<CrmAtsSearchProps> = ({
  onToolSelect
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTools, setFilteredTools] = useState<IntegrationTool[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(10);
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter only CRM/ATS tools
  const crmAtsTools = integrationTools.filter(tool => tool.category === 'CRM / ATS');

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

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredTools([]);
      setVisibleCount(10);
      setIsDropdownOpen(false);
    } else {
      const filtered = crmAtsTools.filter(tool =>
        tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredTools(filtered);
      setVisibleCount(10);
      setIsDropdownOpen(filtered.length > 0);
    }
  }, [searchTerm, crmAtsTools]);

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
      <Box>
        <InputGroup size="lg">
          <InputLeftElement pointerEvents="none">
            <FaSearch color="gray.400" />
          </InputLeftElement>
          <Input
            placeholder="Search your CRM/ATS system..."
            value={searchTerm}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            bg="white"
            border="2px solid"
            borderColor="gray.200"
            _hover={{ borderColor: "gray.300", boxShadow: "md" }}
            _focus={{ borderColor: "blue.400", boxShadow: "0 0 0 1px #3182ce", outline: "none" }}
            borderRadius="lg"
            fontSize="md"
            {...textStyle}
          />
        </InputGroup>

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
                      w="32px" h="32px" borderRadius="md" overflow="hidden" bg="gray.50"
                      display="flex" alignItems="center" justifyContent="center" flexShrink={0}
                    >
                      <img
                        src={tool.logoUrl}
                        alt={`${tool.name} logo`}
                        style={{ width: '24px', height: '24px', objectFit: 'contain' }}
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
                        <Text fontSize="sm" fontWeight="medium" color="gray.800" noOfLines={1}>
                          {tool.name}
                        </Text>
                        <Badge colorScheme="purple" variant="subtle" fontSize="xs" size="sm">
                          CRM/ATS
                        </Badge>
                      </HStack>
                      <Text fontSize="xs" color="gray.600" noOfLines={1} mt={0.5}>
                        {tool.description}
                      </Text>
                    </Box>
                  </HStack>
                </Box>
              ))}
            </VStack>

            {visibleCount < filteredTools.length && (
              <Box
                p={2}
                textAlign="center"
                borderTop="1px solid"
                borderColor="gray.100"
                bg="gray.25"
                borderBottomRadius="lg"
              >
                <Text
                  fontSize="xs"
                  color="blue.600"
                  cursor="pointer"
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    loadMore();
                  }}
                  _hover={{ textDecoration: "underline" }}
                >
                  Load More ({filteredTools.length - visibleCount} remaining)
                </Text>
              </Box>
            )}
          </Box>
        )}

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
              No CRM/ATS systems found matching "{searchTerm}"
            </Text>
          </Box>
        )}
      </Box>
    </Box>
  );
};
