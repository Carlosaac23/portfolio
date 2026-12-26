import { cacheLife } from 'next/cache';

export default async function Footer() {
  'use cache';
  cacheLife('days');

  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto w-full max-w-2xl px-6">
      <p className="border-t border-neutral-200 py-5 text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
        © {year} Carlos Acosta
      </p>
    </footer>
  );
}
