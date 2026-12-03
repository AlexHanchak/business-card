import { useState, useRef } from "react";
import type { Language } from "../../components/layout/Header/Header";
import { RESUME_DATA, type ResumeTrack } from "./resumeData";
import styles from "./Resume.module.css";

interface ResumeProps {
  lang: Language;
}

export const Resume = ({ lang }: ResumeProps) => {
  const [track, setTrack] = useState<ResumeTrack>("ausbildung");
  const data = RESUME_DATA[lang];
  const variant = data.variants[track];
  const sheetRef = useRef<HTMLElement | null>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.resumePage}>
      <div className={`${styles.toolbar} ${styles.noPrint}`}>
        <div className={styles.toolbarLeft}>
          <h1>{data.pageTitle}</h1>

          <div className={styles.trackSwitch} role="tablist" aria-label={data.pageTitle}>
            <button
              type="button"
              role="tab"
              aria-selected={track === "ausbildung"}
              className={
                track === "ausbildung"
                  ? `${styles.trackBtn} ${styles.trackBtnActive}`
                  : styles.trackBtn
              }
              onClick={() => setTrack("ausbildung")}
            >
              {data.variants.ausbildung.tabLabel}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={track === "work"}
              className={
                track === "work"
                  ? `${styles.trackBtn} ${styles.trackBtnActive}`
                  : styles.trackBtn
              }
              onClick={() => setTrack("work")}
            >
              {data.variants.work.tabLabel}
            </button>
          </div>
        </div>

        <div className={styles.toolbarActions}>
          <a
            href={variant.pdfUrl}
            download={variant.pdfFileName}
            className={styles.downloadBtn}
          >
            {variant.downloadLabel}
          </a>
          <button
            type="button"
            onClick={handlePrint}
            className={styles.printBtn}
          >
            {data.printLabel}
          </button>
        </div>
      </div>

      <article ref={sheetRef} className={styles.sheet}>
        <header className={styles.sheetHeader}>
          <div className={styles.photoWrap}>
            <img
              src={data.photoUrl}
              alt={data.photoAlt}
              className={styles.photo}
            />
          </div>

          <div className={styles.headerInfo}>
            <h2>{data.fullName}</h2>
            <p className={styles.role}>{variant.targetRole}</p>
            <p className={styles.meta}>{data.metaLine}</p>
            <p className={styles.links}>{data.linksLine}</p>
          </div>
        </header>

        <section className={styles.block}>
          <h3>{data.profileHeading}</h3>
          <p>{variant.profileText}</p>
        </section>

        <section className={styles.block}>
          <h3>{data.experienceHeading}</h3>
          {variant.experience.map((item) => (
            <div key={`${item.period}-${item.role}`} className={styles.entry}>
              <div className={styles.entryTop}>
                <strong>
                  {item.role} — {item.organization}
                </strong>
                <span>{item.period}</span>
              </div>
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className={styles.block}>
          <h3>{data.educationHeading}</h3>
          {variant.education.map((edu) => (
            <div key={`${edu.period}-${edu.title}`} className={styles.entry}>
              <div className={styles.entryTop}>
                <strong>{edu.title}</strong>
                <span>{edu.period}</span>
              </div>
              <p className={styles.entrySub}>{edu.details}</p>
            </div>
          ))}
        </section>

        <section className={styles.block}>
          <h3>{data.skillsHeading}</h3>
          <dl className={styles.gridList}>
            {data.skills.map((row) => (
              <div key={row.label} className={styles.gridRow}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.block}>
          <h3>{data.languagesHeading}</h3>
          <dl className={styles.gridList}>
            {data.languages.map((row) => (
              <div key={row.label} className={styles.gridRow}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>
    </div>
  );
};