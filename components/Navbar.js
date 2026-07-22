import Link from "next/link";
import { useRouter } from "next/router";
import styles from "./Navbar.module.css";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const router = useRouter();

  return (
    <nav className={styles.nav}>
      <div className={`${styles.inner} container`}>
        <Link href="/" className={styles.brand}>
          Martin Ndegwa
        </Link>
        <ul className={styles.links}>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`${styles.link} ${router.pathname === item.href ? styles.active : ""}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
