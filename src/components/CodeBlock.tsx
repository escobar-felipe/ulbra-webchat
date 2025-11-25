import { Flex, Icon, IconButton, Text } from "@chakra-ui/react";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { duotoneLight } from "react-syntax-highlighter/dist/cjs/styles/prism";

import { CopyIcon } from "../styles/icon";

interface CodeBlockProps {
  className?: string;
  children?: React.ReactNode;
}

export function CodeBlock({ className, children }: CodeBlockProps) {
  const match = /language-(\w+)/.exec(className || "");
  const language = match ? match[1] : undefined;
  const code = String(children).replace(/\n$/, "");

  const copyToClipboard = () => {
    navigator.clipboard
      .writeText(String(children))
      .catch((error) => console.log("Falha ao copiar: ", error));
  };

  if (!language) {
    return <code className={className}>{children}</code>;
  }

  return (
    <Flex
      overflow={"hidden"}
      borderRadius={"8px"}
      my={"24px"}
      bgColor="gray.100"
      flexDirection={"column"}
      w={"full"}
    >
      <Flex
        px={"20px"}
        py={"8px"}
        bgColor="gray.100"
        mt={"12px"}
        justify={"space-between"}
        w={"full"}
      >
        <Text textTransform={"capitalize"} fontWeight={"bold"}>
          {language}
        </Text>

        <IconButton
          aria-label="Copiar Texto"
          variant={"ghost"}
          size={"sm"}
          icon={<Icon as={CopyIcon} h={"21px"} w={"21px"} color="gray.500" />}
          onClick={copyToClipboard}
        />
      </Flex>
      <SyntaxHighlighter
        style={duotoneLight}
        customStyle={{
          marginBottom: 0,
          backgroundColor: "rgb(250, 248, 245)",
        }}
        lineNumberStyle={{
          color: "#001945",
          marginRight: "20px",
        }}
        showInlineLineNumbers={false}
        language={language}
        PreTag="div"
        showLineNumbers
        wrapLines
      >
        {code}
      </SyntaxHighlighter>
    </Flex>
  );
}
