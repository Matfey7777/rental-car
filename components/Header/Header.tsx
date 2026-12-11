import Link from "next/link";
import style from "./Header.module.css";

export default function Header() {
  return (
    <header className={`container ${style.header}`}>
      <Link href="/">
        <svg className={style.logo}>
          <use href="/symbol-defs.svg#icon-Logo" />
        </svg>
      </Link>

      <nav>
        <ul className={style.navList}>
          <li>
            <Link className={style.itemLink} href="/">
              Home
            </Link>
          </li>
          <li>
            <Link className={style.itemLink} href="/catalog">
              Catalog
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
