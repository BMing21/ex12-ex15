import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export default function Exercise14() {
  const [theme, setTheme] = useState("light");

  const themes = {
    light: {
      background: "#eee",
      color: "#000",
    },
    dark: {
      background: "#333",
      color: "#fff",
    },
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        themes,
      }}
    >
      <ThemeContent />
    </ThemeContext.Provider>
  );
}

function ThemeContent() {
  const { theme, setTheme, themes } = useContext(ThemeContext);

  return (
    <div
      style={{
        background: themes[theme].background,
        color: themes[theme].color,
        padding: 20,
      }}
    >
      <h1>Exercise 14 - useContext</h1>

      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Change Theme
      </button>
    </div>
  );
}
