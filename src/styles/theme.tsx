import {
  extendTheme,
  StyleFunctionProps,
  withDefaultColorScheme,
} from "@chakra-ui/react";

export const baseTheme = extendTheme(
  withDefaultColorScheme({
    colorScheme: "green",
  }),
  {
    config: {
      cssVarPrefix: "gpt-max-widget",
    },
    components: {
      Button: {
        variants: {
          solid: ({ colorScheme }: StyleFunctionProps) => {
            return {
              bgColor: `${colorScheme}.300`,
              fontWeight: "bold",
              _hover: {
                bgColor: `${colorScheme}.400`,
                textDecoration: "none",
              },
            };
          },
          outline: ({ colorScheme }: StyleFunctionProps) => {
            return {
              borderColor: `${colorScheme}.300`,
              color: `${colorScheme}.300`,
              _hover: {
                borderColor: `${colorScheme}.500`,
                textDecoration: "none",
              },
            };
          },
          ghost: ({}: StyleFunctionProps) => {
            return {
              _hover: {
                textDecoration: "none",
              },
            };
          },
          link: ({}: StyleFunctionProps) => {
            return {
              _hover: {},
            };
          },
        },
        sizes: {
          xl: {
            px: "40px",
            py: "17px",
            borderRadius: "6px",
            fontSize: "lg",
            height: "61px",
            fontWeight: "semibold",
          },
          md: {
            px: "24px",
            py: "12px",
            borderRadius: "6px",
            fontSize: "sm",
            height: "48px",
            fontWeight: "semibold",
          },
          sm: {
            px: "16px",
            py: "10px",
            borderRadius: "6px",
            fontSize: "sm",
            height: "41px",
            fontWeight: "semibold",
          },
        },
      },
    },
    colors: {
      green: {
        rgba100: "rgba(77, 249, 174, 0.24)",
        200: "#7CF9C2",
        300: "#4DF9AE",
        400: "#47E7A2",
      },
      grey: {
        25: "#716E84",
        50: "#726D8F",
        100: "#8D88B5",
        200: "#726C97",
        300: "#58537A",
        400: "#403C5D",
        500: "#322F4D",
        600: "#2A2740",
        900: "#222034",
        950: "#1B1929",
      },
      pink: {
        300: "#F86078",
      },
    },
  }
);
