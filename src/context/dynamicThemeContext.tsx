import {
  useContext,
  createContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { ThemeProvider, extendTheme } from "@chakra-ui/react";
import { baseTheme } from "../styles/theme";

const DynamicThemeContext = createContext({});

export const DynamicThemeProvider = ({ children }: { children: ReactNode }) => {
  const [dynamicTheme, setDynamicTheme] = useState(extendTheme({}));

  useEffect(() => {

      // Create a new theme object based on knowledgeBase properties
      const newTheme = extendTheme(baseTheme, {
colors: {
  knowledgeBaseName: "#1E1E2F",          
  chatBackground: "#F4F4F7",             
  aiBackground: "#3a393dff",               
  aiFontColor: "#FFFFFF",                
  userBackground: "#E0E0E6",             
  userFontColor: "#2A2740",              
  knowledgeBaseDescriptionColor: "#3f3f3fff",
  iconColor: "#F86C82",                  
  openChatIconBackground: "#2A2740",     
  sendMessageBackground: "#DDDEE5",      
  sendMessageFontColor: "#2A2740",       
  hoverInputColor: "#C7C7D1",            
  loadingAiMsgColor1: "#FFFFFF",         
  loadingAiMsgColor2: "#F86C82",         
  loadingAiMsgBgColor: "#2A2740",        
},

        // Add other configurations or overrides here
      });

      setDynamicTheme(newTheme);
    
  },[]);

  return (
    <DynamicThemeContext.Provider value={dynamicTheme}>
      <ThemeProvider theme={dynamicTheme}>{children}</ThemeProvider>
    </DynamicThemeContext.Provider>
  );
};

export const useDynamicTheme = () => {
  return useContext(DynamicThemeContext);
};
