import type { Language } from "../../components/layout/Header/Header";
import profilePhoto from "../../assets/images/profile.jpg";

export type ResumeTrack = "ausbildung" | "work";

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

export interface ResumeVariant {
  tabLabel: string;
  downloadLabel: string;
  pdfUrl: string;
  pdfFileName: string;
  targetRole: string;
  profileText: string;
  experience: ExperienceItem[];
  education: EducationItem[];
}

export interface ResumeLocaleData {
  pageTitle: string;
  printLabel: string;
  photoUrl: string;
  photoAlt: string;
  fullName: string;
  metaLine: string;
  linksLine: string;
  profileHeading: string;
  experienceHeading: string;
  educationHeading: string;
  skillsHeading: string;
  skills: SkillRow[];
  languagesHeading: string;
  languages: SkillRow[];
  variants: Record<ResumeTrack, ResumeVariant>;
}

export const RESUME_DATA: Record<Language, ResumeLocaleData> = {
  de: {
    pageTitle: "Lebenslauf",
    printLabel: "Drucken",
    photoUrl: profilePhoto,
    photoAlt: "Oleksandr Hanchak",
    fullName: "Oleksandr Hanchak",
    metaLine:
      "74206 Bad Wimpfen (umzugsbereit) · Führerschein Klasse B · ohanchak@gmail.com",
    linksLine:
      "GitHub: github.com/AlexHanchak · LinkedIn: linkedin.com/in/oleksandrhanchak",
    profileHeading: "Profil",
    experienceHeading: "Praxis & Berufserfahrung",
    educationHeading: "Ausbildung & Werdegang",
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
    variants: {
      ausbildung: {
        tabLabel: "Für Ausbildung (2027)",
        downloadLabel: "PDF herunterladen (Ausbildung)",
        pdfUrl: "/docs/Lebenslauf-Oleksandr-Hanchak-Ausbildung.pdf",
        pdfFileName: "Lebenslauf-Oleksandr-Hanchak-Ausbildung.pdf",
        targetRole:
          "Bewerbung als Fachinformatiker für Anwendungsentwicklung (Ausbildung 2027)",
        profileText:
          "Zielstrebiger Entwickler mit soliden praktischen Vorkenntnissen in Java, Python, JavaScript/React und C. Durch den intensiven Coding-Piscine an der École 42 Heilbronn, die Weiterbildung an der SoftServe Academy sowie eigene Softwareprojekte suche ich eine fundierte Ausbildung als Fachinformatiker für Anwendungsentwicklung ab 2027, um meine Kenntnisse in einem professionellen Entwicklerteam weiter auszubauen.",
        experience: [
          {
            period: "03/2022 – heute",
            role: "Eigene Softwareprojekte & IT-Vertiefung",
            organization: "Selbststudium & Praxis",
            bullets: [
              "Entwicklung eigener Web- und Desktop-Anwendungen (u. a. mit Java/Spring Boot, React, PostgreSQL und JavaFX).",
              "Kontinuierliche Vertiefung in Linux-Systemadministration, Docker-Containerisierung und IT-Sicherheit.",
            ],
          },
          {
            period: "05/2021 – 10/2021",
            role: "Python Full-Stack Entwickler (Praktikum)",
            organization: "Swan Software Solutions",
            bullets: [
              "Mitarbeit an einer Webanwendung mit Python, Django, React und SQL-Datenbanken.",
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
              "Intensiver Programmier-Bootcamp-Abschnitt mit Schwerpunkt auf C, Shell, Algorithmen und Peer-to-Peer-Arbeit.",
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
      },
      work: {
        tabLabel: "Für Arbeit / Praktikum",
        downloadLabel: "PDF herunterladen (Arbeit)",
        pdfUrl: "/docs/Lebenslauf-Oleksandr-Hanchak-Arbeit.pdf",
        pdfFileName: "Lebenslauf-Oleksandr-Hanchak-Arbeit.pdf",
        targetRole:
          "Softwareentwickler (Java / Python / React) · Junior / Praktikum / Quereinstieg",
        profileText:
          "Praxisorientierter Softwareentwickler mit Fokus auf Backend- und Full-Stack-Entwicklung (Java/Spring Boot, Python/Django, TypeScript/React, PostgreSQL). Erfahrung aus internationaler Projektarbeit im Scrum-Umfeld, intensiven System- und Algorithmen-Sprints an der École 42 Heilbronn sowie eigenen Full-Stack-Anwendungen mit Docker und Linux.",
        experience: [
          {
            period: "03/2022 – heute",
            role: "Full-Stack & Backend-Projekte (Java, Spring Boot, React)",
            organization: "Eigene Entwicklungsprojekte",
            bullets: [
              "Architektur und Umsetzung von REST-APIs mit Spring Boot, Spring Security (JWT) und PostgreSQL.",
              "Entwicklung moderner Frontends mit React/TypeScript sowie Desktop-Tools in JavaFX; Deployment mit Docker unter Linux.",
            ],
          },
          {
            period: "05/2021 – 10/2021",
            role: "Python Full-Stack Entwickler (Praktikum)",
            organization: "Swan Software Solutions",
            bullets: [
              "Entwicklung und Wartung von Web-Modulen auf Basis von Python, Django, React und SQL.",
              "Kosten- und Ressourcenoptimierung in Google Cloud Storage (-15 %) sowie Automatisierung mit Bash.",
            ],
          },
          {
            period: "09/2013 – 02/2022",
            role: "Teamleitung & Trainer",
            organization: "Sportkomplex „Dynamo“",
            bullets: [
              "Langjährige Verantwortung für Gruppenführung (30+ Teilnehmende), Organisation und strukturierte Einarbeitung.",
            ],
          },
        ],
        education: [
          {
            period: "07/2026",
            title: "Coding Piscine – École 42 Heilbronn",
            details:
              "4-wöchiges Intensivprogramm in C, Unix/Shell, Speicherverwaltung und agiler Peer-Review-Zusammenarbeit.",
          },
          {
            period: "10/2025 – 02/2026",
            title: "Advanced Java with Spring – SoftServe Academy",
            details:
              "Praxisnahe Backend-Entwicklung mit Java, Spring Boot, Hibernate/ORM, Spring Security und REST.",
          },
          {
            period: "11/2026",
            title:
              "Anerkennung des Schulabschlusses (Realschulabschluss) – Regierungspräsidium Stuttgart",
            details: "Offizielle Bewertung als gleichwertig mit dem deutschen Realschulabschluss.",
          },
          {
            period: "09/2007 – 05/2009",
            title: "Juniorspezialist: Buchhaltung & Wirtschaftsinformatik – Technikum Uschhorod",
            details: "Datenanalyse, Geschäftslogik und Informationssysteme (540 Std. Praxis).",
          },
        ],
      },
    },
  },
  en: {
    pageTitle: "Resume / CV",
    printLabel: "Print",
    photoUrl: profilePhoto,
    photoAlt: "Oleksandr Hanchak",
    fullName: "Oleksandr Hanchak",
    metaLine:
      "74206 Bad Wimpfen (open to relocation) · Class B Driver's License · ohanchak@gmail.com",
    linksLine:
      "GitHub: github.com/AlexHanchak · LinkedIn: linkedin.com/in/oleksandrhanchak",
    profileHeading: "Profile",
    experienceHeading: "Experience & Practice",
    educationHeading: "Education & Milestones",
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
    variants: {
      ausbildung: {
        tabLabel: "For Ausbildung (2027)",
        downloadLabel: "Download PDF (DE · Ausbildung)",
        pdfUrl: "/docs/Lebenslauf-Oleksandr-Hanchak-Ausbildung.pdf",
        pdfFileName: "Lebenslauf-Oleksandr-Hanchak-Ausbildung.pdf",
        targetRole:
          "Application for Ausbildung: Fachinformatiker für Anwendungsentwicklung (2027)",
        profileText:
          "Dedicated developer with hands-on experience in Java, Python, JavaScript/React, and C. Following the intensive Coding Piscine at École 42 Heilbronn, training at SoftServe Academy, and personal software projects, I am seeking a German dual apprenticeship (Ausbildung) in Application Development starting in 2027.",
        experience: [
          {
            period: "03/2022 – Present",
            role: "Personal Software Projects & Technical Focus",
            organization: "Self-Directed Practice",
            bullets: [
              "Built web and desktop applications using Java/Spring Boot, React, PostgreSQL, and JavaFX.",
              "Expanded practical skills in Linux administration, Docker containers, and IT security.",
            ],
          },
          {
            period: "05/2021 – 10/2021",
            role: "Python Full-Stack Developer (Internship)",
            organization: "Swan Software Solutions",
            bullets: [
              "Contributed to a web application built with Python, Django, React, and SQL.",
              "Optimized Google Cloud Storage resources, wrote Bash automation scripts, and worked in Scrum.",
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
      },
      work: {
        tabLabel: "For Work / Internship",
        downloadLabel: "Download PDF (DE · Work)",
        pdfUrl: "/docs/Lebenslauf-Oleksandr-Hanchak-Arbeit.pdf",
        pdfFileName: "Lebenslauf-Oleksandr-Hanchak-Arbeit.pdf",
        targetRole:
          "Software Developer (Java / Python / React) · Junior / Internship",
        profileText:
          "Hands-on software developer focused on backend and full-stack web applications (Java/Spring Boot, Python/Django, TypeScript/React, PostgreSQL). Experienced in agile Scrum collaboration, intensive C/Unix problem-solving at École 42 Heilbronn, and containerized Linux deployments.",
        experience: [
          {
            period: "03/2022 – Present",
            role: "Full-Stack & Backend Projects (Java, Spring Boot, React)",
            organization: "Independent Projects",
            bullets: [
              "Designed and implemented REST APIs using Spring Boot, Spring Security (JWT), and PostgreSQL.",
              "Built responsive React/TypeScript interfaces and JavaFX desktop clients deployed via Docker on Linux.",
            ],
          },
          {
            period: "05/2021 – 10/2021",
            role: "Python Full-Stack Developer (Internship)",
            organization: "Swan Software Solutions",
            bullets: [
              "Developed and maintained web features using Python, Django, React, and SQL.",
              "Reduced Google Cloud Storage costs by 15% and automated workflows with Bash scripts.",
            ],
          },
          {
            period: "09/2013 – 02/2022",
            role: "Group Lead & Coach",
            organization: "Sportkomplex „Dynamo“",
            bullets: [
              "Managed training groups of 30+ participants with clear communication and structured onboarding.",
            ],
          },
        ],
        education: [
          {
            period: "07/2026",
            title: "Coding Piscine – École 42 Heilbronn",
            details:
              "4-wöchiges Intensivprogramm in C, Unix/Shell, Speicherverwaltung und agiler Peer-Review-Zusammenarbeit.",
          },
          {
            period: "10/2025 – 02/2026",
            title: "Advanced Java with Spring – SoftServe Academy",
            details:
              "Backend engineering with Java, Spring Boot, Hibernate/ORM, Spring Security, and REST APIs.",
          },
          {
            period: "11/2026",
            title:
              "School Certificate Recognition (Realschulabschluss) – Regierungspräsidium Stuttgart",
            details: "Official recognition equivalent to a German Realschulabschluss.",
          },
          {
            period: "09/2007 – 05/2009",
            title: "Junior Specialist in Accounting & Business IT – Uzhhorod Commercial College",
            details: "Data analysis, business logic, and information systems (540 hrs internship).",
          },
        ],
      },
    },
  },
};