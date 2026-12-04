import { Link } from "react-router-dom";
import type { Language } from "../../components/layout/Header/Header";
import styles from "./Legal.module.css";

interface ImpressumProps {
  lang: Language;
}

// Pflichtangaben des Diensteanbieters gemäß § 5 DDG
const PROVIDER_DATA = {
  fullName: "Oleksandr Hanchak",
  streetAndNumber: "Magnusstraße 32",
  postalCodeAndCity: "74206 Bad Wimpfen, Deutschland",
  email: "ohanchak@gmail.com",
  phoneHref: "+4915167028306",
  phoneDisplay: "+49 151 67028306",
};

export const Impressum = ({ lang }: ImpressumProps) => {
  const isDe = lang === "de";

  return (
    <div className={styles.legalPage}>
      <header className={styles.header}>
        <p className={styles.badge}>
          {isDe ? "Rechtliche Hinweise · § 5 DDG" : "Legal Notice · § 5 DDG"}
        </p>
        <h1>{isDe ? "Impressum" : "Impressum (Legal Notice)"}</h1>
        <p className={styles.subtitle}>
          {isDe
            ? "Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG) für dieses persönliche Portfolio- und Bewerbungsangebot."
            : "Mandatory provider information pursuant to Section 5 of the German Digital Services Act (DDG) for this personal portfolio website."}
        </p>
      </header>

      <section className={styles.section}>
        <h2>{isDe ? "Angaben gemäß § 5 DDG" : "Provider Information (§ 5 DDG)"}</h2>
        <p>
          <strong>{PROVIDER_DATA.fullName}</strong>
          <br />
          {PROVIDER_DATA.streetAndNumber}
          <br />
          {PROVIDER_DATA.postalCodeAndCity}
        </p>
      </section>

      <section className={styles.section}>
        <h2>{isDe ? "Kontakt" : "Contact"}</h2>
        <p>
          {isDe ? "E-Mail" : "Email"}:{" "}
          <a href={`mailto:${PROVIDER_DATA.email}`} className={styles.link}>
            {PROVIDER_DATA.email}
          </a>
          <br />
          {isDe ? "Telefon" : "Phone"}:{" "}
          <a href={`tel:${PROVIDER_DATA.phoneHref}`} className={styles.link}>
            {PROVIDER_DATA.phoneDisplay}
          </a>
        </p>
      </section>

      <section className={styles.section}>
        <h2>
          {isDe
            ? "Verantwortlich für den Inhalt"
            : "Person Responsible for Editorial Content"}
        </h2>
        <p>
          {PROVIDER_DATA.fullName}
          <br />
          {PROVIDER_DATA.streetAndNumber}
          <br />
          {PROVIDER_DATA.postalCodeAndCity}
        </p>
      </section>

      <section className={styles.section}>
        <h2>{isDe ? "Haftung für Inhalte" : "Liability for Content"}</h2>
        <p>
          {isDe
            ? "Die Inhalte dieser Seiten wurden mit größter Sorgfalt erstellt. Als Diensteanbieter bin ich gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG bin ich als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt."
            : "The contents of these pages have been created with great care. As a service provider, I am responsible for my own content on these pages under general law pursuant to Section 7 (1) DDG. Pursuant to Sections 8 to 10 DDG, I am not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity. Obligations to remove or block the use of information under general laws remain unaffected."}
        </p>
      </section>

      <section className={styles.section}>
        <h2>{isDe ? "Haftung für Links" : "Liability for Links"}</h2>
        <p>
          {isDe
            ? "Dieses Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen Einfluss habe. Deshalb kann ich für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich."
            : "This website contains links to external third-party websites over whose content I have no influence. Therefore, I cannot assume any liability for such third-party content. The respective provider or operator of linked pages is always responsible for their content."}
        </p>
      </section>

      <section className={styles.section}>
        <h2>{isDe ? "Urheberrecht" : "Copyright"}</h2>
        <p>
          {isDe
            ? "Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Beiträge Dritter sind als solche gekennzeichnet. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der vorherigen schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers."
            : "Content and works created on these pages are subject to German copyright law. Contributions by third parties are marked as such. Reproduction, editing, distribution, and any form of commercialization outside the limits of copyright require prior written consent."}
        </p>
      </section>

      <div className={styles.bottomNav}>
        <Link to="/" className={styles.link}>
          ← {isDe ? "Zurück zur Startseite" : "Back to home"}
        </Link>
        <Link to="/datenschutz" className={styles.link}>
          {isDe ? "Datenschutzerklärung →" : "Privacy Policy →"}
        </Link>
      </div>
    </div>
  );
};