import ReactDOM from "react-dom/client";
import root from "react-shadow/emotion";
import { CSSReset } from "@chakra-ui/react";
import App from "./pages/App";
import { DynamicThemeProvider } from "./context/dynamicThemeContext";

// Find script tag, get id and create new div widget-gptmax
const targetDivId = "cfit-webchat"; // Replace with your actual target div ID
const targetDiv = document.getElementById(targetDivId);

if (targetDiv) {
  const shadowRoot = targetDiv.attachShadow({ mode: "open" });

  ReactDOM.createRoot(shadowRoot).render(
    <root.div style={{ height: "100%", minHeight: "460px", width: "100%" }}>
        <DynamicThemeProvider>
          <CSSReset />
          <App div={true} />
        </DynamicThemeProvider>
    </root.div>
  );
} else {
  const div = document.createElement("div");
  div.id = "widget-gptmax";
  div.style.width = "100%";
  div.style.position = "fixed";
  div.style.height = "100%";
  div.style.zIndex = "99999";
  div.style.pointerEvents = "none";
  document.body.insertBefore(div, document.body.firstChild);

  const shadowRoot = div.attachShadow({ mode: "open" });

  ReactDOM.createRoot(shadowRoot).render(
    <root.div>
        <DynamicThemeProvider>
          <CSSReset />
          <App div={false} />
        </DynamicThemeProvider>
    </root.div>
  );
}
