import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Martin Ndegwa — Portfolio</title>
        <meta
          name="description"
          content="Portfolio of Martin Ndegwa, a full-stack developer building web apps with React, Node.js, and Next.js."
        />
      </Head>

      <main className="container">
        <section className={styles.hero}>
          <div className={styles.introText}>
            <p className={styles.eyebrow}>Full-Stack Developer</p>
            <h1 className={styles.name}>Hi, I&apos;m Martin Ndegwa</h1>
            <p className={styles.tagline}>
              I build web applications end to end — from React/Next.js front ends to
              Node.js and Express APIs backed by SQL and Redux-driven state. I like
              turning rough checkpoint specs into working, well-structured software.
            </p>
            <div className={styles.ctas}>
              <Link href="/projects" className={styles.primaryBtn}>
                View My Work
              </Link>
              <Link href="/contact" className={styles.secondaryBtn}>
                Get In Touch
              </Link>
            </div>
          </div>

          <div className={styles.avatarWrap}>
            <Image
              src="https://placehold.co/280x280/38bdf8/0f172a/png?text=MN"
              alt="Martin Ndegwa"
              width={280}
              height={280}
              priority
            />
          </div>
        </section>
      </main>
    </>
  );
}
