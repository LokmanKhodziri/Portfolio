import Reveal from "../common/Reveal";
import styles from "./ResumeStyles.module.css";
import CV from "../../assets/Lokman-Khodziri-Fullstack-Developer-Resume.pdf";

type ResumeEntry = {
  role: string;
  org: string;
  date: string;
  detail: string;
};

const engineeringExperience: ResumeEntry[] = [
  {
    role: "Product Development Technician II",
    org: "TF-AMD Microelectronics",
    date: "Aug 2024 – Jul 2026",
    detail:
      "Streamlined data-analysis workflows (15% faster reporting) and documented troubleshooting procedures that cut testing cycle time by 10%.",
  },
  {
    role: "Assistant Process Engineer",
    org: "Jinko Solar",
    date: "Oct 2022 – Jan 2024",
    detail:
      "Increased production yield by 12% and reduced equipment downtime by 10% through data-driven root cause analysis and process optimisation.",
  },
  {
    role: "Process Technician 3",
    org: "JA Solar",
    date: "Feb 2018 – Jun 2022",
    detail:
      "Diffusion, laser marking and oxidation specialist — SPC monitoring, root cause analysis, process improvement and equipment maintenance.",
  },
  {
    role: "CNC Machinist",
    org: "Exalta",
    date: "Aug 2026 – Present",
    detail:
      "Fanuc CNC controls, tooling changes, engineering-drawing interpretation and dimensional measurement.",
  },
];

const education: ResumeEntry[] = [
  {
    role: "Bachelor's Degree in Information Technology",
    org: "Open University Malaysia (OUM)",
    date: "Expected 2027",
    detail: "Final-year IT studies alongside professional engineering work.",
  },
  {
    role: "Java Full Stack Development Programme",
    org: "Train2Place (MyMahir Programme)",
    date: "Jul – Aug 2025",
    detail:
      "Spring Boot, React, MySQL, JWT authentication, Docker Compose and Jenkins CI/CD — capstone: ExpenseTracker.",
  },
  {
    role: "Diploma in Electronics (Communication)",
    org: "Politeknik Tuanku Syed Sirajuddin",
    date: "2013 – 2017",
    detail: "",
  },
];

function Entry({ entry }: { entry: ResumeEntry }) {
  return (
    <li className={styles.entry}>
      <div className={styles.entryHead}>
        <h4 className={styles.entryTitle}>
          {entry.role}
          <span className={styles.entryOrg}> — {entry.org}</span>
        </h4>
        <p className={styles.entryDate}>{entry.date}</p>
      </div>
      {entry.detail ? <p className={styles.entryDetail}>{entry.detail}</p> : null}
    </li>
  );
}

function Resume() {
  return (
    <section id="resume" className={styles.container}>
      <Reveal>
        <div className="sectionHeader">
          <p className="sectionEyebrow">Resume</p>
          <h2 className="sectionTitle">From production lines to production apps</h2>
          <p className="sectionSubtitle">
            8+ years in semiconductor, solar and CNC engineering, now building
            full-stack products — React Native and TypeScript on the client,
            Supabase, Next.js and Spring Boot on the server.
          </p>
        </div>
      </Reveal>

      <div className={styles.layout}>
        <div>
          <Reveal>
            <h3 className={styles.groupTitle}>Software</h3>
            <ul className={styles.entries}>
              <li className={styles.entry}>
                <div className={styles.entryHead}>
                  <h4 className={styles.entryTitle}>
                    Creator / Lead Developer
                    <span className={styles.entryOrg}> — Shiftlet</span>
                  </h4>
                  <p className={styles.entryDate}>Current</p>
                </div>
                <p className={styles.entryDetail}>
                  Offline-first shift calendar for rotating-shift workers —
                  React Native/TypeScript with SQLite locally and Supabase
                  (Auth, Postgres RLS, Edge Functions) for optional cloud
                  backup and sync. Live on web; preparing for Google Play
                  launch.
                </p>
              </li>
            </ul>
          </Reveal>

          <Reveal>
            <h3 className={styles.groupTitle}>Engineering background</h3>
            <ul className={styles.entries}>
              {engineeringExperience.map((entry) => (
                <Entry key={entry.role} entry={entry} />
              ))}
            </ul>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <h3 className={styles.groupTitle}>Education &amp; training</h3>
            <ul className={styles.entries}>
              {education.map((entry) => (
                <Entry key={entry.role} entry={entry} />
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <div className={styles.actions}>
              <a
                href={CV}
                download="Lokman-Khodziri-Fullstack-Developer-Resume.pdf"
                className={styles.primaryButton}
              >
                Download resume (PDF)
              </a>
              <p className={styles.actionNote}>
                Also on{" "}
                <a
                  href="https://www.linkedin.com/in/lokmankhodziri/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>{" "}
                and{" "}
                <a
                  href="https://github.com/LokmanKhodziri"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Resume;
