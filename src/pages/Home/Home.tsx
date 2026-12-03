import { Link, useNavigate } from "react-router-dom";
import type { Language } from "../../components/layout/Header/Header";
import avatarImg from "../../assets/images/profile.jpg";
import styles from "./Home.module.css";

interface HomeProps {
  lang: Language;
}

interface AboutCardItem {
  id: string;
  icon: "code" | "users" | "compass";
  title: string;
  description: string;
  storyUrl?: string;
  storyLabel?: string;
}

interface MilestoneItem {
  period: string;
  title: string;
  storyUrl?: string;
  storyLabel?: string;
}

interface PreviewContent {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    avatarAlt: string;
  };
  about: {
    heading: string;
    cards: AboutCardItem[];
  };
  stack: {
    heading: string;
    highlights: { category: string; items: string[] }[];
  };
  education: {
    heading: string;
    milestones: MilestoneItem[];
    cta: string;
    to: string;
  };
}

const AboutCardIcon = ({ type }: { type: AboutCardItem["icon"] }) => {
  if (type === "code") {
    return (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }

  if (type === "users") {
    return (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }

  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
};

const HOME_CONTENT: Record<Language, PreviewContent> = {
  de: {
    hero: {
      badge: "Ausbildung 2027 · Fachinformatiker für Anwendungsentwicklung",
      title: "Oleksandr Hanchak",
      subtitle:
        "Softwareentwickler mit praktischer Erfahrung in Java, Python, TypeScript/React und C. Auf der Suche nach einem Ausbildungsplatz ab 2027 im Raum Baden-Württemberg / bundesweit (umzugsbereit).",
      primaryCta: "Lebenslauf ansehen",
      secondaryCta: "Kontakt aufnehmen",
      avatarAlt: "Porträtfoto von Oleksandr Hanchak",
    },
    about: {
      heading: "Über mich",
      cards: [
        {
          id: "piscine",
          icon: "code",
          title: "42 Heilbronn Piscine",
          description:
            "Intensives Coding-Bootcamp im Juli 2026: C- und Shell-Programmierung, Teamarbeit und Peer-to-Peer-Reviews, bei denen mir vor allem die gemeinsame Fehlersuche und das schnelle Tempo Spaß gemacht haben.",
          storyUrl: "/blog/42-heilbronn-piscine-c-teamwork",
          storyLabel: "Bericht im Blog lesen",
        },
        {
          id: "coaching",
          icon: "users",
          title: "Trainer-Background & Teamgeist",
          description:
            "Jahrelange Erfahrung als Trainer, strukturierte Herangehensweise, ruhige Kommunikation und Freude daran, komplexe Themen verständlich und gemeinsam zu lösen.",
        },
        {
          id: "mobility-hobbies",
          icon: "compass",
          title: "Mobilität, Sprachen & Hobbys",
          description:
            "74206 Bad Wimpfen (umzugsbereit), Deutsch B2 & Englisch B2, Führerschein Klasse B · Hobbys: Fotografie, Musik/Suno & eigene Projekte.",
        },
      ],
    },
    stack: {
      heading: "Sprachen & Technologien",
      highlights: [
        { category: "Sprachen", items: ["Java", "Python", "TypeScript / JS", "C", "SQL"] },
        { category: "Web & Backend", items: ["Spring Boot", "React", "REST APIs"] },
        { category: "Tools & Systeme", items: ["Docker", "Git", "Linux / Shell", "PostgreSQL", "Google Cloud"] },
      ],
    },
    education: {
      heading: "Ausbildung & Werdegang",
      milestones: [
        { period: "11/2026", title: "Anerkennung Schulabschluss (Realschulabschluss) – RP Stuttgart" },
        {
          period: "07/2026",
          title: "Coding Piscine – École 42 Heilbronn (C, Shell, Peer-to-Peer)",
        },
        {
          period: "10/2025 – 02/2026",
          title: "Advanced Java with Spring – SoftServe Academy",
        },
        { period: "2023 – 2026", title: "Deutsch B2 (Kurs absolviert) · Englisch B2" },
      ],
      cta: "Vollständiger Lebenslauf",
      to: "/resume",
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
      avatarAlt: "Portrait photo of Oleksandr Hanchak",
    },
    about: {
      heading: "About Me",
      cards: [
        {
          id: "piscine",
          icon: "code",
          title: "42 Heilbronn Piscine",
          description:
            "Intensive coding bootcamp in July 2026: C and Shell programming, team collaboration, and peer-to-peer reviews — I especially enjoyed debugging together and the fast pace.",
          storyUrl: "/blog/42-heilbronn-piscine-c-teamwork",
          storyLabel: "Read post in blog",
        },
        {
          id: "coaching",
          icon: "users",
          title: "Coaching Background & Teamwork",
          description:
            "Years of coaching experience, structured habits, calm communication, and breaking down complex problems step by step.",
        },
        {
          id: "mobility-hobbies",
          icon: "compass",
          title: "Mobility, Languages & Hobbies",
          description:
            "74206 Bad Wimpfen (open to relocation), German B2 & English B2, Class B license · Hobbies: photography, music/Suno & personal projects.",
        },
      ],
    },
    stack: {
      heading: "Languages & Tech Stack",
      highlights: [
        { category: "Languages", items: ["Java", "Python", "TypeScript / JS", "C", "SQL"] },
        { category: "Web & Backend", items: ["Spring Boot", "React", "REST APIs"] },
        { category: "Tools & Systems", items: ["Docker", "Git", "Linux / Shell", "PostgreSQL", "Google Cloud"] },
      ],
    },
    education: {
      heading: "Education & Milestones",
      milestones: [
        { period: "11/2026", title: "School Certificate Recognition (Realschulabschluss) – RP Stuttgart" },
        {
          period: "07/2026",
          title: "Coding Piscine – École 42 Heilbronn (C, Shell, Peer-to-Peer)",
        },
        {
          period: "10/2025 – 02/2026",
          title: "Advanced Java with Spring – SoftServe Academy",
        },
        { period: "2023 – 2026", title: "German B2 (course completed) · English B2" },
      ],
      cta: "Full resume",
      to: "/resume",
    },
  },
};

export const Home = ({ lang }: HomeProps) => {
  const content = HOME_CONTENT[lang];
  const navigate = useNavigate();

  const handleCardClick = (storyUrl?: string) => {
    if (!storyUrl) return;
    navigate(storyUrl);
  };

  return (
    <div className={styles.home}>
      {/* 1. HERO */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroContent}>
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
        </div>

        <div className={styles.heroAvatarWrap}>
          <img
            src={avatarImg}
            alt={content.hero.avatarAlt}
            className={styles.heroAvatar}
          />
        </div>
      </section>

      {/* 2. ABOUT (3 CARDS) */}
      <section className={styles.section} aria-labelledby="about-heading">
        <h2 id="about-heading">{content.about.heading}</h2>
        <div className={styles.aboutGrid}>
          {content.about.cards.map((card) => (
            <article
              key={card.id}
              onClick={() => handleCardClick(card.storyUrl)}
              className={`${styles.aboutCard} ${
                card.storyUrl ? styles.aboutCardClickable : ""
              }`}
            >
              <div className={styles.aboutCardHeader}>
                <span className={styles.aboutIconBox}>
                  <AboutCardIcon type={card.icon} />
                </span>
                <h3 className={styles.aboutCardTitle}>{card.title}</h3>
              </div>
              <p className={styles.aboutCardText}>{card.description}</p>
              {card.storyUrl && (
                <Link
                  to={card.storyUrl}
                  onClick={(e) => e.stopPropagation()}
                  className={styles.moreLink}
                >
                  {card.storyLabel ?? (lang === "de" ? "Mehr im Blog" : "Read in blog")} →
                </Link>
              )}
            </article>
          ))}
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
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. EDUCATION & PATH */}
      <section className={styles.section} aria-labelledby="education-heading">
        <h2 id="education-heading">{content.education.heading}</h2>
        <ul className={styles.milestones}>
          {content.education.milestones.map((item) => (
            <li key={`${item.period}-${item.title}`}>
              <span className={styles.period}>{item.period}</span>
              <div>
                <span>{item.title}</span>
                {item.storyUrl && (
                  <>
                    {" · "}
                    <Link to={item.storyUrl} className={styles.moreLink}>
                      {item.storyLabel ?? (lang === "de" ? "Mehr im Blog" : "Read in blog")} →
                    </Link>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.moreWrapper}>
          <Link to={content.education.to} className={styles.moreLink}>
            {content.education.cta} →
          </Link>
        </div>
      </section>
    </div>
  );
};