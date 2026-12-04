import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import type { Language } from "../../components/layout/Header/Header";
import { CONTACTS_DATA } from "./contactsData";
import styles from "./Contacts.module.css";

interface ContactsProps {
  lang: Language;
}

const WEB3FORMS_ACCESS_KEY = process.env.REACT_APP_WEB3FORMS_KEY || "";

// Kontaktseite mit Direktkanälen und DSGVO-konformem Kontaktformular
export const Contacts = ({ lang }: ContactsProps) => {
  const data = CONTACTS_DATA[lang];

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(data.topics[0].value);
  const [message, setMessage] = useState("");
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.emailValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const resetFormFields = () => {
    setName("");
    setEmail("");
    setMessage("");
    setAcceptedPrivacy(false);
    setFormError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    if (!acceptedPrivacy) {
      setFormError(data.privacyErrorText);
      return;
    }

    setStatus("submitting");

    const selectedTopicLabel =
      data.topics.find((t) => t.value === topic)?.label ?? topic;

    if (!WEB3FORMS_ACCESS_KEY) {
      // Demo-Modus ohne API-Schlüssel
      setTimeout(() => {
        setStatus("success");
        resetFormFields();
      }, 400);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `[hanchak.tech] ${selectedTopicLabel} — ${name}`,
          name,
          email,
          topic: selectedTopicLabel,
          message,
          privacy_accepted: true,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        resetFormFields();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className={styles.contactsPage}>
      <header className={styles.pageHeader}>
        <p className={styles.badge}>{data.availabilityBadge}</p>
        <h1>{data.pageTitle}</h1>
        <p className={styles.subtitle}>{data.subtitle}</p>
      </header>

      <div className={styles.grid}>
        {/* Linke Spalte: Direkte Kontaktwege und Profile */}
        <aside className={styles.infoCard}>
          <h2>{data.directHeading}</h2>

          <div className={styles.infoList}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>{data.emailLabel}</span>
              <div className={styles.emailRow}>
                <a href={`mailto:${data.emailValue}`} className={styles.emailLink}>
                  {data.emailValue}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={styles.copyBtn}
                >
                  {copied ? data.copiedBtn : data.copyBtn}
                </button>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>{data.locationLabel}</span>
              <span className={styles.infoValue}>{data.locationValue}</span>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>{data.mobilityLabel}</span>
              <span className={styles.infoValue}>{data.mobilityValue}</span>
            </div>
          </div>

          <div className={styles.channelsBlock}>
            <h3>{data.channelsHeading}</h3>
            <ul className={styles.channelsList}>
              {data.channels.map((channel) => (
                <li key={channel.href}>
                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className={styles.channelLink}
                  >
                    <strong>{channel.label}</strong>
                    <span>{channel.value} ↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.resumeCallout}>
            <p>{data.resumeHint}</p>
            <Link to="/resume" className={styles.resumeLink}>
              {data.resumeLinkText}
            </Link>
          </div>
        </aside>

        {/* Rechte Spalte: Kontaktformular */}
        <section className={styles.formCard} aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading">{data.formHeading}</h2>
          <p className={styles.formDesc}>{data.formDescription}</p>

          {status === "success" ? (
            <div className={styles.successBox} role="status">
              <h3>{data.successTitle}</h3>
              <p>{data.successText}</p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className={styles.secondaryBtn}
              >
                {data.sendAnotherBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label htmlFor="contact-name">{data.nameLabel}</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={data.namePlaceholder}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-email">{data.senderEmailLabel}</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={data.senderEmailPlaceholder}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-topic">{data.topicLabel}</label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  {data.topics.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message">{data.messageLabel}</label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={data.messagePlaceholder}
                />
              </div>

              <div className={styles.checkboxField}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    required
                    checked={acceptedPrivacy}
                    onChange={(e) => {
                      setAcceptedPrivacy(e.target.checked);
                      if (formError) setFormError(null);
                    }}
                  />
                  <span>
                    {data.privacyPrefix}
                    <Link
                      to="/datenschutz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.inlineLink}
                    >
                      {data.privacyLinkText}
                    </Link>
                    {data.privacySuffix}
                  </span>
                </label>
              </div>

              {formError && (
                <p className={styles.errorMsg} role="alert">
                  {formError}
                </p>
              )}

              {status === "error" && (
                <p className={styles.errorMsg} role="alert">
                  {data.errorText}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className={styles.submitBtn}
              >
                {status === "submitting" ? data.submittingBtn : data.submitBtn}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};