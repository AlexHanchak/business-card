import { Link } from "react-router-dom";
import type { Language } from "../../components/layout/Header/Header";
import styles from "./Home.module.css";

interface HomeProps {
  lang: Language;
}

interface PreviewContent {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    heading: string;
    summary: string;
    cta: string;
    to: string;
  };
  stack: {
    heading: string;
    highlights: { category: string; items: string[] }[];
    cta: string;
    to: string;
  };
  education: {
    heading: string;
    milestones: { period: string; title: string }[];
    cta: string;
    to: string;
  };
  contacts: {
    heading: string;
    summary: string;
    links: { label: string; href: string }[];
    cta: string;
    to: string;
  };
}

const HOME_CONTENT: Record<Language, PreviewContent> = {
  de: {
    hero: {
      badge: "Ausbildung 2027 · Fachinformatiker für Anwendungsentwicklung",
      title: "Oleksandr Hanchak",
      subtitle:
        "Softwareentwickler mit praktischer Erfahrung in Java, Python, TypeScript/React und C. Auf der Suche nach einem Ausbildungsplatz ab 2027 im Raum Baden-Württemberg / bundesweit (umzugsbereit).",
      primaryCta: "Lebenslauf ansehen",
      secondaryCta: "Kontakt aufnehmen",
    },
    about: {
      heading: "Über mich",
      summary:
        "Motivierter Entwickler mit Praxis aus Praktikum, Coding-Bootcamp (42 Heilbronn) und eigenen Projekten. Langjährige Erfahrung als Trainer hat mir Struktur, Teamgeist und ruhige Problemlösungskompetenz vermittelt.",
      cta: "Mehr erfahren",
      to: "/resume",
    },
    stack: {
      heading: "Sprachen & Technologien",
      highlights: [
        { category: "Sprachen", items: ["Java", "Python", "TypeScript / JS", "C", "SQL"] },
        { category: "Web & Backend", items: ["Spring Boot", "React", "REST APIs"] },
        { category: "Tools & Systeme", items: ["Docker", "Git", "Linux / Shell", "PostgreSQL", "Google Cloud"] },
      ],
      cta: "Alle Skills & Projekte",
      to: "/resume",
    },
    education: {
      heading: "Ausbildung & Werdegang",
      milestones: [
        { period: "11/2026", title: "Anerkennung Schulabschluss (Realschulabschluss) – RP Stuttgart" },
        { period: "07/2026", title: "Coding Piscine – École 42 Heilbronn (C, Shell, Peer-to-Peer)" },
        { period: "10/2025 – 02/2026", title: "Advanced Java with Spring – SoftServe Academy" },
        { period: "2023 – 2026", title: "Deutsch B2 (Kurs absolviert) · Englisch B2" },
      ],
      cta: "Vollständiger Lebenslauf",
      to: "/resume",
    },
    contacts: {
      heading: "Kontakt",
      summary: "74206 Bad Wimpfen (umzugsbereit) · Führerschein Klasse B",
      links: [
        { label: "GitHub", href: "https://github.com/AlexHanchak" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/oleksandrhanchak" },
      ],
      cta: "Nachricht & Kontaktdaten",
      to: "/contacts",
    },
  },
  en: {
    hero: {
      badge: "Apprenticeship 2027 · Application Development (Fachinformatiker)",
      title: "Oleksandr Hanchak",
      subtitle:
        "Developer with hands-on experience in Java, Python, TypeScript/React, and C. Seeking an Ausbildung starting in 2027; based in Bad Wimpfen and open to relocation.",
      primaryCta: "View Resume",
      secondaryCta: "Get in Touch",
    },
    about: {
      heading: "About Me",
      summary:
        "Focused developer with practical experience from an internship, the 42 Heilbronn Piscine, and personal software projects. Years of coaching strengthened my structure, teamwork, and structured problem-solving.",
      cta: "More details",
      to: "/resume",
    },
    stack: {
      heading: "Languages & Tech Stack",
      highlights: [
        { category: "Languages", items: ["Java", "Python", "TypeScript / JS", "C", "SQL"] },
        { category: "Web & Backend", items: ["Spring Boot", "React", "REST APIs"] },
        { category: "Tools & Systems", items: ["Docker", "Git", "Linux / Shell", "PostgreSQL", "Google Cloud"] },
      ],
      cta: "Full stack & projects",
      to: "/resume",
    },
    education: {
      heading: "Education & Milestones",
      milestones: [
        { period: "11/2026", title: "School Certificate Recognition (Realschulabschluss) – RP Stuttgart" },
        { period: "07/2026", title: "Coding Piscine – École 42 Heilbronn (C, Shell, Peer-to-Peer)" },
        { period: "10/2025 – 02/2026", title: "Advanced Java with Spring – SoftServe Academy" },
        { period: "2023 – 2026", title: "German B2 (course completed) · English B2" },
      ],
      cta: "Full resume",
      to: "/resume",
    },
    contacts: {
      heading: "Contacts",
      summary: "74206 Bad Wimpfen (open to relocation) · Class B Driver's License",
      links: [
        { label: "GitHub", href: "https://github.com/AlexHanchak" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/oleksandrhanchak" },
      ],
      cta: "Contact form & details",
      to: "/contacts",
    },
  },
};

export const Home = ({ lang }: HomeProps) => {
  const content = HOME_CONTENT[lang];

  return (
    <div className={styles.home}>
      {/* 1. HERO */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <p className={styles.badge}>{content.hero.badge}</p>
        <h1 id="hero-title" className={styles.title}>
          {content.hero.title}
        </h1>
        <p className={styles.subtitle}>{content.hero.subtitle}</p>
        <div className={styles.actions}>
          <Link to="/resume" className={styles.primaryBtn}>
            {content.hero.primaryCta}
          </Link>
          <Link to="/contacts" className={styles.secondaryBtn}>
            {content.hero.secondaryCta}
          </Link>
        </div>
      </section>

      {/* 2. ABOUT (PREVIEW) */}
      <section className={styles.section} aria-labelledby="about-heading">
        <h2 id="about-heading">{content.about.heading}</h2>
        <p>{content.about.summary}</p>
        <div className={styles.moreWrapper}>
          <Link to={content.about.to} className={styles.moreLink}>
            {content.about.cta} →
          </Link>
        </div>
      </section>

      {/* 3. STACK (PREVIEW) */}
      <section className={styles.section} aria-labelledby="stack-heading">
        <h2 id="stack-heading">{content.stack.heading}</h2>
        <div className={styles.stackGroups}>
          {content.stack.highlights.map((group) => (
            <div key={group.category} className={styles.stackGroup}>
              <h3>{group.category}</h3>
              <ul>
                {group.items.map((tech) => (
                  <li key={tech}>
                    {/* Сюда удобно подставить иконку рядом с названием */}
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.moreWrapper}>
          <Link to={content.stack.to} className={styles.moreLink}>
            {content.stack.cta} →
          </Link>
        </div>
      </section>

      {/* 4. EDUCATION & PATH (PREVIEW) */}
      <section className={styles.section} aria-labelledby="education-heading">
        <h2 id="education-heading">{content.education.heading}</h2>
        <ul className={styles.milestones}>
          {content.education.milestones.map((item) => (
            <li key={`${item.period}-${item.title}`}>
              <span className={styles.period}>{item.period}</span>
              <span>{item.title}</span>
            </li>
          ))}
        </ul>
        <div className={styles.moreWrapper}>
          <Link to={content.education.to} className={styles.moreLink}>
            {content.education.cta} →
          </Link>
        </div>
      </section>

      {/* 5. CONTACTS (PREVIEW) */}
      <section className={styles.section} aria-labelledby="contacts-heading">
        <h2 id="contacts-heading">{content.contacts.heading}</h2>
        <p>{content.contacts.summary}</p>
        <div className={styles.externalLinks}>
          {content.contacts.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className={styles.moreWrapper}>
          <Link to={content.contacts.to} className={styles.moreLink}>
            {content.contacts.cta} →
          </Link>
        </div>
      </section>
    </div>
  );
};