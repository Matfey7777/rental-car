import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <main className="not-found-main">
      <Image src="/not-found.png" alt="" width={414} height={388} preload />
      <h1 className="not-found-title">Page not found</h1>
      <p className="not-found-text">
        The page or car you are looking for doesn’t exist. Check the address or browse our catalog.
      </p>
      <Link href="/catalog" className="not-found-button" prefetch={false}>
        Go to catalog
      </Link>
    </main>
  );
}
