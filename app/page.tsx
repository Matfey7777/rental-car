import Link from "next/link";
import style from "./page.module.css";

export default function Home() {
  return (
    <section className={style.hero}>
      <div className={`container ${style.content}`}>
        <h1 className={style.title}>Find your perfect rental car</h1>
        <p className={style.text}>
          Reliable and budget-friendly rentals for any journey
        </p>
        <Link href="/catalog" className={style.button}>
          View Catalog
        </Link>
      </div>
    </section>
  );
}
