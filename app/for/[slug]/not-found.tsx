import Link from "next/link";
import styles from "./resume.module.css";

// Same answer for an unknown link and a link that was turned off, so the page
// never hints that a link once existed.
export default function NotActive() {
  return (
    <main className={styles.gone}>
      <p className={styles.kick}>Cleven Wright</p>
      <h1>This link is not active.</h1>
      <p>You can still read about Cleven and get in touch on his main page.</p>
      <Link className={styles.btnGold} href="/">
        Go to clevenwright.com
      </Link>
    </main>
  );
}
