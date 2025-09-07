import { Box, Container, Text, Button, Stack, VStack, useBreakpointValue } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { motion, LazyMotion, domAnimation } from 'framer-motion'
import { useState } from 'react'
import { IntegrationTool } from '../data/integrationTools'
import { IntegrationSearch } from '../components/IntegrationSearch'
import { WorkflowDiagram } from '../components/WorkflowDiagram'

// Consistent text style to match navbar
const textStyle = {
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  fontWeight: "normal",
  letterSpacing: "0.2px",
};

// Bold version of text style
const boldTextStyle = {
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  fontWeight: "bold",
  letterSpacing: "0.2px",
};

const headingStyle = {
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  letterSpacing: "0.2px",
};




// Styled components with motion
const MotionBox = motion(Box)
const MotionText = motion(Text)
const MotionStack = motion(Stack)

const Home = () => {
  const sloganFontSize = useBreakpointValue({ base: "3xl", sm: "4xl", md: "6xl", lg: "7xl" })

  // State for selected tool in workflow
  const [selectedTool, setSelectedTool] = useState<IntegrationTool | null>(null)

  const handleToolSelect = (tool: IntegrationTool) => {
    setSelectedTool(tool)
  }

  const handleToolAdded = () => {
    setSelectedTool(null) // Clear selection after adding to workflow
  }

  return (
    <LazyMotion features={domAnimation}>
      <Box style={{ paddingTop: "70px", paddingBottom: "30px" }} overflow="visible" minH="auto" display="flex" alignItems="flex-start">
        <Container maxW="7xl" px={{ base: 3, md: 8 }} mx="auto" position="relative" pb={{ base: 4, md: 8 }}>
          <MotionStack 
            gap={{ base: 4, md: 8 }} 
            align="center" 
            textAlign="center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            width="100%"
            style={{ paddingTop: "10px" }}
            mt={{ base: 4, md: 0 }}
          >
            {/* Simple Header */}
            <Box
              mt="40px"
              textAlign="center"
              mb={8}
                >
                  <Text
                    fontSize={sloganFontSize}
                    fontWeight="normal"
                    color="black"
                textAlign="center"
                mb={4}
                    {...headingStyle}
                  >
                Automate Your Recruiting Workflows
                  </Text>

                  <Text
                    fontSize={sloganFontSize}
                    fontWeight="normal"
                    color="black"
                textAlign="center"
                    {...headingStyle}
              >
                Close More Placements
                  </Text>

              {/* Simple underlines */}
              <Box
                display="flex"
                flexDirection="column"
                gap="8px"
                alignItems="center"
                mt={6}
              >
                <Box
                  h={{ base: "6px", sm: "8px", md: "12px" }}
                  bg="#b026ff"
                  borderRadius="full"
                  width="80%"
                />
                <Box
                  h={{ base: "6px", sm: "8px", md: "12px" }}
                  bg="#c160ff"
                  borderRadius="full"
                  width="60%"
                />
              </Box>
            </Box>

            <MotionText 
              fontSize={{ base: "md", sm: "lg", md: "xl" }}
              color="text.secondary" 
              maxW="2xl"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              px={{ base: 4, md: 0 }}
              lineHeight="1.6"
              {...textStyle}
            >
              Transform your business with Text2Agent - our innovative platform that converts natural language into autonomous AI agents, enabling effortless automation of complex workflows.
            </MotionText>

            <MotionText 
              fontSize={{ base: "md", sm: "lg", md: "xl" }}
              color="brand.500"
              maxW="2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              px={{ base: 4, md: 0 }}
              mt={{ base: 4, md: 6 }}
              {...boldTextStyle}
            >
              Ready to create your first autonomous agent with simple text instructions?
            </MotionText>

            <MotionStack 
              direction={{ base: 'column', sm: 'row' }} 
              gap={{ base: 3, md: 4 }}
              width={{ base: "100%", sm: "auto" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.5 }}
              px={{ base: 4, sm: 0 }}
              justifyContent="center"
              display="flex"
              flexWrap="nowrap"
            >
              <Link to="/text2agent" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                <Button 
                  size={{ base: "md", sm: "lg" }} 
                  variant="unstyled" 
                  color="black"
                  mx={2}
                  position="relative"
                  border="none"
                  outline="none"
                  boxShadow="none"
                  display="inline-block"
                  width={{ base: "100%", sm: "auto" }}
                  _after={{
                    content: '""',
                    position: 'absolute',
                    width: '0%',
                    height: '2px',
                    bottom: '0',
                    left: '0',
                    backgroundColor: 'brand.400',
                    transition: 'width 0.3s ease'
                  }}
                  _hover={{ 
                    transform: 'translateY(-2px)',
                    bg: 'transparent',
                    border: 'none',
                    outline: 'none',
                    boxShadow: 'none',
                    _after: {
                      width: '100%',
                      backgroundColor: 'brand.500',
                    }
                  }}
                  _active={{
                    outline: 'none',
                    boxShadow: 'none',
                    bg: 'transparent',
                  }}
                  _focus={{
                    boxShadow: "none",
                    outline: "none",
                    borderColor: "black",
                  }}
                  transition="all 0.3s ease"
                  {...boldTextStyle}
                >
                  Learn More
                </Button>
              </Link>
            </MotionStack>
                      </MotionStack>
          </Container>
      </Box>

      {/* Workflow Builder Section */}
      <Box py={{ base: 8, md: 12 }} bg="gray.50">
        <Container maxW="7xl" px={{ base: 4, md: 6 }}>
          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            mb={8}
          >
            <Text
              fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }}
              fontWeight="bold"
              color="gray.800"
              textAlign="center"
              mb={4}
              {...headingStyle}
            >
              Build Your Workflow
            </Text>
            <Text
              fontSize={{ base: "md", lg: "lg" }}
              color="gray.600"
              textAlign="center"
              maxW="3xl"
              mx="auto"
              {...textStyle}
            >
              Search for integration tools and drag them into your workflow to create automated processes.
              Connect tools together to build powerful recruitment workflows.
            </Text>
          </MotionBox>

          <VStack spacing={8} w="full" align="stretch">
            {/* Integration Search */}
            <Box>
              <Text
                fontSize="xl"
                fontWeight="bold"
                color="gray.800"
                mb={4}
              >
                Search Integration Tools
              </Text>
              <IntegrationSearch
                onToolSelect={handleToolSelect}
              />
            </Box>

            {/* Workflow Diagram */}
            <Box>
              <Text
                fontSize="xl"
                fontWeight="bold"
                color="gray.800"
                mb={4}
              >
                Workflow Canvas
              </Text>
              <WorkflowDiagram
                selectedTool={selectedTool}
                onToolAdded={handleToolAdded}
              />
            </Box>
          </VStack>
        </Container>
      </Box>

      {/* Learn More Section */}
      <Box py={{ base: 8, md: 16 }} bg="white">
        <Container maxW="7xl" px={{ base: 4, md: 6 }}>
          <MotionBox
            w="full"
            maxW="4xl"
            mx="auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            textAlign="center"
          >
            <MotionStack spacing={{ base: 5, md: 8 }} align="center">
              <MotionText
                fontSize={{ base: "md", md: "xl", lg: "2xl" }}
                color="gray.800"
                maxW="3xl"
                textAlign="center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                px={{ base: 2, md: 0 }}
                {...textStyle}
              >
                Experience how Text2Agent can simplify your AI agent development through natural language instructions.
              </MotionText>
              <Link to="/text2agent" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                <Button
                  size={{ base: "md", md: "lg" }}
                  bg="black"
                  backgroundColor="black !important"
                  color="white"
                  px={{ base: 5, md: 8 }}
                  py={{ base: 4, md: 6 }}
                  width={{ base: "100%", md: "auto" }}
                  fontSize={{ base: "md", md: "lg" }}
                  border="2px solid"
                  borderColor="black"
                  borderRadius="md"
                  boxShadow="md"
                  _hover={{
                    bg: "gray.800",
                    backgroundColor: "gray.800 !important",
                    transform: "translateY(-2px)",
                    boxShadow: "lg"
                  }}
                  _active={{
                    bg: "gray.900",
                    backgroundColor: "gray.900 !important",
                    transform: "translateY(0)",
                  }}
                  _focus={{
                    boxShadow: "none",
                    outline: "none",
                    borderColor: "black",
                  }}
                  _focusVisible={{
                    boxShadow: "none",
                    outline: "none",
                    borderColor: "black",
                  }}
                  transition="all 0.2s"
                  {...boldTextStyle}
                  css={{
                    backgroundColor: 'black',
                    '&:hover': {
                      backgroundColor: '#1A202C',
                    },
                    '&:focus': {
                      boxShadow: 'none',
                      outline: 'none',
                      borderColor: 'black',
                    }
                  }}
                >
                  Learn More
                </Button>
              </Link>
            </MotionStack>
          </MotionBox>
        </Container>
      </Box>
    </LazyMotion>
  )
}

// Remove or comment out the unused features array
// const features = [
//   ...
// ];

export default Home 