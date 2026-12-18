"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IMAGES } from "@/data/assets";
import { submitEnquiry } from "@/lib/firebase";

const MATRIX_DATA = {
  dia: {
    img: IMAGES.mat_dia,
    title: "Lab Diamonds",
    desc: "Optically, chemically and physically identical to mined diamonds. Hand-sorted for VVS1 clarity and D–F color before micro-pavé setting.",
    hard: "10 Mohs",
    ri: "2.42 RI",
    use: "1-of-1 Grail Pieces",
  },
  moi: {
    img: IMAGES.mat_moi,
    title: "VVS Moissanite",
    desc: "Hard-wearing, razor-bright ice. Higher refractive index than diamond, delivering electric rainbow dispersion in any light and passing thermal testers.",
    hard: "9.25 Mohs",
    ri: "2.65 RI",
    use: "Daily Flex & Bussdowns",
  },
  sil: {
    img: IMAGES.mat_sil,
    title: "925 Sterling Silver",
    desc: "Solid sterling foundation coated in triple-layer mirror rhodium for high-specular reflectivity and tarnish defense.",
    hard: "Solid 925",
    ri: "3x Rhodium",
    use: "Heavyweight Chains & Drops",
  },
  gld: {
    img: IMAGES.mat_gld,
    title: "10K / 14K Solid Gold",
    desc: "Cast heavy in genuine yellow, white or rose gold. Substantial gram weight and hand-locked stone settings made for lifetime wear.",
    hard: "10K / 14K",
    ri: "Solid Cast",
    use: "Heirloom & Artist Pieces",
  },
};

type MatKey = keyof typeof MATRIX_DATA;

