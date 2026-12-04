import type { Language } from "../../components/layout/Header/Header";

export interface ContactLinkItem {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export interface ContactsContent {
  pageTitle: string;
  subtitle: string;
  availabilityBadge: string;
  directHeading: string;
  emailLabel: string;
  emailValue: string;
  copyBtn: string;
  copiedBtn: string;
  locationLabel: string;
  locationValue: string;
  mobilityLabel: string;
  mobilityValue: string;
  channelsHeading: string;
  channels: ContactLinkItem[];
  resumeHint: string;
  resumeLinkText: string;
  formHeading: string;
  formDescription: string;
  nameLabel: string;
  namePlaceholder: string;
  senderEmailLabel: string;
  senderEmailPlaceholder: string;
  topicLabel: string;
  topics: { value: string; label: string }[];
  messageLabel: string;
  messagePlaceholder: string;
  privacyPrefix: string;
  privacyLinkText: string;
  privacySuffix: string;
  privacyErrorText: string;
  submitBtn: string;
  submittingBtn: string;
  successTitle: string;
  successText: string;
  sendAnotherBtn: string;
  errorText: string;
}

// Lokalisierte Kontaktdaten und Formularlabels für Deutsch und Englisch
export const CONTACTS_DATA: Record<Language, ContactsContent> = {
  de: {
    pageTitle: "Kontakt",
    subtitle:
      "Sie suchen einen motivierten Auszubildenden als Fachinformatiker für Anwendungsentwicklung (ab 2027) oder möchten über ein Projekt sprechen? Schreiben Sie mir gerne direkt.",
    availabilityBadge: "Offen für Ausbildung 2027 · Praktikum · Projekte",
    directHeading: "Direkter Kontakt",
    emailLabel: "E-Mail",
    emailValue: "ohanchak@gmail.com",
    copyBtn: "Kopieren",
    copiedBtn: "Kopiert ✓",
    locationLabel: "Standort",
    locationValue: "74206 Bad Wimpfen (Raum Heilbronn / Stuttgart)",
    mobilityLabel: "Mobilität",
    mobilityValue: "Umzugsbereit · Führerschein Klasse B",
    channelsHeading: "Messenger & Profile",
    channels: [
      {
        label: "WhatsApp",
        value: "Direktnachricht schreiben",
        href: "https://wa.me/4915167028306",
        external: true,
      },
      {
        label: "GitHub",
        value: "github.com/AlexHanchak",
        href: "https://github.com/AlexHanchak",
        external: true,
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/oleksandrhanchak",
        href: "https://www.linkedin.com/in/oleksandrhanchak",
        external: true,
      },
    ],
    resumeHint: "Alle Stationen, Kenntnisse und PDF-Download:",
    resumeLinkText: "Zum Lebenslauf →",
    formHeading: "Nachricht senden",
    formDescription:
      "Füllen Sie das Formular aus — ich melde mich zeitnah bei Ihnen zurück.",
    nameLabel: "Ihr Name",
    namePlaceholder: "Max Mustermann / Unternehmen",
    senderEmailLabel: "Ihre E-Mail-Adresse",
    senderEmailPlaceholder: "name@unternehmen.de",
    topicLabel: "Anliegen",
    topics: [
      { value: "ausbildung", label: "Ausbildung 2027 (Fachinformatiker)" },
      { value: "job", label: "Jobangebot / Praktikum / Einstieg" },
      { value: "project", label: "Projekt / Zusammenarbeit" },
      { value: "other", label: "Allgemeine Anfrage" },
    ],
    messageLabel: "Nachricht",
    messagePlaceholder: "Ihre Nachricht an mich...",
    privacyPrefix: "Ich habe die ",
    privacyLinkText: "Datenschutzerklärung",
    privacySuffix:
      " zur Kenntnis genommen und stimme der Verarbeitung meiner Angaben zur Bearbeitung meiner Anfrage zu.",
    privacyErrorText:
      "Bitte bestätigen Sie zunächst die Datenschutzerklärung.",
    submitBtn: "Nachricht absenden",
    submittingBtn: "Wird gesendet...",
    successTitle: "Vielen Dank für Ihre Nachricht!",
    successText:
      "Ihre Anfrage wurde übermittelt. Ich antworte Ihnen so schnell wie möglich.",
    sendAnotherBtn: "Weitere Nachricht schreiben",
    errorText:
      "Senden fehlgeschlagen. Bitte schreiben Sie direkt per E-Mail oder WhatsApp.",
  },
  en: {
    pageTitle: "Contacts",
    subtitle:
      "Looking for a dedicated apprentice in Application Development (Ausbildung 2027) or want to discuss a project? Feel free to reach out directly.",
    availabilityBadge: "Open for Ausbildung 2027 · Internship · Projects",
    directHeading: "Direct Contact",
    emailLabel: "Email",
    emailValue: "ohanchak@gmail.com",
    copyBtn: "Copy",
    copiedBtn: "Copied ✓",
    locationLabel: "Location",
    locationValue: "74206 Bad Wimpfen, Germany (Heilbronn / Stuttgart area)",
    mobilityLabel: "Mobility",
    mobilityValue: "Open to relocation · Class B Driver's License",
    channelsHeading: "Messenger & Profiles",
    channels: [
      {
        label: "WhatsApp",
        value: "Send a direct message",
        href: "https://wa.me/4915167028306",
        external: true,
      },
      {
        label: "GitHub",
        value: "github.com/AlexHanchak",
        href: "https://github.com/AlexHanchak",
        external: true,
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/oleksandrhanchak",
        href: "https://www.linkedin.com/in/oleksandrhanchak",
        external: true,
      },
    ],
    resumeHint: "Full experience, tech stack, and PDF download:",
    resumeLinkText: "View Resume →",
    formHeading: "Send a Message",
    formDescription:
      "Fill out the form below and I will get back to you as soon as possible.",
    nameLabel: "Your Name",
    namePlaceholder: "Jane Doe / Company",
    senderEmailLabel: "Your Email",
    senderEmailPlaceholder: "name@company.com",
    topicLabel: "Topic",
    topics: [
      { value: "ausbildung", label: "Ausbildung 2027 (Apprenticeship)" },
      { value: "job", label: "Job Offer / Internship / Junior Role" },
      { value: "project", label: "Project / Collaboration" },
      { value: "other", label: "General Inquiry" },
    ],
    messageLabel: "Message",
    messagePlaceholder: "Write your message here...",
    privacyPrefix: "I have read the ",
    privacyLinkText: "Privacy Policy",
    privacySuffix:
      " and agree to the processing of my data to handle my inquiry.",
    privacyErrorText:
      "Please accept the Privacy Policy before submitting.",
    submitBtn: "Send Message",
    submittingBtn: "Sending...",
    successTitle: "Thank you for your message!",
    successText:
      "Your message has been received. I will get back to you shortly.",
    sendAnotherBtn: "Send another message",
    errorText:
      "Failed to send. Please reach out directly via email or WhatsApp.",
  },
};