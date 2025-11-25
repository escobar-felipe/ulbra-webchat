import { Flex, Box, Button, Spacer, Text, Avatar } from "@chakra-ui/react";
import { BsX } from "react-icons/bs";

interface ChatProps {
  div: boolean;
  popChat: [any, Boolean];
}

const ChatNavbar = (props: ChatProps) => {
  const [setPopChat, popChat] = props.popChat;

  const navbarStyles = {
    w: "100%",
    h: "fit-content",
    m: "0",
    background: "chatBackground",
    borderTopRadius: "10px",
    position: "relative",
  };

  return (
    <Flex sx={navbarStyles} px="24px" pt={"24px"}>
      <Flex w="100%" textAlign="left" alignItems="center">
        <Box borderRadius="full" bottom="0" right="0"></Box>
        <Spacer />
        <Flex w="100%" mb={"8px"} overflow="hidden" gap={"12px"}>
          <Avatar
            src={""
            }
            h="42px"
            w="42px"
          />
          <Flex flexDirection={"column"} align="flex-start">
            <Text
              fontFamily="'Inter', sans-serif"
              fontSize="xl"
              color="knowledgeBaseName"
              as="b"
            >
              PAC
            </Text>
            <Text
              fontSize="12px"
              color="knowledgeBaseDescriptionColor"
              as="b"
              fontFamily="'Inter', sans-serif"
              mt="4px"
              fontWeight={"600"}
              width="100%"
            >
              Base de dados projeto academia da cidade
            </Text>
          </Flex>
        </Flex>
        <Spacer />

        {!props.div && (
          <Button
            variant="unstyled"
            position="absolute"
            top="5px"
            right="5px"
            leftIcon={<BsX size={"28px"} />}
            _hover={{
              color: "grey.100",
            }}
            iconSpacing={0}
            color={"grey.200"}
            onClick={() => {
              setPopChat(!popChat);
            }}
          ></Button>
        )}
      </Flex>
    </Flex>
  );
};

export default ChatNavbar;