export default function EnquiriesPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [activeMat, setActiveMat] = useState<MatKey>("dia");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const form = e.currentTarget;
    const fullName = (form.elements.namedItem("name") as HTMLInputElement).value;
    const contactDetails = (form.elements.namedItem("contact") as HTMLInputElement).value;
    const whatsappOrInsta = (form.elements.namedItem("social") as HTMLInputElement).value;
    const orderType = (form.elements.namedItem("order_type") as RadioNodeList).value || "Retail";
    const designDescription = (form.elements.namedItem("notes") as HTMLTextAreaElement).value;
    const materialCombination = (form.elements.namedItem("stone") as HTMLSelectElement).value;
    const budget = (form.elements.namedItem("budget") as HTMLSelectElement).value;
    const requiredDate = (form.elements.namedItem("required_date") as HTMLInputElement).value;
    const shippingAddress = (form.elements.namedItem("shipping_address") as HTMLInputElement).value;
    const shippingAndDate = `${requiredDate} · ${shippingAddress}`;

    try {
      await submitEnquiry({
        fullName,
        contactDetails,
        whatsappOrInsta,
        orderType,
        designDescription,
        materialCombination,
        budget,
        shippingAndDate,
      });
    } catch (err) {
      console.error("Enquiry save error:", err);
    }
    router.push("/thank-you");
  };

  const mat = MATRIX_DATA[activeMat];

  return (
    <>
      {/* 1. Hero Section (100vh) */}
      <header id="contact-hero">
        <div className="hero-left rv">
          <h1>
            Direct
            <br />
            to the
            <br />
            <span className="o">bench.</span>
          </h1>
          <p>
            No middlemen, no retail markups. Connect directly with our CAD engineers and master
            setters for 1-of-1 custom pieces, capsule drops, and private-label runs.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#contact-stage">
              Start a Brief
            </a>
            <Link className="btn btn-ghost" href="/products">
              Explore Vault
            </Link>
          </div>
        </div>

        <div className="hero-right rv">
          <div className="hero-frame">
            <img src={IMAGES.cross} alt="Rose gold diamond cross pendant" />
          </div>
        </div>
      </header>

      {/* 2. Contact Stage & Form (100vh) */}
      <section id="contact-stage">
        <div className="contact-left rv">
          <div>
            <h2>
              Let&apos;s build <span className="o">your ice.</span>
            </h2>
            <p className="contact-sub">
              No public cart, no middlemen. Share your concept, dimensions, or logo—our CAD
              engineers deliver photoreal 3D renders within 24 hours before a single gram is cast.
            </p>
          </div>

          <div className="channels-grid">
            <div className="channel-box">
              <small>Atelier Email</small>
              <strong>atelier@icedflx.com</strong>
            </div>
            <div className="channel-box">
              <small>CAD Lead Time</small>
              <strong>24–48 Hours</strong>
            </div>
            <div className="channel-box">
              <small>Craftsmanship</small>
              <strong>Hand-Set Micro-Pavé</strong>
            </div>
            <div className="channel-box">
              <small>Security</small>
              <strong>NDA &amp; Insured Courier</strong>
            </div>
          </div>

          <div className="tags" style={{ justifyContent: "flex-start", marginBottom: 0 }}>
            <span>NDA available</span>
            <span>Worldwide shipping</span>
            <span>Factory direct</span>
          </div>
        </div>

        <div className="contact-card rv">
          <div id="page-form-view">
            <form id="page-enquiry-form" className="modal-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="c-name">1. Full Name *</label>
                  <input
                    type="text"
                    id="c-name"
                    name="name"
                    placeholder="Your full name"
                    required
                    autoComplete="name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="c-contact">2. Contact details *</label>
                  <input
                    type="text"
                    id="c-contact"
                    name="contact"
                    placeholder="Email or phone number"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="c-social">3. WhatsApp No. / Instagram ID *</label>
                <input
                  type="text"
                  id="c-social"
                  name="social"
                  placeholder="+1... or @yourhandle"
                  required
                />
              </div>

              <div className="form-group">
                <label>4. You want your jewellery in</label>
                <div className="form-chips">
                  <label className="chip">
                    <input type="radio" name="order_type" value="Retail" defaultChecked />
                    <span>Retail</span>
                  </label>
                  <label className="chip">
                    <input type="radio" name="order_type" value="Wholesale" />
                    <span>Wholesale</span>
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="c-notes">5. Describe the design you have in mind. *</label>
                <textarea
                  id="c-notes"
                  name="notes"
                  rows={2}
                  placeholder="Describe your piece, style, dimensions, custom logos, or inspiration..."
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="c-stone">6. Material &amp; diamond combination *</label>
                  <select id="c-stone" name="stone" required defaultValue="Silver + Moissanite Diamonds">
                    <option value="Silver + Moissanite Diamonds">Silver + Moissanite Diamonds</option>
                    <option value="Silver + Lab-Grown Diamonds">Silver + Lab-Grown Diamonds</option>
                    <option value="Silver + Natural Diamonds">Silver + Natural Diamonds</option>
                    <option value="Need Guidance / Suggestions">Need Guidance / Suggestions</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="c-budget">7. Estimated budget *</label>
                  <select id="c-budget" name="budget" required defaultValue="$500–$1,000">
                    <option value="Under $250">Under $250</option>
                    <option value="$250–$500">$250–$500</option>
                    <option value="$500–$1,000">$500–$1,000</option>
                    <option value="$1,000–$2,500">$1,000–$2,500</option>
                    <option value="$2,500–$5,000">$2,500–$5,000</option>
                    <option value="$5,000+">$5,000+</option>
                    <option value="Open to Suggestions">Open to Suggestions</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>8. When do you need your jewellery, and where should we ship it? *</label>
                <div className="form-row">
                  <input
                    type="date"
                    id="c-date"
                    name="required_date"
                    required
                    aria-label="Required Date"
                  />
                  <input
                    type="text"
                    id="c-address"
                    name="shipping_address"
                    placeholder="Shipping address (City, Country)"
                    required
                    aria-label="Shipping Address"
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-submit" disabled={submitting}>
                <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 3. Bespoke Solutions / Commission Tiers (100vh) */}
      <section className="screen-sec" id="solutions">
        <div>
          <h2 className="rv">
            Built for <span className="o">every flex.</span>
          </h2>
        </div>
        <div className="sol-grid rv">
          <div className="sol-card">
            <div>
              <div className="sol-top">
                <span>TIER 01</span>
                <span>1-OF-1</span>
              </div>
              <div className="sol-num">01</div>
              <h3>Artist Pieces</h3>
              <p>
                One-of-one signature pendants, chains, and custom grillz engineered from your sketch
                or logo.
              </p>
              <ul className="sol-list">
                <li>24h 3D CAD render approval</li>
                <li>Hand-set VVS diamonds or moissanite</li>
                <li>Mutual NDA protection included</li>
              </ul>
            </div>
            <a href="#contact-stage" className="btn">
              Request 1-of-1 CAD
            </a>
          </div>

          <div className="sol-card">
            <div>
              <div className="sol-top">
                <span>TIER 02</span>
                <span>CAPSULE</span>
              </div>
              <div className="sol-num">02</div>
              <h3>Label &amp; Merch Drops</h3>
              <p>
                Limited-edition tour merch pendants, album medallions, and iced accessories for
                record labels and creators.
              </p>
              <ul className="sol-list">
                <li>Low MOQ starting at 10 units</li>
                <li>Custom stamped hallmarks &amp; packaging</li>
                <li>Fast 2–3 week production cycle</li>
              </ul>
            </div>
            <a href="#contact-stage" className="btn">
              Quote Capsule Drop
            </a>
          </div>

          <div className="sol-card">
            <div>
              <div className="sol-top">
                <span>TIER 03</span>
                <span>WHOLESALE</span>
              </div>
              <div className="sol-num">03</div>
              <h3>Private Label</h3>
              <p>
                Full-scale factory-direct manufacturing for jewellery brands and high-volume
                retailers.
              </p>
              <ul className="sol-list">
                <li>Tiered factory-direct pricing</li>
                <li>925 silver, 10K &amp; 14K solid gold</li>
                <li>Insured global DHL / FedEx air freight</li>
              </ul>
            </div>
            <a href="#contact-stage" className="btn">
              Start Wholesale Brief
            </a>
          </div>
        </div>
      </section>

      {/* 4. Interactive Armor Spec Matrix (100vh) */}
      <section className="screen-sec" id="specs-matrix">
        <div>
          <h2 className="rv">
            Choose your <span className="o">armor.</span>
          </h2>
        </div>
        <div className="matrix-grid rv">
          <div className="matrix-tabs" id="matrix-tabs">
            <button
              type="button"
              className={`m-tab${activeMat === "dia" ? " active" : ""}`}
              onClick={() => setActiveMat("dia")}
            >
              <div>
                <b>Lab Diamonds</b>
                <small>Type IIa · Pure crystalline carbon</small>
              </div>
              <span className="m-tab-tag">VVS1 D-F</span>
            </button>
            <button
              type="button"
              className={`m-tab${activeMat === "moi" ? " active" : ""}`}
              onClick={() => setActiveMat("moi")}
            >
              <div>
                <b>VVS Moissanite</b>
                <small>2.65 RI · Electric rainbow dispersion</small>
              </div>
              <span className="m-tab-tag">PASSES TESTER</span>
            </button>
            <button
              type="button"
              className={`m-tab${activeMat === "sil" ? " active" : ""}`}
              onClick={() => setActiveMat("sil")}
            >
              <div>
                <b>925 Sterling Silver</b>
                <small>Solid core · Triple mirror rhodium</small>
              </div>
              <span className="m-tab-tag">MIRROR SHINE</span>
            </button>
            <button
              type="button"
              className={`m-tab${activeMat === "gld" ? " active" : ""}`}
              onClick={() => setActiveMat("gld")}
            >
              <div>
                <b>10K / 14K Solid Gold</b>
                <small>Yellow, white &amp; rose · Heavyweight cast</small>
              </div>
              <span className="m-tab-tag">SOLID BULLION</span>
            </button>
          </div>

          <div className="matrix-stage" id="matrix-stage">
            <img id="matrix-img" src={mat.img} alt={mat.title} />
            <div className="matrix-stage-info">
              <h3 id="matrix-title">{mat.title}</h3>
              <p id="matrix-desc">{mat.desc}</p>
              <div className="matrix-metrics">
                <div>
                  <span>Hardness</span>
                  <strong id="m-hard">{mat.hard}</strong>
                </div>
                <div>
                  <span>Refractive Index</span>
                  <strong id="m-ri">{mat.ri}</strong>
                </div>
                <div>
                  <span>Best For</span>
                  <strong id="m-use">{mat.use}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Reviews Section */}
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

      {/* 6. FAQ Section */}
      <section className="sec" id="q" style={{ borderTop: "1px solid var(--line)" }}>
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
                <p>
                  Yes. Send a sketch, logo or photo with your size and stone style, and we return
                  CAD for approval.
                </p>
              </div>
            </details>

            <details className="faq-row">
              <summary>
                <span className="faq-num">02</span>
                <span className="faq-q">How long does a custom piece take?</span>
                <i className="faq-cross" />
              </summary>
              <div className="faq-ans">
                <p>
                  It depends on complexity and revisions. We confirm a timeline after reviewing your
                  brief.
                </p>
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

      {/* 7. Bespoke CTA (100vh) */}
      <section id="end">
        <img src={IMAGES.h3} alt="" />
        <svg id="chain" viewBox="0 0 520 150" aria-hidden="true" suppressHydrationWarning />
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
        <a href="#contact-stage" className="btn">
          Start a piece
        </a>
      </section>
    </>
  );
}
