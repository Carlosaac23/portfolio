import { useState } from 'hono/jsx';

import Links from './links.js';

export default function Footer() {
  const [year] = useState(() => new Date().getFullYear());

  return (
    <footer class='site-bar'>
      <Links />
      <span> © {year}</span>
    </footer>
  );
}
