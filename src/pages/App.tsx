import { Flex, Box } from "@chakra-ui/react";
import ChatButton from "../components/ChatButton";
import Chat from "../components/Chat";
import { useState } from "react";

interface AppProps {
  div: boolean;
}

const App = (props: AppProps) => {
  const [popChat, setPopChat] = useState(false);
  const containerStyle = {
    position: "absolute", // Makes this container a context for absolute positioning
    height: "100vh", // Occupies the full viewport height
    width: "100vw",
    zIndex: "99999",
    pointerEvents: "none",
  };

  const flexContainer = {
    position: "absolute",
    flexDirection: "column",
    right: 0,
    bottom: 0,
    alignItems: "flex-end", // Aligns items to the right side
    pointerEvents: "all",
  };

  if (props.div) {
    return (
      <Flex pointerEvents="all" h="100%" w="100%">
        <Chat div={props.div} popChat={[setPopChat, popChat]} />
      </Flex>
    );
  } else {
    return (
      <Box sx={containerStyle}>
        <Flex sx={flexContainer}>
          {popChat && <Chat div={props.div} popChat={[setPopChat, popChat]} />}
          <ChatButton popChat={[setPopChat, popChat]} />
        </Flex>
      </Box>
    );
  }
};

export default App;
