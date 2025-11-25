import { Flex, Button } from "@chakra-ui/react";
import { Chat_icon } from "../styles/icon"; // Update the import

interface ChatButtonProps {
  popChat: [any, boolean];
}

const ChatButton = (props: ChatButtonProps) => {
  const chatStyle = {
    borderRadius: "full",
    width: "4.5em",
    height: "4.5em",
    margin: "20px 20px 20px 20px",
    _hover: { bg: "openChatIconBackground", opacity: 1 },
  };

  const [setPopChat, popChat] = props.popChat;

  return (
    <Flex>
      <Button
        display={popChat ? "none" : "flex"}
        sx={chatStyle}
        backgroundColor={"openChatIconBackground"}
        opacity={"0.5"}
        onClick={() => {
          setPopChat(!popChat);
        }}
      >
        <Chat_icon h="28px" w="28px" />{" "}
      </Button>
    </Flex>
  );
};

export default ChatButton;
