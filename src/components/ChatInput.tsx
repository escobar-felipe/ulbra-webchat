import { useState } from "react";
import {
  Flex,
  Input,
  InputGroup,
  Button,
  Icon,
  useTheme,
  forwardRef,
  FlexProps,
} from "@chakra-ui/react";
import { Loading, Send_icon } from "../styles/icon";
import { MessageType } from "./Chat";

interface ChatInputProps {
  addMessage: (message: MessageType) => Promise<void>;
  isLoading: boolean;
}

const ChatInput = forwardRef((props: ChatInputProps, ref) => {
  const { addMessage, isLoading } = props;

  const theme = useTheme();
  // Define the styles for the input field
  const inputStyles = {
    textColor: "sendMessageFontColor",
    bgColor: "sendMessageBackground",
    fontFamily: "'Inter', sans-serif",
    borderColor: "transparent",
    transition: "all .3s ease",
    _placeholder: { color: "grey.200", fontSize: "14px" },
    flexGrow: 1,
    m: "2",
    _hover: {
      borderColor: "hoverInputColor",
      textDecoration: "none",
      transition: "all .3s ease",
    },
    _focus: {
      borderColor: "hoverInputColor",
      boxShadow: `0 0 0 1px ${theme.colors.hoverInputColor}`,
    },
    _focusVisible: {
      borderColor: "hoverInputColor",
    },
    paddingTop: "12px",
    paddingBottom: "12px",
    paddingRight: "40px",
    height: "48px",
  };

  const [inputValue, setInputValue] = useState("");

  const handleClick: FlexProps["onSubmit"] = (event) => {
    if (event) {
      event.preventDefault(); // Prevent the page from refreshing
    }
    if (!inputValue) {
      return false;
    }
    addMessage({
      created_at: Date.now(),
      message: inputValue,
      type: "human",
    });

    // Optionally, clear the input field after sending
    setInputValue("");
  };

  return (
    <Flex
      as="form"
      onSubmit={handleClick}
      background="chatBackground"
      borderBottomRadius="10px"
      px={2}
      pb={2}
      align="center"
      pr="12px"
      flexDirection={"column"}
      position={"relative"}
    >
      {isLoading ? (
        <Flex position={"absolute"} top={"-32px"} left={"24px"}>
          <Icon
            as={Loading({
              color1: theme.colors.loadingAiMsgColor1,
              color2: theme.colors.loadingAiMsgColor2,
              bgColor: theme.colors.loadingAiMsgBgColor,
            })}
            w="46px"
            h="100%"
          />
        </Flex>
      ) : null}

      <InputGroup
        alignItems="center"
        gap="12px"
        flexGrow={1}
        position="relative"
      >
        <Input
          placeholder="Envie a sua mensagem"
          textColor={"sendMessageFontColor"}
          value={inputValue}
          isDisabled={isLoading}
          onChange={(e: any) => setInputValue(e.target.value)}
          sx={inputStyles}
          ref={ref}
        />

        <Button
          variant="link"
          type="submit"
          iconSpacing={0}
          position="absolute"
          right="12px"
          top="50%"
          color="iconColor"
          transform="translateY(-50%)"
          isDisabled={isLoading}
        >
          <Send_icon
            h="18px"
            w="18px"
            transition={"all .2s ease"}
            _hover={{
              stroke: "iconColor",
              opacity: "1",
            }}
          />
        </Button>
      </InputGroup>
    </Flex>
  );
});

export default ChatInput;
