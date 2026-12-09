import Link from 'next/link';
import { IMAGES } from '@/data/assets';

export default function AboutPage() {
  return (
    <>
      {/* Section 1: Hero (100vh) */}
      <header id="about-hero">
        <div className="bg-wrap">
          <img src={IMAGES.h4} alt="ICEDFLX luxury streetwear jewellery" />
        </div>
        <div className="hero-inner rv">
          <h1>
            Make a statement.
            <br />
            Wear your <span className="o">attitude.</span>
          </h1>
          <p>
            At Icedflex, jewellery isn’t just an accessory. It’s an extension of your personality. Built around the culture of hip-hop, streetwear and unapologetic self-expression, we create jewellery that refuses to blend in.
          </p>
          <div className="hero-actions">
            <Link className="btn" href="/products">
              Explore the Vault
            </Link>
            <Link className="btn btn-ghost" href="/enquiries">
              Start a Piece
            </Link>
          </div>
        </div>
      </header>

      {/* Section 2: Heritage & Craft Numbers (100vh) */}
      <section className="screen-sec" id="story">
        <div className="story-grid">
          <div className="story-copy">
            <div>
              <h2 className="rv">
                Your style.
                <br />
                Your <span className="o">rules.</span>
              </h2>
              <p className="rv" style={{ marginTop: '2vh' }}>
                From custom-made iced-out pieces to bold everyday statements, every design is made to turn heads and bring your individuality to life. Whether it’s a diamond-inspired Cuban link, a statement skeleton watch, a custom iced cross or a full set of grillz, we believe your style should be as distinctive as you are.
              </p>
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
                <span>Render turnaround</span>
              </div>
              <div>
                <b data-n="100" data-s="%">
                  0
                </b>
                <span>Hand-set stones</span>
              </div>
            </div>
          </div>

          <div className="story-media">
            <div className="story-frame ph">
              <img src={IMAGES.h2} alt="Baguette-set watch, chains and rings" />
            </div>
            <div className="story-frame ph">
              <img src={IMAGES.h3} alt="Iced Cuban and emerald-cut rings" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Atelier Code (100vh) */}
      <section className="screen-sec" id="pillars">
        <div>
          <h2 className="rv">
            The atelier <span className="o">code.</span>
          </h2>
        </div>
        <div className="pillars-grid rv">
          <div className="pillar p-ice">
            <div className="p-head">
              <span>01 // BLUEPRINT</span>
              <span className="p-tag">3D CAD</span>
            </div>
            <div className="p-num">01</div>
            <div className="p-body">
              <h3>Precision CAD</h3>
              <p>Sketches, logos, and references are sculpted into photoreal 3D renders with exact stone counts before casting.</p>
            </div>
          </div>

          <div className="pillar p-rose">
            <div className="p-head">
              <span>02 // BENCHWORK</span>
              <span className="p-tag">MICRO-PAVÉ</span>
            </div>
            <div className="p-num">02</div>
            <div className="p-body">
              <h3>Hand-Locked Ice</h3>
              <p>Zero glue, zero shortcuts. Master setters seat every VVS moissanite and lab diamond under magnification.</p>
            </div>
          </div>

          <div className="pillar p-ice">
            <div className="p-head">
              <span>03 // BULLION</span>
              <span className="p-tag">SOLID CAST</span>
            </div>
            <div className="p-num">03</div>
            <div className="p-body">
              <h3>Heavyweight Metal</h3>
              <p>Cast solid in 925 sterling silver, 10K, or 14K gold with triple-layer mirror rhodium finishing built for daily flex.</p>
            </div>
          </div>

          <div className="pillar p-rose">
            <div className="p-head">
              <span>04 // DISPATCH</span>
              <span className="p-tag">NDA READY</span>
            </div>
            <div className="p-num">04</div>
            <div className="p-body">
              <h3>Private &amp; Global</h3>
              <p>Unreleased drops and artist commissions stay locked under bilateral NDA and ship worldwide via insured air courier.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3c: Interactive Craft Stage (100vh) */}
      <section className="screen-sec" id="about-craft">
        <div>
          <h2 className="rv">
            Inside the <span className="o">workshop.</span>
          </h2>
        </div>
        <div className="craft-accordion rv">
          <div className="craft-panel">
            <img src={IMAGES.mat_gld} alt="Wax & Casting" />
            <div className="cp-num">01</div>
            <div>
              <h3>Wax &amp; Solid Cast</h3>
              <p>High-resolution resin prints cast in heavy 10K, 14K gold or 925 sterling silver with zero hollow shortcuts.</p>
            </div>
          </div>
          <div className="craft-panel">
            <img src={IMAGES.mat_dia} alt="Diamond Sorting" />
            <div className="cp-num">02</div>
            <div>
              <h3>Stone Calibration</h3>
              <p>Every lab diamond and VVS moissanite is parcel-matched for D–F color and razor-sharp light return.</p>
            </div>
          </div>
          <div className="craft-panel">
            <img src={IMAGES.mat_moi} alt="Microscope Setting" />
            <div className="cp-num">03</div>
            <div>
              <h3>Microscope Setting</h3>
              <p>Master setters cut individual seats and lock every prong by hand under 40x stereo magnification.</p>
            </div>
          </div>
          <div className="craft-panel">
            <img src={IMAGES.mat_sil} alt="Mirror Rhodium" />
            <div className="cp-num">04</div>
            <div>
              <h3>Mirror Finish</h3>
              <p>Multi-stage tumble, hand buffing, and triple rhodium plating for an ice-cold mirror luster.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3d: Global Dispatch (100vh) */}
      <section className="screen-sec" id="about-global">
        <div className="global-grid">
          <div>
            <h2 className="rv">
              Street to <span className="o">every skyline.</span>
            </h2>
            <p className="rv" style={{ color: 'var(--smoke)', maxWidth: 460, marginTop: '1.5vh' }}>
              Insured priority air courier straight to studios, stages, and flagship drops worldwide. Your style. Your rules. Your flex. Welcome to Icedflex.
            </p>
            <div className="city-list rv">
              <div className="city-pill"><b>NYC</b><span>4–6 DAYS</span></div>
              <div className="city-pill"><b>LOS ANGELES</b><span>4–6 DAYS</span></div>
              <div className="city-pill"><b>LONDON</b><span>3–5 DAYS</span></div>
              <div className="city-pill"><b>DUBAI</b><span>2–4 DAYS</span></div>
              <div className="city-pill"><b>TOKYO</b><span>4–6 DAYS</span></div>
              <div className="city-pill"><b>MIAMI</b><span>STREET HUB</span></div>
            </div>
          </div>
          <div className="global-cards rv">
            <Link className="card" href="/product?id=iced-cross">
              <img src={IMAGES.cross} alt="Iced Cross" />
              <div className="card-info">
                <h4>Iced Cross</h4>
                <p>A symbol with serious attitude.</p>
              </div>
              <i className="sh" />
            </Link>
            <Link className="card" href="/product?id=skeleton-watch">
              <img src={IMAGES.wat4} alt="Skeleton Watch" />
              <div className="card-info">
                <h4>Skeleton Watch</h4>
                <p>Baguette bussdown</p>
              </div>
              <i className="sh" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Final CTA (100vh) */}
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
