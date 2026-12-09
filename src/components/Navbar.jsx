import { Link, NavLink, useLocation } from 'react-router-dom';
import ThemeSwitcher from './ThemeSwitcher';

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const section = pathname === '/' ? hash : '';

  return (
    <header className="site-header">
      <div className="nav-inner container">
        <Link to="/" className="wordmark" aria-label="Promise Omisakin, home">
          Promise<span aria-hidden="true">.</span>
        </Link>

        <nav aria-label="Main navigation">
          <Link to="/#projects" aria-current={section === '#projects' ? 'location' : undefined}>Projects</Link>
          <Link to="/#skills" aria-current={section === '#skills' ? 'location' : undefined}>Skills</Link>
          <NavLink to="/contact" className="nav-contact">Contact</NavLink>
          <ThemeSwitcher />
        </nav>
      </div>
    </header>
  );
}
