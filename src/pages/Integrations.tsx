import { Box, Container, Text, Stack, useBreakpointValue, Input, InputGroup, InputLeftElement, SimpleGrid, Card, CardBody, Badge, Select, HStack, Tag, TagLabel, TagCloseButton } from '@chakra-ui/react'
import { motion, LazyMotion, domAnimation } from 'framer-motion'
import { FaSearch } from 'react-icons/fa'
import { useState, useEffect } from 'react'
import { IntegrationTool, integrationTools as allIntegrationTools } from '../data/integrationTools'

// Consistent text style to match navbar
const textStyle = {
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  fontWeight: "normal",
  letterSpacing: "0.2px",
};


// Heading style
const headingStyle = {
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  letterSpacing: "0.2px",
};

// Styled components with motion
const MotionBox = motion(Box)
const MotionStack = motion(Stack)

const Integrations = () => {
  const sloganFontSize = useBreakpointValue({ base: "3xl", sm: "4xl", md: "6xl", lg: "7xl" })

  // Search and filtering state
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [filteredTools, setFilteredTools] = useState<IntegrationTool[]>(allIntegrationTools)

  // Get unique categories
  const allCategories = Array.from(new Set(allIntegrationTools.map(tool => tool.category))).sort()

  // Filter tools based on search term and selected categories
  useEffect(() => {
    let filtered = allIntegrationTools

    // Apply category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(tool => selectedCategories.includes(tool.category))
    }

    // Apply search filter
    if (searchTerm.trim() !== '') {
      filtered = filtered.filter(tool =>
        tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredTools(filtered)
  }, [searchTerm, selectedCategories])

  // Handle category selection
  const handleCategoryAdd = (category: string) => {
    if (!selectedCategories.includes(category)) {
      setSelectedCategories([...selectedCategories, category])
    }
  }

  const handleCategoryRemove = (category: string) => {
    setSelectedCategories(selectedCategories.filter(cat => cat !== category))
  }

  const handleClearAllCategories = () => {
    setSelectedCategories([])
  }

  return (
    <LazyMotion features={domAnimation}>
      <Box style={{ paddingTop: "70px", paddingBottom: "50px" }} overflow="visible" minH="auto" display="flex" alignItems="flex-start">
        <Container maxW="7xl" px={{ base: 3, md: 8 }} mx="auto" position="relative" pb={{ base: 4, md: 8 }}>
          <MotionStack
            gap={{ base: 6, md: 8 }}
            align="center"
            textAlign="center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            width="100%"
            style={{ paddingTop: "20px" }}
            mt={{ base: 4, md: 0 }}
          >
            {/* Page Title */}
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Text
                fontSize={sloganFontSize}
                fontWeight="normal"
                color="black"
                textAlign="center"
                mb={4}
                {...headingStyle}
              >
                Integration Tools
              </Text>

              <Text
                fontSize={{ base: "md", sm: "lg", md: "xl" }}
                color="text.secondary"
                maxW="3xl"
                mx="auto"
                mb={8}
                {...textStyle}
              >
                Discover and connect the perfect tools to enhance your recruitment workflows.
                Search through our comprehensive database of integration partners.
              </Text>
            </MotionBox>

            {/* Integration Tools Search Section */}
            <Box py={{ base: 8, md: 12 }} bg="gray.50" w="100%" borderRadius="xl">
              <Container maxW="7xl" px={{ base: 4, md: 6 }}>
                <MotionBox
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  width="100%"
                >
                  <Box
                    display="flex"
                    flexDirection={{ base: "column", lg: "row" }}
                    alignItems={{ base: "flex-start", lg: "center" }}
                    gap={{ base: 6, lg: 8 }}
                    mb={8}
                    pt={{ base: 8, md: 12 }}
                  >
                    <Box flex="1">
                      <Text
                        fontSize={{ base: "xl", md: "2xl", lg: "3xl" }}
                        fontWeight="bold"
                        color="gray.800"
                        mb={2}
                        {...headingStyle}
                      >
                        Find any of your integration tools to add to your workflow
                      </Text>
                      <Text
                        fontSize={{ base: "md", lg: "lg" }}
                        color="gray.600"
                        {...textStyle}
                      >
                        Search and connect your favorite tools to build powerful automated workflows.
                        Browse by category or search for specific tools.
                      </Text>
                    </Box>

                    <Box
                      flex={{ base: "1", lg: "0 0 400px" }}
                      maxW={{ base: "100%", lg: "400px" }}
                    >
                      <InputGroup size="lg">
                        <InputLeftElement pointerEvents="none">
                          <FaSearch color="gray.400" />
                        </InputLeftElement>
                        <Input
                          placeholder="Search integration tools..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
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
                    </Box>
                  </Box>

                  {/* Category Filter */}
                  <Box mt={6}>
                    <Text
                      fontSize="lg"
                      fontWeight="semibold"
                      color="gray.700"
                      mb={3}
                    >
                      Filter by Category
                    </Text>

                    <Box mb={4}>
                      <HStack spacing={2} flexWrap="wrap" align="center">
                        <Select
                          placeholder="Add category filter"
                          size="md"
                          maxW="300px"
                          onChange={(e) => {
                            if (e.target.value) {
                              handleCategoryAdd(e.target.value)
                              e.target.value = '' // Reset select
                            }
                          }}
                          bg="white"
                          border="1px solid"
                          borderColor="gray.300"
                        >
                          {allCategories.map(category => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </Select>

                        {selectedCategories.length > 0 && (
                          <Text
                            fontSize="sm"
                            color="blue.600"
                            cursor="pointer"
                            onClick={handleClearAllCategories}
                            _hover={{ textDecoration: "underline" }}
                            ml={2}
                          >
                            Clear All
                          </Text>
                        )}
                      </HStack>
                    </Box>

                    {/* Selected Categories Tags */}
                    {selectedCategories.length > 0 && (
                      <Box mb={4}>
                        <HStack spacing={2} flexWrap="wrap">
                          {selectedCategories.map(category => (
                            <Tag
                              key={category}
                              size="md"
                              variant="solid"
                              colorScheme="blue"
                              borderRadius="full"
                            >
                              <TagLabel>{category}</TagLabel>
                              <TagCloseButton onClick={() => handleCategoryRemove(category)} />
                            </Tag>
                          ))}
                        </HStack>
                      </Box>
                    )}

                    {/* Results Count */}
                    <Text
                      fontSize="sm"
                      color="gray.600"
                      {...textStyle}
                    >
                      Showing {filteredTools.length} of {allIntegrationTools.length} integrations
                      {selectedCategories.length > 0 && ` in ${selectedCategories.length} selected categories`}
                    </Text>
                  </Box>

                  {/* Integration Tools Grid */}
                  <Box>
                    {filteredTools.length === 0 ? (
                      <Box
                        bg="white"
                        borderRadius="xl"
                        border="1px solid"
                        borderColor="gray.200"
                        p={8}
                        textAlign="center"
                        minH="300px"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                      >
                        <Box>
                          <Text
                            fontSize="lg"
                            color="gray.500"
                            mb={2}
                            {...textStyle}
                          >
                            No tools found
                          </Text>
                          <Text
                            fontSize="sm"
                            color="gray.400"
                            {...textStyle}
                          >
                            Try adjusting your search terms or browse categories
                          </Text>
                        </Box>
                      </Box>
                    ) : (
                      <SimpleGrid
                        columns={{ base: 1, sm: 2, md: 3, lg: 4, xl: 4 }}
                        spacing={6}
                        w="full"
                      >
                        {filteredTools.map((tool) => (
                          <MotionBox
                            key={tool.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            whileHover={{ y: -4, transition: { duration: 0.2 } }}
                          >
                            <Card
                              bg="white"
                              border="1px solid"
                              borderColor="gray.200"
                              borderRadius="xl"
                              overflow="hidden"
                              minHeight="260px"
                              height="260px"
                              display="flex"
                              flexDirection="column"
                              _hover={{
                                borderColor: "blue.300",
                                boxShadow: "lg",
                                transform: "translateY(-2px)"
                              }}
                              transition="all 0.3s"
                              cursor="pointer"
                            >
                              <CardBody
                                p={6}
                                flex="1"
                                display="flex"
                                flexDirection="column"
                                justifyContent="space-between"
                              >
                                <Box
                                  display="flex"
                                  alignItems="center"
                                  mb={4}
                                  flexShrink={0}
                                >
                                  <Box
                                    w="52px"
                                    h="52px"
                                    borderRadius="lg"
                                    overflow="hidden"
                                    bg="gray.50"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                    mr={4}
                                    flexShrink={0}
                                    position="relative"
                                  >
                                    {/* Loading skeleton */}
                                    <Box
                                      data-skeleton
                                      position="absolute"
                                      w="36px"
                                      h="36px"
                                      bg="gray.200"
                                      borderRadius="md"
                                      opacity={0.7}
                                    />

                                    <img
                                      src={tool.logoUrl}
                                      alt={`${tool.name} logo`}
                                      style={{
                                        width: '36px',
                                        height: '36px',
                                        objectFit: 'contain',
                                        position: 'relative',
                                        zIndex: 1
                                      }}
                                      onLoad={(e) => {
                                        // Remove loading skeleton when image loads
                                        const target = e.target as HTMLImageElement;
                                        const parent = target.parentElement;
                                        if (parent) {
                                          const skeleton = parent.querySelector('[data-skeleton]');
                                          if (skeleton) {
                                            skeleton.remove();
                                          }
                                        }
                                      }}
                                      onError={(e) => {
                                        // Fallback if logo fails to load
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'none';
                                        const parent = target.parentElement;
                                        if (parent) {
                                          parent.style.display = 'flex';
                                          parent.style.alignItems = 'center';
                                          parent.style.justifyContent = 'center';
                                          parent.style.backgroundColor = '#E2E8F0';
                                          parent.style.borderRadius = '8px';
                                          parent.innerHTML = `<div style="font-size: 18px; font-weight: bold; color: #4A5568;">${tool.name.charAt(0).toUpperCase()}</div>`;
                                        }
                                      }}
                                    />
                                  </Box>
                                  <Box flex="1" minW={0}>
                                    <Text
                                      fontSize="xl"
                                      fontWeight="bold"
                                      color="gray.800"
                                      flex="1"
                                      minW={0}
                                      lineHeight="1.2"
                                      wordBreak="break-word"
                                    >
                                      {tool.name}
                                    </Text>
                                    <Badge
                                      colorScheme="blue"
                                      variant="subtle"
                                      fontSize="xs"
                                      mt={2}
                                      flexShrink={0}
                                    >
                                      {tool.category}
                                    </Badge>
                                  </Box>
                                </Box>

                                <Text
                                  fontSize="sm"
                                  color="gray.600"
                                  lineHeight="1.5"
                                  noOfLines={5}
                                  flex="1"
                                  {...textStyle}
                                >
                                  {tool.description}
                                </Text>
                              </CardBody>
                            </Card>
                          </MotionBox>
                        ))}
                      </SimpleGrid>
                    )}
                  </Box>
                </MotionBox>
              </Container>
            </Box>
          </MotionStack>
        </Container>
      </Box>
    </LazyMotion>
  )
}

export default Integrations
