import { links } from '../data/links.js';

export default function Links() {
  return (
    <nav aria-label='Contact and profiles'>
      {['Email', 'GitHub', 'LinkedIn', 'X'].map(label => {
        const link = links.find(item =>
          label === 'Email' ? item.url.startsWith('mailto:') : item.label === label
        );

        return (
          link && (
            <a
              key={label}
              href={link.url}
              aria-label={label}
              target='_blank'
              rel='noopener noreferrer'
            >
              {label}
            </a>
          )
        );
      })}
    </nav>
  );
}
