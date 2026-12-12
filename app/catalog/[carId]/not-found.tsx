import Link from "next/link";
import styles from "./page.module.css";
export default function CarNotFound() {
  return <section className={styles.state}><h1>Car not found</h1><p>This vehicle may no longer be available.</p><Link href="/catalog">Back to catalog</Link></section>;
}
