import { useRef, useCallback } from "react";
import { Flex, Box, Avatar } from "@chakra-ui/react";
import { MessageType } from "./Chat";

import { Message } from "./Message";

interface ChatMessageProps {
  messages: MessageType[];
}

const ChatMessages = ({ messages }: ChatMessageProps) => {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = useCallback(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
    }
  }, []);

  return (
    <Flex
      backgroundColor="chatBackground"
      color={"white"}
      h="100%"
      flex={1}
      minH={400}
      maxH={400}
      fontFamily={"'Inter', sans-serif"}
      overflowY="auto"
      scrollBehavior="smooth"
      flexDirection="column"
      ref={messagesEndRef}
      px={"24px"}
      py={"24px"}
    >
      {messages.map((message, index) => (
        <Box
          maxW={"99%"}
          key={index}
          alignSelf={message.type === "human" ? "end" : "start"}
        >
          <Flex>
            {message.type !== "human" ? (
              <Avatar
                src=""
                h="42px"
                w="42px"
                mr="12px"
                mb="6px"
              />
            ) : null}
            <Box
              bg={message.type === "human" ? "userBackground" : "aiBackground"}
              color={message.type === "human" ? "userFontColor" : "aiFontColor"}
              w="fit-content"
              py={"12px"}
              px={"14px"}
              borderRadius="10px"
              overflow="hidden"
              mb={"12px"}
              fontSize={"14px"}
              boxShadow={"md"}
              lineHeight={"1.5"}
            >
              <Message
                message={message.message}
                animate={message.type === "ai" && index === messages.length - 1}
                handleScroll={handleScroll}
              />
            </Box>
          </Flex>
        </Box>
      ))}
    </Flex>
  );
};

export default ChatMessages;
