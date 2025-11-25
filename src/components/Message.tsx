import "katex/dist/katex.min.css";

import {
  Box,
  Heading,
  OrderedList,
  SkeletonText,
  Text,
  UnorderedList,
} from "@chakra-ui/react";
import { css } from "@emotion/react";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { CodeBlock } from "./CodeBlock";
import ReactMarkdown from "react-markdown";
import { useEffect, useState } from "react";
// import the flowtoken css in order to use the animations
type MessageProps = {
  message: string;
  handleScroll: () => void;
  hasParagraph?: boolean;
  animate?: boolean;
};
export function Message({
  message,
  handleScroll,
  hasParagraph = false,
  animate = false,
}: MessageProps) {
  const [displayed, setDisplayed] = useState(animate ? "" : message);

  useEffect(() => {
    if (!animate) {
      setDisplayed(message);
      handleScroll();

      return;
    }
    setDisplayed(""); // Reset for new animation
    const interval = setInterval(() => {
      setDisplayed((prev) => {
        if (prev.length < message.length) {
          return prev + message[prev.length];
        } else {
          clearInterval(interval);
          return prev;
        }
      });
      handleScroll();
    }, 18); // Adjust speed here (ms per char)
    return () => clearInterval(interval);
  }, [message, animate, handleScroll]);

  const processedData = preprocessLaTeX(displayed || "");

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeRaw, rehypeKatex]}
      components={{
        h1: ({ children }) => (
          <Heading size={"md"} py={2}>
            {children}
          </Heading>
        ),
        h2: ({ children }) => (
          <Heading size={"sm"} py={2}>
            {children}
          </Heading>
        ),
        h3: ({ children }) => (
          <Heading size={"sm"} py={2}>
            {children}
          </Heading>
        ),
        h4: ({ children }) => (
          <Heading size={"xs"} py={2}>
            {children}
          </Heading>
        ),
        h5: ({ children }) => (
          <Heading size={"xs"} py={2}>
            {children}
          </Heading>
        ),
        h6: ({ children }) => (
          <Heading size={"xs"} py={2}>
            {children}
          </Heading>
        ),
        hr: () => <br />,
        pre: ({ children }) => (
          <pre
            style={{
              width: "100%",
              whiteSpace: "pre-wrap",
            }}
          >
            {children}
          </pre>
        ),
        p: ({ children }) => (
          <Text as={"p"} textIndent={hasParagraph ? "2em" : "unset"}>
            {children}
          </Text>
        ),
        ul: ({ children }) => (
          <UnorderedList py={4} pl={4} w={"full"}>
            {children}
          </UnorderedList>
        ),
        ol: ({ children }) => (
          <OrderedList py={4} pl={4} w={"full"}>
            {children}
          </OrderedList>
        ),
        table: ({ children }) => (
          <Box
            className="table-wrapper no-scroll"
            css={css`
              .table-wrapper {
                overflow: scroll;
                line-height: 1.5;
                padding: 16px 8px;
                box-sizing: border-box;
                width: 100%;
                max-width: 840px;
                table {
                  border-collapse: separate;
                  border-spacing: 0;
                  table-layout: fixed;
                }

                thead th {
                  vertical-align: bottom;
                }

                th,
                caption {
                  text-align: start;
                }

                caption {
                  margin-block: 0.75rem;
                }

                thead th:not(:first-child),
                td {
                  text-align: end;
                }

                thead {
                  background: #f0eef6;
                }

                tfoot {
                  background: #f0eef6;
                }

                tbody th {
                  background: white;
                }

                thead th,
                tfoot th {
                  background: #f0eef6;
                }

                /* Apply bottom and right borders to table cells */
                th,
                td {
                  padding: 0.25rem 0.75rem;
                  vertical-align: baseline;
                  border-bottom: 1px solid #f2f0fa; /* Bottom border */
                  border-right: 1px solid #f2f0fa; /* Right border */
                }

                /*  apply left border to the first cell in each row  */
                tr td:first-child,
                tr th:first-child {
                  border-left: 1px solid #f2f0fa;
                }

                /* Add a top border to each */
                tr th {
                  border-top: 1px solid #f2f0fa;
                }

                tr:first-child th:first-child {
                  border-top-left-radius: 8px;
                }

                tr:first-child th:last-child {
                  border-top-right-radius: 8px;
                }

                tr:last-child td:first-child {
                  border-bottom-left-radius: 8px;
                }

                tr:last-child td:last-child {
                  border-bottom-right-radius: 8px;
                }
              }
            `}
          >
            <table>{children}</table>
          </Box>
        ),
        a: (props) => (
          <a
            {...props}
            target="_blank"
            rel="noreferrer"
            style={{ color: "#3182ce" }}
          />
        ),
        code: ({ className, children }) => (
          <CodeBlock children={children} className={className} />
        ),
        // @ts-ignore
        loading: () => (
          <SkeletonText
            noOfLines={3}
            spacing="3"
            skeletonHeight="2"
            w={"full"}
          />
        ),
      }}
    >
      {processedData}
    </ReactMarkdown>
  );
}

// Preprocess LaTeX equations to be rendered by KaTeX
// ref: https://github.com/remarkjs/react-markdown/issues/785
const preprocessLaTeX = (content: string) => {
  const blockProcessedContent = content.replace(
    /\\\[([\s\S]*?)\\\]/g,
    (_, equation) => `$$${equation}$$`
  );
  const inlineProcessedContent = blockProcessedContent.replace(
    /\\\(([\s\S]*?)\\\)/g,
    (_, equation) => `$${equation}$`
  );
  return inlineProcessedContent;
};
