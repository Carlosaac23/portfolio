import SoundToggle from './sound-toggle.js';

export default function Header({ projectsPage }: { projectsPage: boolean }) {
  return (
    <header class='site-bar'>
      <a href='/' aria-label='Carlos Acosta, home'>
        C. A. / Portfolio
      </a>
      <div class='site-actions'>
        <nav aria-label='Main navigation'>
          {projectsPage ? <a href='/'>← Home</a> : <a href='/projects'>Projects →</a>}
        </nav>
        <SoundToggle />
      </div>
    </header>
  );
}
