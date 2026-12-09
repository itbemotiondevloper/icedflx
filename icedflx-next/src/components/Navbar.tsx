'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IMAGES } from '@/data/assets';

export default function Navbar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const isActive = (href: string) => {
    if (href === '/products' && pathname.startsWith('/product')) return true;
    return pathname === href;
  };

  return (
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
      <Link className="btn" href="/enquiries">
        Enquire
      </Link>
    </nav>
  );
}
