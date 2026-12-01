import type { Language } from "../../components/layout/Header/Header";

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  bullets: string[];
}

export interface EducationItem {
  period: string;
  title: string;
  details: string;
}

export interface SkillRow {
  label: string;
  value: string;
}

export interface ResumeData {
  pageTitle: string;
  downloadLabel: string;
  printLabel: string;
  pdfUrl: string;
  pdfFileName: string;
  fullName: string;
  targetRole: string;
  metaLine: string;
  linksLine: string;
  profileHeading: string;
  profileText: string;
  experienceHeading: string;
  experience: ExperienceItem[];
  educationHeading: string;
  education: EducationItem[];
  skillsHeading: string;
  skills: SkillRow[];
  languagesHeading: string;
  languages: SkillRow[];
}

export const RESUME_DATA: Record<Language, ResumeData> = {
  de: {
    pageTitle: "Lebenslauf",
    downloadLabel: "PDF herunterladen",
    printLabel: "Drucken",
    pdfUrl: "/docs/Lebenslauf-Oleksandr-Hanchak-DE.pdf",
    pdfFileName: "Lebenslauf-Oleksandr-Hanchak-DE.pdf",
    fullName: "Oleksandr Hanchak",
    targetRole:
      "Bewerbung als Fachinformatiker für Anwendungsentwicklung (Ausbildung 2027)",
    metaLine:
      "74206 Bad Wimpfen (umzugsbereit) · Führerschein Klasse B · ohanchak@gmail.com",
    linksLine:
      "GitHub: github.com/AlexHanchak · LinkedIn: linkedin.com/in/oleksandrhanchak",
    profileHeading: "Profil",
    profileText:
      "Zielstrebiger Entwickler mit praktischen Kenntnissen in Java, Python, TypeScript/React und C. Durch den Coding-Piscine an der École 42 Heilbronn, SoftServe Academy, ein Praktikum sowie eigene Projekte bringe ich strukturierte Arbeitsweise, Teamfähigkeit und hohe Motivation für eine Ausbildung als Fachinformatiker für Anwendungsentwicklung ab 2027 mit.",
    experienceHeading: "Praxis & Berufserfahrung",
    experience: [
      {
        period: "03/2022 – 09/2025",
        role: "Eigene Softwareprojekte & IT-Vertiefung",
        organization: "Selbststudium",
        bullets: [
          "Entwicklung eigener Web- und Desktop-Anwendungen (u. a. mit Java/Spring Boot, React, PostgreSQL und JavaFX).",
          "Vertiefung von Linux-Administration, Docker, Git und Grundlagen der IT-Sicherheit.",
        ],
      },
      {
        period: "05/2021 – 10/2021",
        role: "Python Full-Stack Entwickler (Praktikum)",
        organization: "Swan Software Solutions",
        bullets: [
          "Mitarbeit an einer Webanwendung mit Python, Django, React und SQL.",
          "Optimierung von Cloud-Speicher (Google Cloud Storage), Bash-Skripting und Arbeit im Scrum-Team.",
        ],
      },
      {
        period: "09/2013 – 02/2022",
        role: "Aikido-Trainer",
        organization: "Sportkomplex „Dynamo“",
        bullets: [
          "Leitung einer Trainingsgruppe mit über 30 Kindern und Jugendlichen.",
          "Strukturierte Vermittlung komplexer Abläufe, Disziplin und zielorientierte Kommunikation.",
        ],
      },
    ],
    educationHeading: "Ausbildung & Werdegang",
    education: [
      {
        period: "11/2026",
        title:
          "Anerkennung des Schulabschlusses (Realschulabschluss) – Regierungspräsidium Stuttgart",
        details:
          "Offizielle Gleichwertigkeitsfeststellung mit einem deutschen Realschulabschluss.",
      },
      {
        period: "07/2026",
        title: "Coding Piscine – École 42 Heilbronn",
        details:
          "Intensiver Programmier-Bootcamp-Abschnitt mit Fokus auf C, Shell, Algorithmen und Peer-to-Peer-Arbeit.",
      },
      {
        period: "10/2025 – 02/2026",
        title: "Advanced Java with Spring – SoftServe Academy",
        details:
          "Objektorientierte Programmierung, Java, Spring-Ökosystem und REST-APIs.",
      },
      {
        period: "2023 – 2026",
        title: "Deutsch B1 / B2 & „Leben in Deutschland“",
        details:
          "B1-Zertifikat, Test „Leben in Deutschland“ bestanden sowie berufsbezogener B2-Sprachkurs absolviert.",
      },
    ],
    skillsHeading: "IT-Kenntnisse",
    skills: [
      { label: "Sprachen", value: "Java, Python, JavaScript, TypeScript, C, SQL" },
      {
        label: "Web & Frameworks",
        value: "Spring Boot, React, HTML5, CSS3, REST APIs",
      },
      {
        label: "Tools & Systeme",
        value: "PostgreSQL, MySQL, Docker, Git, Linux / Shell, Google Cloud",
      },
    ],
    languagesHeading: "Sprachen",
    languages: [
      { label: "Deutsch", value: "B2 (Kurs absolviert, Prüfungsvorbereitung)" },
      { label: "Englisch", value: "B2" },
      { label: "Ukrainisch / Russisch", value: "Muttersprache / Fließend (C1)" },
    ],
  },
  en: {
    pageTitle: "Resume / CV",
    downloadLabel: "Download PDF",
    printLabel: "Print",
    pdfUrl: "/docs/Lebenslauf-Oleksandr-Hanchak-EN.pdf",
    pdfFileName: "Lebenslauf-Oleksandr-Hanchak-EN.pdf",
    fullName: "Oleksandr Hanchak",
    targetRole:
      "Application for Ausbildung: Fachinformatiker für Anwendungsentwicklung (2027)",
    metaLine:
      "74206 Bad Wimpfen (open to relocation) · Class B Driver's License · ohanchak@gmail.com",
    linksLine:
      "GitHub: github.com/AlexHanchak · LinkedIn: linkedin.com/in/oleksandrhanchak",
    profileHeading: "Profile",
    profileText:
      "Motivated developer with hands-on experience in Java, Python, TypeScript/React, and C. Through the École 42 Heilbronn Piscine, SoftServe Academy, internship experience, and personal projects, I bring structured problem-solving, teamwork, and strong commitment to an IT apprenticeship (Ausbildung) starting in 2027.",
    experienceHeading: "Experience & Practice",
    experience: [
      {
        period: "03/2022 – 09/2025",
        role: "Personal Software Projects & Technical Focus",
        organization: "Self-Directed Development",
        bullets: [
          "Built web and desktop applications using Java/Spring Boot, React, PostgreSQL, and JavaFX.",
          "Expanded practical skills in Linux administration, Docker, Git, and security fundamentals.",
        ],
      },
      {
        period: "05/2021 – 10/2021",
        role: "Python Full-Stack Developer (Internship)",
        organization: "Swan Software Solutions",
        bullets: [
          "Contributed to a web application built with Python, Django, React, and SQL.",
          "Worked on Google Cloud Storage optimization, Bash automation, and Agile/Scrum workflows.",
        ],
      },
      {
        period: "09/2013 – 02/2022",
        role: "Aikido Instructor",
        organization: "Sportkomplex „Dynamo“",
        bullets: [
          "Led a training group of 30+ children and youth.",
          "Developed structured instruction, discipline, and clear communication.",
        ],
      },
    ],
    educationHeading: "Education & Milestones",
    education: [
      {
        period: "11/2026",
        title:
          "School Certificate Recognition (Realschulabschluss) – Regierungspräsidium Stuttgart",
        details:
          "Official recognition equivalent to a German Realschulabschluss.",
      },
      {
        period: "07/2026",
        title: "Coding Piscine – École 42 Heilbronn",
        details:
          "Intensive coding bootcamp focused on C, shell scripting, algorithms, and peer-to-peer learning.",
      },
      {
        period: "10/2025 – 02/2026",
        title: "Advanced Java with Spring – SoftServe Academy",
        details:
          "Object-oriented programming, Java, Spring ecosystem, and REST APIs.",
      },
      {
        period: "2023 – 2026",
        title: "German B1 / B2 & „Leben in Deutschland“",
        details:
          "B1 certificate, passed „Leben in Deutschland“ test, and completed job-related B2 German course.",
      },
    ],
    skillsHeading: "Technical Skills",
    skills: [
      { label: "Languages", value: "Java, Python, JavaScript, TypeScript, C, SQL" },
      {
        label: "Web & Frameworks",
        value: "Spring Boot, React, HTML5, CSS3, REST APIs",
      },
      {
        label: "Tools & Systems",
        value: "PostgreSQL, MySQL, Docker, Git, Linux / Shell, Google Cloud",
      },
    ],
    languagesHeading: "Languages",
    languages: [
      { label: "German", value: "B2 (course completed, exam preparation)" },
      { label: "English", value: "B2" },
      { label: "Ukrainian / Russian", value: "Native / Fluent (C1)" },
    ],
  },
};