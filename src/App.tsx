import { useState } from "react";
import "./App.css";
import { AppRouter } from "./routes/AppRouter";
import type { Theme, Language } from "./components/layout/Header/Header";

function App() {
  const [theme, setTheme] = useState<Theme>("light");
  const [lang, setLang] = useState<Language>("de");

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="App" data-theme={theme}>
      <AppRouter
        theme={theme}
        lang={lang}
        onToggleTheme={handleToggleTheme}
        onChangeLang={setLang}
      />
    </div>
  );
}

export default App;