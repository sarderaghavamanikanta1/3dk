import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Scroll transparency effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isResearchHub = location.pathname.startsWith('/lithium-ion');

  return (
    <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link to="/team" className={styles.logo}>
          Crystal Paradigm
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          {isResearchHub ? (
            <>
              <Link to="/lithium-ion" className={location.pathname === '/lithium-ion' ? styles.active : ''}>Home</Link>
              <Link to="/lithium-ion/research" className={location.pathname === '/lithium-ion/research' ? styles.active : ''}>Research</Link>
              <Link to="/lithium-ion/team" className={location.pathname === '/lithium-ion/team' ? styles.active : ''}>Team</Link>
              <Link to="/lithium-ion/pipeline" className={location.pathname === '/lithium-ion/pipeline' ? styles.active : ''}>Data Pipeline</Link>
              <Link to="/lithium-ion/publications" className={location.pathname === '/lithium-ion/publications' ? styles.active : ''}>Publications</Link>
            </>
          ) : (
            <>
              <Link to="/team" className={location.pathname === '/team' && !location.hash ? styles.active : ''}>Home</Link>
              <a href="/team#about">About</a>
              <a href="/team#team">Team</a>
              <a href="/team#architect">Architecture</a>
            </>
          )}
          {!isResearchHub && <Link to="/contact" className={styles.btnNav}>Contact Us</Link>}
        </nav>

        {/* Mobile Toggle */}
        <button 
          className={`${styles.burger} ${isOpen ? styles.burgerOpen : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>

        {/* Mobile Nav Overlay */}
        <div className={`${styles.mobileOverlay} ${isOpen ? styles.overlayVisible : ''}`}>
          <nav className={styles.mobileNav}>
            {isResearchHub ? (
              <>
                <Link to="/lithium-ion" onClick={() => setIsOpen(false)}>Home</Link>
                <Link to="/lithium-ion/research" onClick={() => setIsOpen(false)}>Research</Link>
                <Link to="/lithium-ion/team" onClick={() => setIsOpen(false)}>Team</Link>
                <Link to="/lithium-ion/pipeline" onClick={() => setIsOpen(false)}>Data Pipeline</Link>
                <Link to="/lithium-ion/publications" onClick={() => setIsOpen(false)}>Publications</Link>
              </>
            ) : (
              <>
                <Link to="/team" onClick={() => setIsOpen(false)}>Home</Link>
                <a href="/team#about" onClick={() => setIsOpen(false)}>About</a>
                <a href="/team#team" onClick={() => setIsOpen(false)}>Team</a>
                <a href="/team#architect" onClick={() => setIsOpen(false)}>Architecture</a>
                <Link to="/contact" className={styles.btnNavMobile} onClick={() => setIsOpen(false)}>Contact Us</Link>
              </>
            )}
          </nav>
        </div>





      </div>
    </header>
  );
};

export default Navbar;
