import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Header, type Theme, type Language } from "../components/layout/Header/Header";
import { Home } from "../pages/Home";
import { Resume } from "../pages/Resume";
import { Contacts } from "../pages/Contacts";
import { Blog } from "../pages/Blog";
import { Projects } from "../pages/Projects";
import { Datenschutz } from "../pages/Legal/Datenschutz";
import { Impressum } from "../pages/Legal/Impressum";
import { Footer } from "../components/layout/Footer/Footer";

interface AppRouterProps {
  theme: Theme;
  lang: Language;
  onToggleTheme: () => void;
  onChangeLang: (lang: Language) => void;
}

export const AppRouter = ({
  theme,
  lang,
  onToggleTheme,
  onChangeLang,
}: AppRouterProps) => {
  return (
    <BrowserRouter>
      <Header
        theme={theme}
        lang={lang}
        onToggleTheme={onToggleTheme}
        onChangeLang={onChangeLang}
      />

      <main>
        <Routes>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/resume" element={<Resume lang={lang} />} />
          <Route path="/contacts" element={<Contacts lang={lang} />} />
          <Route path="/blog" element={<Blog lang={lang} />} />
          <Route path="/blog/:slug" element={<Blog lang={lang} />} />
          <Route path="/projects" element={<Projects lang={lang} />} />
          <Route path="/impressum" element={<Impressum lang={lang} />} />
          <Route path="/datenschutz" element={<Datenschutz lang={lang} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer lang={lang} />
    </BrowserRouter>
  );
};