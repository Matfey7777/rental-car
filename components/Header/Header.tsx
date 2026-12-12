'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import css from './Header.module.css';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/catalog', label: 'Catalog' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={css.header}>
      <div className={css.container}>
        <Link
          href="/"
          className={css.logo}
          aria-label="RentalCar — go to home page"
          prefetch={false}
        >
          <svg width={102} height={16} aria-label="RentalCar" role="img">
            <use href="/symbol-defs.svg#icon-Logo" />
          </svg>
        </Link>

        <nav aria-label="Main navigation">
          <ul className={css.navList}>
            {navLinks.map(({ href, label }) => {
              const isActive = pathname === href;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    prefetch={false}
                    className={isActive ? `${css.navLink} ${css.active}` : css.navLink}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
