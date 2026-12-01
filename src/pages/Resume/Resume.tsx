import { useRef } from "react";
import type { Language } from "../../components/layout/Header/Header";
import { RESUME_DATA } from "./resumeData";
import styles from "./Resume.module.css";

interface ResumeProps {
  lang: Language;
}

export const Resume = ({ lang }: ResumeProps) => {
  const data = RESUME_DATA[lang];
  const sheetRef = useRef<HTMLElement | null>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.resumePage}>
      <div className={`${styles.toolbar} ${styles.noPrint}`}>
        <h1>{data.pageTitle}</h1>
        <div className={styles.toolbarActions}>
          <a
            href={data.pdfUrl}
            download={data.pdfFileName}
            className={styles.downloadBtn}
          >
            {data.downloadLabel}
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
          <h2>{data.fullName}</h2>
          <p className={styles.role}>{data.targetRole}</p>
          <p className={styles.meta}>{data.metaLine}</p>
          <p className={styles.links}>{data.linksLine}</p>
        </header>

        <section className={styles.block}>
          <h3>{data.profileHeading}</h3>
          <p>{data.profileText}</p>
        </section>

        <section className={styles.block}>
          <h3>{data.experienceHeading}</h3>
          {data.experience.map((item) => (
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
          {data.education.map((edu) => (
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