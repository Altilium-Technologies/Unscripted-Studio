import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';
import { useScrolled } from '../../hooks/useScroll';
import { Button } from './Button';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isScrolled = useScrolled(32);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isSolid = isScrolled || menuOpen || location.pathname !== '/';

  const getNavClassName = (to: string) => {
    return ({ isActive }: { isActive: boolean }) =>
      isActive || (to === '/services' && location.pathname === '/facilities')
        ? 'active'
        : undefined;
  };

  return (
    <header className={isSolid ? 'solid' : ''}>
      <div className="header-inner">
        <Link to="/" className="logo" aria-label={`${siteConfig.name} home`}>
          <img src={siteConfig.logo} alt={siteConfig.logoAlt} />
        </Link>

        <nav className="desktop" aria-label="Primary navigation">
          {siteConfig.navLinks.map((item) => (
            <NavLink
              key={item.to}
              end={item.to === '/'}
              to={item.to}
              className={getNavClassName(item.to)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Button>Book Now</Button>
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="mobile" aria-label="Mobile navigation">
          {siteConfig.navLinks.map((item) => (
            <NavLink
              key={item.to}
              end={item.to === '/'}
              to={item.to}
              className={getNavClassName(item.to)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
