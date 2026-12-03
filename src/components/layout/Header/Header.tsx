import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";

export type Theme = "light" | "dark";
export type Language = "en" | "de";

const NAV_ITEMS: Record<Language, { label: string; to: string }[]> = {
  en: [
    { label: "Home", to: "/" },
    { label: "Resume", to: "/resume" },
    { label: "Projects", to: "/projects" },
    { label: "Contacts", to: "/contacts" },
    { label: "Blog", to: "/blog" },
  ],
  de: [
    { label: "Start", to: "/" },
    { label: "Lebenslauf", to: "/resume" },
    { label: "Projekte", to: "/projects" },
    { label: "Kontakt", to: "/contacts" },
    { label: "Blog", to: "/blog" },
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
    <header className={styles.header}>
      <div className={styles.inner}>
        <nav aria-label={lang === "de" ? "Hauptnavigation" : "Primary navigation"}>
          <ul className={styles.navList}>
            {items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    isActive
                      ? `${styles.navLink} ${styles.navLinkActive}`
                      : styles.navLink
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.controlBtn}
            onClick={() => onChangeLang(lang === "en" ? "de" : "en")}
          >
            {lang === "en" ? "DE" : "EN"}
          </button>

          <button
            type="button"
            className={styles.controlBtn}
            onClick={onToggleTheme}
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </div>
      </div>
    </header>
  );
};