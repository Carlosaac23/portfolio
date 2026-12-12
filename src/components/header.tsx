export default function Header({ projectsPage }: { projectsPage: boolean }) {
  return (
    <header class='site-bar'>
      <a href='/' aria-label='Carlos Acosta, home'>
        C. A. / Portfolio
      </a>
      <nav aria-label='Main navigation'>
        {projectsPage ? <a href='/'>← Home</a> : <a href='/projects'>Projects →</a>}
      </nav>
    </header>
  );
}
