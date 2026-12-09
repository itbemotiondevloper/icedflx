'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IMAGES } from '@/data/assets';

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;
  return (
    <footer>
      <img src={IMAGES.logo_nav} alt="ICEDFLX" />
      <span>Your style. Your rules. Your flex.</span>
      <div>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </div>
    </footer>
  );
}
