'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function GlobalEffects() {
  const pathname = usePathname();

  // Radial spotlight cursor follower
  useEffect(() => {
    const cursor = document.querySelector('#cur') as HTMLElement | null;
    if (!cursor) return;
    const onMove = (e: PointerEvent) => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Re-bind observers, card tilt, and procedural SVG chain on every route change
  useEffect(() => {
    let cleanupFns: (() => void)[] = [];
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('on');
            if ((entry.target as HTMLElement).dataset.cnt) {
              entry.target.querySelectorAll<HTMLElement>('[data-n]').forEach(badge => {
                if ((badge as any).done) return;
                (badge as any).done = 1;
                const targetNum = +(badge.dataset.n || 0);
                const startTime = performance.now();
                const step = (currentTime: number) => {
                  const progress = Math.min((currentTime - startTime) / 1600, 1);
                  badge.textContent = String(Math.round(targetNum * (1 - Math.pow(1 - progress, 3))));
                  if (progress < 1) requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
              });
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll('.rv, .ph').forEach(el => observer.observe(el));
    document.querySelectorAll<HTMLElement>('.stats').forEach(st => {
      st.dataset.cnt = '1';
      observer.observe(st);
    });

    // 3D Card tilt physics
    const cleanups: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('.card').forEach(card => {
      const onMove = (e: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--ry', ((e.clientX - rect.left) / rect.width - 0.5) * 12 + 'deg');
        card.style.setProperty('--rx', ((e.clientY - rect.top) / rect.height - 0.5) * -12 + 'deg');
      };
      const onLeave = () => {
        card.style.setProperty('--rx', '0');
        card.style.setProperty('--ry', '0');
      };
      card.addEventListener('pointermove', onMove);
      card.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('pointermove', onMove);
        card.removeEventListener('pointerleave', onLeave);
      });
    });

    // Procedural SVG chain link generator
    const chainEl = document.querySelector('#chain');
    if (chainEl) {
      let chainMarkup = '';
      for (let i = 0; i < 17; i++) {
        const t = i / 16;
        const x = 20 + t * 480;
        const y = 14 + Math.sin(t * Math.PI) * 110;
        const angle = Math.cos(t * Math.PI) * -38;
        const rot = i % 2 ? angle + 90 : angle;
        chainMarkup += `<rect x="${x - 17}" y="${y - 10}" width="34" height="20" rx="10" fill="none" stroke="url(#ig)" stroke-width="5" transform="rotate(${rot} ${x} ${y})"/>`;
      }
      chainEl.innerHTML = chainMarkup;
    }

      cleanupFns.push(() => observer.disconnect(), ...cleanups);
    }, 250);

    return () => {
      clearTimeout(timer);
      cleanupFns.forEach(fn => fn());
    };
  }, [pathname]);

  return <div className="cur" id="cur" />;
}
