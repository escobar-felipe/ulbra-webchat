import { Flex } from "@chakra-ui/react";
import { useState, useRef } from "react";
import ChatNavbar from "./ChatNavbar";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

export interface MessageType {
  created_at: Date | string | number;
  message: string;
  type: string;
}

interface ChatProps {
  div: boolean;
  popChat: [any, boolean]; // Boolean should be lowercase
}

const isProd = process.env.NODE_ENV === "production" ? "apiprod" : "apidev";

const Chat = (props: ChatProps) => {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addMessage = async (message: MessageType) => {
    setIsLoading(true);
    setMessages((prev) => [...prev, message]);

    let raw = JSON.stringify({
      query: message.message,
    });

    let myHeaders = new Headers();
    myHeaders.append("accept", "text/event-stream");
    myHeaders.append("Content-Type", "application/json");

    let requestOptions: RequestInit = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow" as RequestRedirect, // Explicitly type cast the string to RequestRedirect
    };

    let lastMessage: MessageType = {
      type: "ai",
      message: "",
      created_at: Date.now(),
    };

    fetch(
      `https://${isProd}.gptmax.ai/embedding/async/conversation`,
      requestOptions
    )
      .then(async (response) => {
        if (response.status === 200) {
          if (!response.body) {
            throw new Error("Response body is null or undefined.");
          }

          const reader = response.body.getReader();

          while (true) {
            const { done, value } = await reader.read();

            if (done) {
              break;
            }

            const chunk = new TextDecoder().decode(value);

            lastMessage.message += chunk;
          }
          setMessages((prev) => [...prev, lastMessage]);
        } else {
          let data: any = await response.json();
          const error_msg = {
            type: "ai",
            message: data["detail"],
            created_at: Date.now(),
          };
          setMessages((prev) => [...prev, error_msg]);
        }
      })
      .catch((error) => {
        const error_msg = {
          type: "ai",
          message: error.message,
          created_at: Date.now(),
        };
        setMessages((prev) => [...prev, error_msg]);
      })
      .finally(() => {
        setIsLoading(false);
        setTimeout(() => {
          inputRef.current?.focus();
        }, 600);
      });
  };

  return (
    <Flex
      transition={"all .3s ease"}
      width={props.div ? ["100%"] : ["90vw", "400px"]}
      height={props.div ? ["100%"] : ["80vh", "600px"]}
      margin={props.div ? "0" : "20px 20px 20px 20px"}
      direction="column"
      backgroundColor="chatBackground"
      borderRadius={"20px"}
      flex={1}
      minH={props.div ? ["70vh", "600px"] : ["80vh", "600px"]}
      maxH={props.div ? ["70vh", "600px"] : ["80vh", "600px"]}
      boxShadow={"md"}
    >
        <Flex
          transition={"all .3s ease"}
          flexDir={"column"}
          flex={1}
          justify={"space-between"}
          w={"100%"}
        >
          <ChatNavbar div={props.div} popChat={props.popChat} />
          {messages.length > 0 && <ChatMessages messages={messages} />}
          <ChatInput
            addMessage={addMessage}
            ref={inputRef}
            isLoading={isLoading}
          />
        </Flex>
    </Flex>
  );
};

export default Chat;
