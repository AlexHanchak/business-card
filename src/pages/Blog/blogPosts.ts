export interface BlogPostLocalized {
  title: string;
  excerpt: string;
  body: string[];
  readTime: string;
}

export interface BlogPost {
  slug: string;
  date: string;
  tags: string[];
  de: BlogPostLocalized;
  en: BlogPostLocalized;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "42-heilbronn-piscine-c-teamwork",
    date: "07/2026",
    tags: ["42 Heilbronn", "C", "Teamwork", "Piscine"],
    de: {
      title: "42 Heilbronn Piscine: C, Shell und gemeinsames Tüfteln",
      excerpt:
        "Wie vier intensive Wochen in Heilbronn abliefen, warum mir Teamarbeit und Code-Reviews besonders Spaß gemacht haben und was ich aus den C-Aufgaben mitgenommen habe.",
      readTime: "4 Min. Lesezeit",
      body: [
        "Der Piscine bei 42 Heilbronn war intensiv, schnell und sehr praxisnah. Statt fertiger Vorlesungen stand sofort das eigene Ausprobieren im Vordergrund: Shell-Befehle, Zeiger, Speicherverwaltung und kleine Programme in C.",
        "Besonders gut gefallen hat mir der Austausch mit anderen Teilnehmenden — gemeinsame Fehlersuche, Peer-to-Peer-Reviews und das Gefühl, wenn nach einem kniffligen Bug plötzlich alles sauber kompiliert.",
        "Genau diese Mischung aus Eigenständigkeit, klaren Regeln und Zusammenarbeit im Team passt für mich sehr gut zum Alltag in einer Ausbildung als Fachinformatiker für Anwendungsentwicklung.",
      ],
    },
    en: {
      title: "42 Heilbronn Piscine: C, Shell, and Solving Problems Together",
      excerpt:
        "Notes from four intensive weeks in Heilbronn: working with C and the shell, peer-to-peer reviews, and why collaborative debugging stood out.",
      readTime: "4 min read",
      body: [
        "The Piscine at 42 Heilbronn was fast-paced and hands-on from day one. Instead of passive lectures, everything revolved around writing code, working in the shell, and understanding C fundamentals like pointers and memory.",
        "What I enjoyed most was collaborating with peers — talking through tricky bugs, doing code reviews, and seeing a stubborn program finally build cleanly.",
        "That balance of self-direction and teamwork is a big part of what I look for in an Ausbildung as a Fachinformatiker für Anwendungsentwicklung.",
      ],
    },
  },
  {
    slug: "java-spring-backend-journey",
    date: "02/2026",
    tags: ["Java", "Spring Boot", "Backend", "SQL"],
    de: {
      title: "Warum mir Java und Backend-Entwicklung besonders liegen",
      excerpt:
        "Rückblick auf das Lernen mit Java und Spring: wie strukturierte Architektur, REST-APIs und Datenbanken für mich zusammengewachsen sind.",
      readTime: "4 Min. Lesezeit",
      body: [
        "Bei Java hat mir von Anfang an die klare Struktur gefallen: Typen, saubere Schichten, nachvollziehbare Fehlerbilder und ein Ökosystem, mit dem sich reale Anwendungen stabil aufbauen lassen.",
        "Richtig spannend wurde es für mich, als ich Spring Boot, REST-Schnittstellen und Datenbanken miteinander verbunden habe — wenn ein Request sauber durch die Schichten läuft und persistente Daten zuverlässig verarbeitet werden.",
        "In meinen eigenen Projekten nutze ich genau diesen Ansatz, um Ideen Schritt für Schritt von einem kleinen Prototypen zu einer sauberen Anwendung auszubauen.",
      ],
    },
    en: {
      title: "Why Java and Backend Development Clicked for Me",
      excerpt:
        "Reflections on learning Java and Spring: how clear architecture, REST APIs, and relational databases came together in practice.",
      readTime: "4 min read",
      body: [
        "What drew me to Java early on was its structure: strong typing, clear boundaries between components, and tools suited for building dependable software.",
        "Things really clicked once I connected Spring Boot, REST endpoints, and databases — seeing how data flows cleanly through a backend service and stays consistent.",
        "I apply this same step-by-step mindset in my personal projects, moving from a working prototype to clean, maintainable code.",
      ],
    },
  },
];