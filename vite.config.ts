import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import cssInjectedByJs from "vite-plugin-css-injected-by-js";

export default ({ mode }) => {
  const isProduction = mode === "production";
  const fileNamePrefix = isProduction ? "index" : "test-index";

  return defineConfig({
    plugins: [react(), cssInjectedByJs()],
    define: {
      "process.env.NODE_ENV": JSON.stringify(
        isProduction ? "production" : "development"
      ),
    },
    build: {
      lib: {
        entry: "src/main.tsx", // your entry file
        name: "ChatCFIT", // your library's name
        formats: ["umd"],
        fileName: (format) => `${fileNamePrefix}.${format}.js`,
      },
    },
  });
};
