import React, { createContext, useContext, useState, useEffect } from "react";
import { APP_CONFIG } from "../../config/appConfig";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => {
      const newTheme = e.matches ? "dark" : "light";
      setTheme(newTheme);
      // Aplica classes do tema ao body
      const config = APP_CONFIG.themes[newTheme];

      if (config.vars) {
        Object.entries(config.vars).forEach(([key, value]) => {
          document.documentElement.style.setProperty(key, value);
        });
      }
      document.body.className = `antialiased ${config.secondaryBg} ${config.secondaryTextDark}`;
    };

    mediaQuery.addEventListener("change", handleChange);
    handleChange(mediaQuery);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const themeConfig = APP_CONFIG.themes[theme];

  return (
    <ThemeContext.Provider value={{ theme, themeConfig }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
