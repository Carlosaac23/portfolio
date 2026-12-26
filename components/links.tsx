import { Mail, ArrowUpRight } from 'lucide-react';

import { links } from '@/data/links';

export default function Links() {
  return (
    <nav className="mt-2 flex gap-2 text-sm" aria-label="Contact and profiles">
      {links.map(link => (
        <a
          className="flex items-center gap-0.5 hover:underline hover:underline-offset-1"
          key={link.title}
          title={link.title}
          href={link.url}
          target="_blank"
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
