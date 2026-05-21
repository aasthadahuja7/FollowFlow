import { Box, Text, Flex, useColorModeValue } from "@chakra-ui/react";

const Logo = () => {
  const textColor = useColorModeValue("blue.600", "blue.300");
  const shadowColor = useColorModeValue("rgba(0, 0, 0, 0.1)", "rgba(255, 255, 255, 0.1)");

  return (
    <Flex align="center" justify="center" mt={4} bg="transparent">
      <Box position="relative" display="inline-block">
        <Text
          fontSize="3xl"
          fontWeight="extrabold"
          color={textColor}
          letterSpacing="tight"
          textShadow={`1px 1px ${shadowColor}`}
        >
          Follow<Text as="span" color="gray.600">Flow</Text>
        </Text>
      </Box>
    </Flex>
  );
};

export default Logo;
