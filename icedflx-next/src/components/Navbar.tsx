'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IMAGES } from '@/data/assets';

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  if (pathname?.startsWith('/admin')) return null;

  const isActive = (href: string) => {
    if (href === '/products' && pathname.startsWith('/product')) return true;
    return pathname === href;
  };

  return (
    <>
      <nav>
        <Link href="/">
          <img src={IMAGES.logo_nav} alt="ICEDFLX" />
        </Link>
        <ul>
          <li>
            <Link href="/about" className={isActive('/about') ? 'active' : ''}>
              About
            </Link>
          </li>
          <li>
            <Link href="/products" className={isActive('/products') ? 'active' : ''}>
              Products
            </Link>
          </li>
          <li>
            <Link href="/gallery" className={isActive('/gallery') ? 'active' : ''}>
              Lookbox
            </Link>
          </li>
          <li>
            <Link href="/contact" className={isActive('/contact') ? 'active' : ''}>
              Contact
            </Link>
          </li>
        </ul>
        <div className="nav-right">
          <Link className="btn" href="/enquiries">
            Enquire
          </Link>
          <button
            type="button"
            className={`nav-toggle${menuOpen ? ' open' : ''}`}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          className="mob-drawer"
          role="dialog"
          aria-label="Mobile navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
        >
          <Link href="/" className={isActive('/') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link href="/about" className={isActive('/about') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link href="/products" className={isActive('/products') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
            Products
          </Link>
          <Link href="/gallery" className={isActive('/gallery') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
            Lookbox
          </Link>
          <Link href="/contact" className={isActive('/contact') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
          <Link href="/enquiries" className="btn" onClick={() => setMenuOpen(false)}>
            Enquire
          </Link>
        </div>
      )}
    </>
  );
}
