'use client';

import Link from 'next/link';
import { useEffect } from 'react';

function Icon({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <use href={`#${id}`} width="24" height="24" />
    </svg>
  );
}

export default function Nav() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  function openMenu() {
    document.getElementById('mobile-menu')?.classList.add('open');
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    document.getElementById('mobile-menu')?.classList.remove('open');
    document.body.classList.remove('menu-open');
  }

  return (
    <>
      <nav>
        <Link href="/" className="nav-logo" aria-label="Star Heating and Cooling, go to homepage">
          <span className="logo-mark"><Icon id="i-star" className="icon" /></span>
          <span>Star H&amp;C</span>
        </Link>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <div className="has-dropdown">
            <Link href="/services">
              Services <Icon id="i-chevron" className="icon-sm" />
            </Link>
            <div className="dropdown">
              <Link href="/services"><Icon id="i-flame" className="icon" /> Furnace</Link>
              <Link href="/services"><Icon id="i-droplet" className="icon" /> Boiler</Link>
              <Link href="/services"><Icon id="i-snow" className="icon" /> Air Conditioner</Link>
              <Link href="/services"><Icon id="i-cycle" className="icon" /> Heat Pump</Link>
              <Link href="/services"><Icon id="i-therm" className="icon" /> Heater</Link>
            </div>
          </div>
          <Link href="/work">Our Work</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <a href="tel:6043546122" className="nav-cta">
          <Icon id="i-phone" className="icon-sm" /> Free Quote
        </a>
        <button className="nav-toggle" onClick={openMenu} aria-label="Open navigation menu">
          <Icon id="i-menu" className="icon-lg" />
        </button>
      </nav>

      <div className="mobile-menu" id="mobile-menu">
        <div className="mobile-menu-top">
          <Link href="/" className="nav-logo" onClick={closeMenu} aria-label="Star Heating and Cooling, go to homepage">
            <span className="logo-mark"><Icon id="i-star" className="icon" /></span>
            <span>Star H&amp;C</span>
          </Link>
          <button className="mobile-menu-close" onClick={closeMenu} aria-label="Close navigation menu">
            <Icon id="i-x" className="icon-lg" />
          </button>
        </div>
        <div className="mobile-links">
          <Link href="/" onClick={closeMenu}>Home</Link>
          <Link href="/about" onClick={closeMenu}>About</Link>
          <Link href="/services" onClick={closeMenu}>Services</Link>
          <div className="mobile-sub">
            <Link href="/services" onClick={closeMenu}><Icon id="i-flame" className="icon" /> Furnace</Link>
            <Link href="/services" onClick={closeMenu}><Icon id="i-droplet" className="icon" /> Boiler</Link>
            <Link href="/services" onClick={closeMenu}><Icon id="i-snow" className="icon" /> Air Conditioner</Link>
            <Link href="/services" onClick={closeMenu}><Icon id="i-cycle" className="icon" /> Heat Pump</Link>
            <Link href="/services" onClick={closeMenu}><Icon id="i-therm" className="icon" /> Heater</Link>
          </div>
          <Link href="/work" onClick={closeMenu}>Our Work</Link>
          <Link href="/contact" onClick={closeMenu}>Contact</Link>
        </div>
        <a href="tel:6043546122" className="btn-primary mobile-menu-cta">
          <Icon id="i-phone" className="icon" /> Call 604-354-6122
        </a>
      </div>
    </>
  );
}
