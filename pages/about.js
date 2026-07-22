import Head from "next/head";
import styles from "@/styles/About.module.css";

const SKILLS = [
  "React",
  "Next.js",
  "Redux Toolkit",
  "Node.js",
  "Express",
  "Supabase / PostgreSQL",
  "REST APIs",
  "TypeScript",
  "React Bootstrap",
  "Git & GitHub",
];

export default function About() {
  return (
    <>
      <Head>
        <title>About — Martin Ndegwa</title>
      </Head>

      <main className="container">
        <section className={styles.section}>
          <h1 className={styles.heading}>About Me</h1>
          <p className={styles.bio}>
            I&apos;m a full-stack developer focused on building complete, working
            software rather than just prototypes — wiring up real state
            management, persistence, and routing rather than stopping at a
            static mockup. Recent work spans a course-platform backend and live
            class scheduling feature, several React front ends (product
            catalogs, movie browsers with client-side routing, Redux-driven
            to-do apps), and integrating third-party APIs. I care about
            getting the small details right: validating edge cases, fixing
            bugs as I find them, and verifying things actually run before
            calling them done.
          </p>

          <h2 className={styles.subheading}>Skills</h2>
          <ul className={styles.skillGrid}>
            {SKILLS.map((skill) => (
              <li key={skill} className={styles.skillItem}>
                {skill}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
