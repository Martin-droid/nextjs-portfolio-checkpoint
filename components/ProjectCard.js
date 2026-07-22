import Image from "next/image";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ title, description, imageUrl, repoUrl, tags }) {
  return (
    <li className={styles.card}>
      <Image src={imageUrl} alt={title} width={400} height={220} className={styles.image} />
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <ul className={styles.tags}>
          {tags.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>
        <a href={repoUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
          View on GitHub →
        </a>
      </div>
    </li>
  );
}
