# Hanchak-Tech — Portfolio & Bewerbungs-Webseite
Bilinguale Portfolio- und Bewerbungswebseite von Oleksandr Hanchak (Entwickelt mit React, TypeScript, React Router und CSS Modules, gehostet auf Netlify).
Live-Demo: https://hanchak-tech.netlify.app/

## Überblick & Funktionen
- Bilingualität (DE / EN): Umschaltung der Benutzeroberfläche und Inhalte zwischen Deutsch und Englisch sowie Wechsel zwischen hellem und dunklem Theme.
- Seiten & Navigation: Startseite, Lebenslauf (Resume), Projekte (Projects), Blog (Blog) und Kontaktseite (Contacts) mit Kopierfunktion für die E-Mail-Adresse und Direktlinks.
- Kontaktformular mit DSGVO-Einwilligung: Versand über Web3Forms inklusive Pflicht-Checkbox zur Datenschutzerklärung.
- Rechtliches & SEO: Eigene Seiten für Impressum (§ 5 DDG) und Datenschutzerklärung (DSGVO), Open-Graph-Vorschaukarte (og-image.png in public/og-image.png) sowie SPA-Weiterleitung über public/_redirects.

## Tech-Stack
- Frontend: React, TypeScript, React Router, CSS Modules
- Formularzustellung: Web3Forms API
- Hosting & Deployment: Netlify

## Lokale Entwicklung & Build
Installation und Start im Entwicklungsmodus:
```bash
npm install
npm start
```
Die Anwendung läuft im Entwicklungsmodus unter http://localhost:3000.
Produktions-Build erstellen:

```bash
npm run build
```
Erzeugt den Produktions-Build im Ordner build/ (inklusive public/_redirects und public/og-image.png für das Deployment auf Netlify).
# Hanchak-Tech — Portfolio & Application Website
Bilingual portfolio and application website for Oleksandr Hanchak (built with React, TypeScript, React Router, and CSS Modules, deployed on Netlify).
Live Demo: https://hanchak-tech.netlify.app/

---
## Overview & Features
- Bilingual Support (DE / EN): Switch interface copy and content between German and English, paired with light and dark theme support.
- Pages & Routing: Home, Resume, Projects, Blog, and Contacts with one-click email copy and direct profile links.
- GDPR-Aware Contact Form: Form submission via Web3Forms with a required Privacy Policy consent checkbox.
- Legal & Social Previews: Dedicated Impressum (§ 5 DDG) and Datenschutzerklärung (GDPR) pages, Open Graph preview card (og-image.png), and SPA fallback routing via public/_redirects.

## Tech Stack
- Frontend: React, TypeScript, React Router, CSS Modules
- Form Delivery: Web3Forms API
- Hosting & Deployment: Netlify
Hanchak-Tech — README (DE / EN)
## Local Development & Build
Install dependencies and start the development server:
```bash
npm install
npm start
```
Runs the app in development mode at http://localhost:3000.
Create a production bundle:
```bash
npm run build
```
Creates a production bundle in the build/ folder ready for Netlify deployment.