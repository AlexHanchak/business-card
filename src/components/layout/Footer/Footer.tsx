import { Link } from "react-router-dom";
import type { Language } from "../Header/Header";
import styles from "./Footer.module.css";

interface FooterProps {
  lang: Language;
}

interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterContent {
  location: string;
  email: string;
  links: FooterLinkItem[];
  rights: string;
}

// Inhalte der Fußzeile für Deutsch und Englisch
const FOOTER_CONTENT: Record<Language, FooterContent> = {
  de: {
    location: "74206 Bad Wimpfen",
    email: "ohanchak@gmail.com",
    links: [
      { label: "GitHub", href: "https://github.com/AlexHanchak", external: true },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/oleksandrhanchak",
        external: true,
      },
      { label: "Kontakt", href: "/contacts" },
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutz", href: "/datenschutz" },
    ],
    rights: "Oleksandr Hanchak",
  },
  en: {
    location: "74206 Bad Wimpfen · Class B License",
    email: "kontakt@hanchak.tech",
    links: [
      { label: "GitHub", href: "https://github.com/AlexHanchak", external: true },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/oleksandrhanchak",
        external: true,
      },
      { label: "Contacts", href: "/contacts" },
      { label: "Impressum", href: "/impressum" },
      { label: "Privacy Policy", href: "/datenschutz" },
    ],
    rights: "Oleksandr Hanchak",
  },
};

export const Footer = ({ lang }: FooterProps) => {
  const content = FOOTER_CONTENT[lang];
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.meta}>
          <span className={styles.location}>{content.location}</span>
          <a href={`mailto:${content.email}`} className={styles.mailLink}>
            {content.email}
          </a>
        </div>

        <nav aria-label="Footer navigation" className={styles.nav}>
          <ul className={styles.linkList}>
            {content.links.map((item) => (
              <li key={item.href}>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link to={item.href} className={styles.link}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={styles.bottom}>
        <span>
          © {currentYear} {content.rights}
        </span>
      </div>
    </footer>
  );
};