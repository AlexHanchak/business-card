import { NavLink } from "react-router-dom";

export type Theme = "light" | "dark";
export type Language = "en" | "de";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: Record<Language, { label: string; to: string }[]> = {
  en: [
    { label: "Home", to: "/" },
    { label: "Resume", to: "/resume" },
    { label: "Contacts", to: "/contacts" },
  ],
  de: [
    { label: "Start", to: "/" },
    { label: "Lebenslauf", to: "/resume" },
    { label: "Kontakt", to: "/contacts" },
  ],
};

interface HeaderProps {
  theme: Theme;
  lang: Language;
  onToggleTheme: () => void;
  onChangeLang: (lang: Language) => void;
}

export const Header = ({
  theme,
  lang,
  onToggleTheme,
  onChangeLang,
}: HeaderProps) => {
  const items = NAV_ITEMS[lang];

  return (
    <header>
      <nav aria-label={lang === "de" ? "Hauptnavigation" : "Primary navigation"}>
        <ul>
          {items.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to}>{item.label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <button
          type="button"
          onClick={() => onChangeLang(lang === "en" ? "de" : "en")}
        >
          {lang === "en" ? "DE" : "EN"}
        </button>

        <button type="button" onClick={onToggleTheme}>
          {theme === "light" ? "Dark" : "Light"}
        </button>
      </div>
    </header>
  );
};