import { Mail, ArrowUpRight } from 'lucide-react';

import { links } from '@/data/links';

export default function Links() {
  return (
    <nav className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm" aria-label="Contact and profiles">
      {links.map(link => (
        <a
          className="inline-flex min-h-8 min-w-6 items-center gap-0.5 rounded-sm underline-offset-2 hover:underline hover:underline-offset-1 focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2"
          key={link.title}
          title={link.title}
          href={link.url}
          target={link.url.startsWith('mailto:') ? undefined : '_blank'}
          rel="noopener noreferrer"
        >
          {link.label}
          {link.label === 'Mail me' ? (
            <Mail size={14} aria-hidden="true" />
          ) : (
            <ArrowUpRight size={14} aria-hidden="true" />
          )}
        </a>
      ))}
    </nav>
  );
}
