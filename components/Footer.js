import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <span>© {year} Martin Ndegwa. Built with Next.js.</span>
        <ul className={styles.links}>
          <li>
            <a href="https://github.com/Martin-droid" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href="mailto:ndegwamartin48@gmail.com">Email</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
