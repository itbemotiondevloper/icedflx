'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { IMAGES } from '@/data/assets';

export default function HomePage() {
  useEffect(() => {
    const hero = document.querySelector('#hero');
    const sparkles: HTMLElement[] = [];
    if (hero) {
      for (let i = 0; i < 16; i++) {
        const sparkle = document.createElement('i');
        sparkle.className = 'sp';
        sparkle.style.cssText =
          '--s:' + (8 + Math.random() * 16) + 'px;' +
          'left:' + Math.random() * 96 + '%;' +
          'top:' + Math.random() * 80 + '%;' +
          'animation-delay:' + Math.random() * 4 + 's;' +
          'animation-duration:' + (2.5 + Math.random() * 3) + 's';
        hero.appendChild(sparkle);
        sparkles.push(sparkle);
      }
    }

    const dropsSec = document.querySelector('#d');
    const dropsRail = document.querySelector('#rail') as HTMLElement | null;
    const dropsProgressBar = document.querySelector('#pbu-d') as HTMLElement | null;
    const photoImgs = [...document.querySelectorAll<HTMLElement>('.ph img')];
    const lookbook = document.querySelector('#lb');
    const track = document.querySelector('#trk') as HTMLElement | null;
    const progressBar = document.querySelector('#pbu') as HTMLElement | null;

    const onScroll = () => {
      photoImgs.forEach(img => {
        const parentRect = (img.parentNode as HTMLElement).getBoundingClientRect();
        img.style.setProperty('--y', (parentRect.top + parentRect.height / 2 - innerHeight / 2) * -0.06 + 'px');
      });

      if (dropsSec && dropsRail) {
        const dRect = dropsSec.getBoundingClientRect();
        const dProgress = Math.max(0, Math.min(1, -dRect.top / (dRect.height - innerHeight)));
        const maxDropsScroll = Math.max(0, dropsRail.scrollWidth - innerWidth);
        dropsRail.style.transform = `translateX(${-dProgress * maxDropsScroll}px)`;
        if (dropsProgressBar) dropsProgressBar.style.width = `${dProgress * 100}%`;
      }

      if (lookbook && track) {
        const lbRect = lookbook.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -lbRect.top / (lbRect.height - innerHeight)));
        const maxLbScroll = Math.max(0, track.scrollWidth - innerWidth);
        track.style.transform = `translateX(${-progress * maxLbScroll}px)`;
        if (progressBar) progressBar.style.width = `${progress * 100}%`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    return () => {
      sparkles.forEach(s => s.remove());
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      {/* Hero Section */}
      <header id="hero">
        <div className="sl">
          <img src={IMAGES.h4} alt="Rose gold iced watch, bracelet and ring against a night skyline" />
        </div>
        <div className="sl">
          <img src={IMAGES.h1} alt="Lightning-bolt chain, ring and bracelet in golden-hour light" />
        </div>
        <div className="sl">
          <img src={IMAGES.h2} alt="Baguette-set watch, chains and rings with onyx" />
        </div>
        <div className="sl">
          <img src={IMAGES.h3} alt="Fist of iced Cuban and emerald-cut rings on a night street" />
        </div>
        <div className="hl">
          <img src={IMAGES.logo} alt="ICEDFLX — Jewellery / Street / Culture" />
        </div>
      </header>

      {/* Manifesto Marquee */}
      <section id="man">
        <div className="mq">
          <span>Iced out</span>
          <span className="o">Street born</span>
          <span>Iced out</span>
          <span className="o">Street born</span>
        </div>
        <div className="mq">
          <span className="o">Culture worn</span>
          <span>Hand set</span>
          <span className="o">Culture worn</span>
          <span>Hand set</span>
        </div>
        <p className="rv">
          At Icedflex, jewellery isn’t just an accessory. It’s an extension of your personality. Built around the culture of hip-hop, streetwear and unapologetic self-expression.
        </p>
      </section>

      {/* Collections Section */}
      <section id="c">
        <h2 className="rv">
          Wear the <span className="o">flex.</span>
        </h2>
        <div className="cols rv">
          <Link className="col" href="/products?cat=Pendants">
            <img src={IMAGES.cross} alt="Iced diamond cross pendant" />
            <b>Pendants</b>
          </Link>
          <Link className="col" href="/products?cat=Chains">
            <img src={IMAGES.neck} alt="Lightning chain" />
            <b>Chains</b>
          </Link>
          <Link className="col" href="/products?cat=Watch">
            <img src={IMAGES.watch} alt="Baguette watch" />
            <b>Watches</b>
          </Link>
          <Link className="col" href="/products?cat=Ring">
            <img src={IMAGES.knuck} alt="Iced rings" />
            <b>Rings</b>
          </Link>
          <Link className="col" href="/products?cat=Grills">
            <img src={IMAGES.grill} alt="Custom iced grillz" />
            <b>Grillz</b>
          </Link>
        </div>
      </section>

      {/* Drops Section */}
      <section id="d">
        <div className="pin">
          <h2>
            Fresh <span className="o">ice.</span>
          </h2>
          <div className="rail" id="rail">
            <Link className="card" href="/product?id=iced-cross">
              <img src={IMAGES.cross} alt="Iced cross pendant" />
              <div>
                <h4>Iced Cross</h4>
                <p>A symbol with serious attitude.</p>
              </div>
              <i className="sh" />
            </Link>
            <Link className="card" href="/product?id=skeleton-watch">
              <img src={IMAGES.wat4} alt="Skeleton Watch" />
              <div>
                <h4>Skeleton Watch</h4>
                <p>Time looks better with an edge.</p>
              </div>
              <i className="sh" />
            </Link>
            <Link className="card" href="/product?id=full-set-grillz">
              <img src={IMAGES.grill} alt="Full set iced grillz" />
              <div>
                <h4>Full Set Grillz</h4>
                <p>Your smile. Your signature.</p>
              </div>
              <i className="sh" />
            </Link>
            <Link className="card" href="/product?id=bolt-ring">
              <img src={IMAGES.ring4} alt="Bolt Ring" />
              <div>
                <h4>Bolt Rings</h4>
                <p>Small detail. Big impact.</p>
              </div>
              <i className="sh" />
            </Link>
            <Link className="card" href="/product?id=onyx-link">
              <img src={IMAGES.cuff} alt="Onyx Link" />
              <div>
                <h4>Onyx Link</h4>
                <p>Dark details. Iced-out attitude.</p>
              </div>
              <i className="sh" />
            </Link>
            <Link className="card" href="/product?id=green-signet-lightning-chain">
              <img src={IMAGES.neck} alt="Green Signet Lightning Chain" />
              <div>
                <h4>Green Signet Lightning Chain</h4>
                <p>A different kind of energy.</p>
              </div>
              <i className="sh" />
            </Link>
          </div>
          <div className="pb" style={{ marginTop: '3.5vh' }}>
            <u id="pbu-d" />
          </div>
        </div>
      </section>

      {/* Editorial Section */}
      <section className="sec ed">
        <div className="st">
          <h2 className="rv">
            Ice that <span className="o">talks.</span>
          </h2>
          <p className="rv">We make it to be seen from across the room.</p>
        </div>
        <div>
          <div className="ph">
            <img src={IMAGES.h2} alt="" />
          </div>
          <div className="ph">
            <img src={IMAGES.h1} alt="" />
          </div>
          <div className="ph">
            <img src={IMAGES.h4} alt="" />
          </div>
        </div>
      </section>

      {/* Craft / Process Section */}
      <section id="k">
        <h2 className="rv">
          Sketch to <span className="o">sparkle.</span>
        </h2>
        <div className="pr rv">
          <div className="row">
            <i>01</i>
            <h3>Concept</h3>
            <p>Send a sketch, logo or reference.</p>
            <img src={IMAGES.ring4} alt="" />
          </div>
          <div className="row">
            <i>02</i>
            <h3>3D CAD</h3>
            <p>Render-checked before metal is cast.</p>
            <img src={IMAGES.wat4} alt="" />
          </div>
          <div className="row">
            <i>03</i>
            <h3>Cast &amp; set</h3>
            <p>Master setters lock every stone by hand.</p>
            <img src={IMAGES.knuck} alt="" />
          </div>
          <div className="row">
            <i>04</i>
            <h3>Ship global</h3>
            <p>Inspected and delivered worldwide.</p>
            <img src={IMAGES.neck} alt="" />
          </div>
        </div>

        <div className="stats rv">
          <div>
            <b data-n="12">0</b>
            <span>Years of CAD craft</span>
          </div>
          <div>
            <b data-n="24" data-s="h">
              0
            </b>
            <span>Sample turnaround</span>
          </div>
          <div>
            <b data-n="100" data-s="%">
              0
            </b>
            <span>Factory direct</span>
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section id="m">
        <h2 className="rv">
          Cut for <span className="o">impact.</span>
        </h2>
        <div className="mat rv">
          <div className="mt mt-dia">
            <img className="mt-bg" src={IMAGES.mat_dia} alt="Lab diamonds" />
            <div className="mt-head">
              <span className="mt-num">01</span>
              <span className="mt-tag">VVS1 D-COLOR</span>
            </div>
            <div className="mt-body">
              <h3>Lab diamonds</h3>
              <p>Optically, chemically and physically identical to mined diamonds. Pure crystalline carbon with maximum fire.</p>
              <div className="mt-specs">
                <span>VVS1 Clarity</span>
                <span>Type IIa</span>
                <span>Conflict Free</span>
              </div>
            </div>
          </div>

          <div className="mt mt-moi">
            <img className="mt-bg" src={IMAGES.mat_moi} alt="VVS moissanite" />
            <div className="mt-head">
              <span className="mt-num">02</span>
              <span className="mt-tag">2.65 RI FIRE</span>
            </div>
            <div className="mt-body">
              <h3>VVS moissanite</h3>
              <p>Hard-wearing, razor-bright ice. Higher refractive index than diamond, delivering electric rainbow dispersion in any light.</p>
              <div className="mt-specs">
                <span>9.25 Hardness</span>
                <span>Passes Tester</span>
                <span>Razor Bright</span>
              </div>
            </div>
          </div>

          <div className="mt mt-sil">
            <img className="mt-bg" src={IMAGES.mat_sil} alt="925 silver" />
            <div className="mt-head">
              <span className="mt-num">03</span>
              <span className="mt-tag">SOLID 925</span>
            </div>
            <div className="mt-body">
              <h3>925 silver</h3>
              <p>Solid sterling foundation coated in triple-layer mirror rhodium for high-specular reflectivity and tarnish defense.</p>
              <div className="mt-specs">
                <span>Solid Core</span>
                <span>Triple Rhodium</span>
                <span>Mirror Shine</span>
              </div>
            </div>
          </div>

          <div className="mt mt-gld">
            <img className="mt-bg" src={IMAGES.mat_gld} alt="10K / 14K gold" />
            <div className="mt-head">
              <span className="mt-num">04</span>
              <span className="mt-tag">SOLID BULLION</span>
            </div>
            <div className="mt-body">
              <h3>10K / 14K gold</h3>
              <p>Cast heavy in genuine yellow, white or rose gold. Substantial gram weight and hand-locked stone settings made for daily flex.</p>
              <div className="mt-specs">
                <span>Yellow/White/Rose</span>
                <span>Heavy Cast</span>
                <span>Hand Set</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lookbook Section */}
      <section id="lb">
        <div className="pin">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '0 5vw', flexWrap: 'wrap', gap: 12 }}>
            <h2 style={{ padding: 0 }}>
              Seen on <span className="o">the street.</span>
            </h2>
            <Link className="btn" href="/gallery" style={{ padding: '11px 22px', fontSize: 11 }}>
              Open Lookbox
            </Link>
          </div>
          <div className="trk" id="trk">
            <div className="lp">
              <img src={IMAGES.h1} alt="" />
              <b>Bolt stack</b>
            </div>
            <div className="lp">
              <img src={IMAGES.h3} alt="" />
              <b>Cuban fist</b>
            </div>
            <div className="lp">
              <img src={IMAGES.h2} alt="" />
              <b>Baguette set</b>
            </div>
            <div className="lp">
              <img src={IMAGES.h4} alt="" />
              <b>Skyline rose</b>
            </div>
            <div className="lp">
              <img src={IMAGES.neck} alt="" />
              <b>Green Signet Lightning Chain</b>
            </div>
            <div className="lp">
              <img src={IMAGES.rings} alt="" />
              <b>Cuban Ring Stack</b>
            </div>
          </div>
          <div className="pb">
            <u id="pbu" />
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="sec" id="r">
        <h2 className="rv">
          Straight <span className="o">from the plug.</span>
        </h2>
        <div className="rvw rv">
          <div className="qd">
            <s>★★★★★</s>
            <p>Clean CAD, and the piece hit harder in person than in the render.</p>
            <span>Placeholder · Artist, NYC</span>
          </div>
          <div className="qd">
            <s>★★★★★</s>
            <p>Every stone sat perfectly and it arrived early.</p>
            <span>Placeholder · Label owner, LA</span>
          </div>
          <div className="qd">
            <s>★★★★★</s>
            <p>Our merch drop sold out in a weekend.</p>
            <span>Placeholder · Brand, London</span>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="sec" id="q" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="faq">
          <div className="faq-left rv">
            <h2>
              Ask <span className="o">away.</span>
            </h2>
          </div>

          <div className="faq-list rv">
            <details className="faq-row" open>
              <summary>
                <span className="faq-num">01</span>
                <span className="faq-q">Can you make a piece from my sketch?</span>
                <i className="faq-cross" />
              </summary>
              <div className="faq-ans">
                <p>Yes. Send a sketch, logo or photo with your size and stone style, and we return CAD for approval.</p>
              </div>
            </details>

            <details className="faq-row">
              <summary>
                <span className="faq-num">02</span>
                <span className="faq-q">How long does a custom piece take?</span>
                <i className="faq-cross" />
              </summary>
              <div className="faq-ans">
                <p>It depends on complexity and revisions. We confirm a timeline after reviewing your brief.</p>
              </div>
            </details>

            <details className="faq-row">
              <summary>
                <span className="faq-num">03</span>
                <span className="faq-q">Do you ship worldwide?</span>
                <i className="faq-cross" />
              </summary>
              <div className="faq-ans">
                <p>Yes. Every piece is crafted to order and shipped to clients around the world.</p>
              </div>
            </details>

            <details className="faq-row">
              <summary>
                <span className="faq-num">04</span>
                <span className="faq-q">Is my design kept private?</span>
                <i className="faq-cross" />
              </summary>
              <div className="faq-ans">
                <p>Unreleased designs can be covered by an NDA before we start.</p>
              </div>
            </details>

            <details className="faq-row">
              <summary>
                <span className="faq-num">05</span>
                <span className="faq-q">Do you do bulk or private label?</span>
                <i className="faq-cross" />
              </summary>
              <div className="faq-ans">
                <p>Yes. Share your volume and timeline and we’ll quote it.</p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Final Call to Action Section */}
      <section id="end">
        <img src={IMAGES.h3} alt="" />
        <svg id="chain" viewBox="0 0 520 150" aria-hidden="true" />
        <h2>
          Your idea.
          <br />
          <span className="o">Iced.</span>
        </h2>
        <p>Private enquiries, no checkout. Tell us the piece, the stones and the deadline.</p>
        <div className="tags">
          <span>NDA available</span>
          <span>Worldwide shipping</span>
          <span>Factory direct</span>
          <span>Bulk &amp; private label</span>
        </div>
        <Link className="btn" href="/enquiries">
          Start a piece
        </Link>
      </section>
    </>
  );
}
