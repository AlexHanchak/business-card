import { Link } from "react-router-dom";
import type { Language } from "../../components/layout/Header/Header";
import styles from "./Legal.module.css";

interface DatenschutzProps {
  lang: Language;
}

// Kontaktdaten des Verantwortlichen gemäß DSGVO
const CONTROLLER_DATA = {
  fullName: "Oleksandr Hanchak",
  streetAndNumber: "Magnusstraße 32",
  postalCodeAndCity: "74206 Bad Wimpfen, Deutschland",
  email: "ohanchak@gmail.com",
};

export const Datenschutz = ({ lang }: DatenschutzProps) => {
  const isDe = lang === "de";

  return (
    <div className={styles.legalPage}>
      <header className={styles.header}>
        <p className={styles.badge}>
          {isDe ? "Datenschutz · DSGVO" : "Privacy · GDPR"}
        </p>
        <h1>
          {isDe ? "Datenschutzerklärung" : "Privacy Policy (Datenschutzerklärung)"}
        </h1>
        <p className={styles.subtitle}>
          {isDe
            ? "Informationen über die Verarbeitung personenbezogener Daten beim Besuch dieser Website gemäß der Datenschutz-Grundverordnung (DSGVO)."
            : "Information on the processing of personal data when visiting this website in accordance with the General Data Protection Regulation (GDPR)."}
        </p>
      </header>

      <section className={styles.section}>
        <h2>
          {isDe
            ? "1. Verantwortlicher im Sinne der DSGVO"
            : "1. Controller under the GDPR"}
        </h2>
        <p>
          {isDe
            ? "Verantwortlich für die Datenverarbeitung auf dieser Website ist:"
            : "The controller responsible for data processing on this website is:"}
        </p>
        <p>
          <strong>{CONTROLLER_DATA.fullName}</strong>
          <br />
          {CONTROLLER_DATA.streetAndNumber}
          <br />
          {CONTROLLER_DATA.postalCodeAndCity}
          <br />
          {isDe ? "E-Mail" : "Email"}:{" "}
          <a href={`mailto:${CONTROLLER_DATA.email}`} className={styles.link}>
            {CONTROLLER_DATA.email}
          </a>
        </p>
      </section>

      <section className={styles.section}>
        <h2>
          {isDe
            ? "2. Hosting bei Netlify und Server-Logfiles"
            : "2. Hosting via Netlify and Server Log Files"}
        </h2>
        <p>
          {isDe
            ? "Diese Website wird über Netlify gehostet (Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, USA; ggf. mit Auslieferung über ein weltweites CDN). Beim Aufruf der Website werden durch die Infrastruktur des Hosters automatisch Informationen in sogenannten Server-Logfiles erfasst, die Ihr Browser übermittelt. Dazu gehören insbesondere IP-Adresse, Datum und Uhrzeit der Anfrage, Zeitzonendifferenz, aufgerufene Seite/Datei, Referrer-URL, verwendeter Browser und Betriebssystem."
            : "This website is hosted on Netlify (Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, USA; delivery may occur via a global CDN). When you access the site, hosting infrastructure automatically records information in server log files transmitted by your browser, such as IP address, date and time of request, requested resource, referrer URL, browser type, and operating system."}
        </p>
        <p>
          {isDe ? (
            <>
              Die Verarbeitung erfolgt zur technischen Bereitstellung,
              Ausfallsicherheit und Sicherheit der Website auf Grundlage von Art. 6
              Abs. 1 lit. f DSGVO (berechtigtes Interesse). Weitere Informationen
              finden Sie in der Datenschutzerklärung von Netlify unter{" "}
              <a
                href="https://www.netlify.com/privacy/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                netlify.com/privacy
              </a>
              .
            </>
          ) : (
            <>
              Processing is carried out to ensure reliable delivery and security
              of the website pursuant to Art. 6(1)(f) GDPR (legitimate
              interests). Further details are available in Netlify&apos;s privacy
              policy at{" "}
              <a
                href="https://www.netlify.com/privacy/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                netlify.com/privacy
              </a>
              .
            </>
          )}
        </p>
      </section>

      <section className={styles.section}>
        <h2>
          {isDe
            ? "3. Lokaler Speicher (Theme- und Spracheinstellung)"
            : "3. Local Storage (Theme and Language Preferences)"}
        </h2>
        <p>
          {isDe
            ? "Diese Website verwendet keine Werbe- oder Tracking-Cookies und keine Drittanbieter-Analyse-Skripte. Sofern Ihre gewählte Darstellung (Hell-/Dunkelmodus) oder Sprache im lokalen Speicher Ihres Browsers (Local Storage) abgelegt wird, dient dies ausschließlich der technischen Umsetzung Ihrer Einstellung."
            : "This website does not use advertising or tracking cookies or third-party analytics scripts. If your selected theme (light/dark) or language preference is stored in your browser's local storage, it is used solely to preserve your display choice."}
        </p>
      </section>

      <section className={styles.section}>
        <h2>
          {isDe
            ? "4. Kontaktaufnahme per E-Mail oder Kontaktformular"
            : "4. Contact via Email or Contact Form"}
        </h2>
        <p>
          {isDe ? (
            <>
              Wenn Sie per E-Mail oder über das Kontaktformular Kontakt aufnehmen,
              werden Ihre Angaben (Name, E-Mail-Adresse, Anliegen und
              Nachrichtentext) zur Bearbeitung Ihrer Anfrage verarbeitet (Art. 6
              Abs. 1 lit. a, b bzw. lit. f DSGVO). Für die technische Zustellung
              von Nachrichten über das Kontaktformular wird der Dienst Web3Forms
              genutzt, über den Ihre Eingaben an meine E-Mail-Adresse
              weitergeleitet werden. Weitere Informationen finden Sie unter{" "}
              <a
                href="https://web3forms.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                web3forms.com/privacy
              </a>
              .
            </>
          ) : (
            <>
              If you contact me by email or via the contact form, your details
              (name, email address, topic, and message) are processed to handle
              your inquiry pursuant to Art. 6(1)(a), (b), or (f) GDPR. Form
              submissions are technically delivered using the Web3Forms service,
              which forwards your message to my email address. More information
              is available at{" "}
              <a
                href="https://web3forms.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                web3forms.com/privacy
              </a>
              .
            </>
          )}
        </p>
      </section>

      <section className={styles.section}>
        <h2>
          {isDe
            ? "5. Ihre Rechte als betroffene Person"
            : "5. Your Rights as a Data Subject"}
        </h2>
        <p>
          {isDe
            ? "Ihnen stehen nach der DSGVO insbesondere die Rechte auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO) sowie Widerspruch gegen die Verarbeitung (Art. 21 DSGVO) zu. Zudem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (z. B. dem Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg, LfDI)."
            : "Under the GDPR, you have the right of access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20), and objection to processing (Art. 21). You also have the right to lodge a complaint with a supervisory authority (such as the State Commissioner for Data Protection and Freedom of Information Baden-Württemberg, LfDI)."}
        </p>
      </section>

      <div className={styles.bottomNav}>
        <Link to="/impressum" className={styles.link}>
          ← {isDe ? "Zum Impressum" : "Go to Impressum"}
        </Link>
        <Link to="/" className={styles.link}>
          {isDe ? "Zurück zur Startseite" : "Back to home"}
        </Link>
      </div>
    </div>
  );
};