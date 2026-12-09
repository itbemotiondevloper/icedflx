"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IMAGES } from "@/data/assets";
import { submitEnquiry } from "@/lib/firebase";

const FAQS = [
  {
    q: "Do your pieces pass diamond testers?",
    a: "Yes. Both our VVS Moissanite and Lab-Grown Diamond pieces test positive on standard thermal diamond testers. We also provide certification for lab-grown diamond orders.",
  },
  {
    q: "How long does a custom piece take?",
    a: "3D CAD renders are delivered within 24–48 hours of deposit. Once you approve the render, casting, hand-setting, and mirror finishing take 7–14 business days before express dispatch.",
  },
  {
    q: "What metals do you cast in?",
    a: "We cast solid in 925 Sterling Silver (with triple-layer mirror rhodium or 18K gold vermeil), 10K Gold, and 14K Gold in yellow, white, or rose finishes. Zero hollow shortcuts.",
  },
  {
    q: "Do you offer wholesale or brand drops?",
    a: "Yes. We partner with streetwear labels, artists, and retailers on bulk runs and private-label collections under strict bilateral NDA.",
  },
  {
    q: "How does worldwide shipping work?",
    a: "Every order ships via insured express air courier with full tracking and signature delivery.",
  },
];

export default function EnquiriesPage() {
  const router = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const form = e.currentTarget;
    const fullName = (form.elements.namedItem("e-name") as HTMLInputElement).value;
    const contactDetails = (form.elements.namedItem("e-contact") as HTMLInputElement).value;
    const whatsappOrInsta = (form.elements.namedItem("e-wapp") as HTMLInputElement).value;
    const orderType = (form.elements.namedItem("e-type") as HTMLSelectElement).value;
    const designDescription = (form.elements.namedItem("e-desc") as HTMLTextAreaElement).value;
    const materialCombination = (form.elements.namedItem("e-mat") as HTMLSelectElement).value;
    const budget = (form.elements.namedItem("e-budget") as HTMLSelectElement).value;
    const shippingAndDate = (form.elements.namedItem("e-ship") as HTMLInputElement).value;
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

  return (
    <>
      <section id="contact-hero">
        <div className="ch-content">
          <div className="ey rv">CUSTOM COMMISSION // ENQUIRIES</div>
          <h1 className="rv">
            BUILD YOUR <i>FLEX.</i>
          </h1>
          <p className="rv">
            From one-of-one iced pendants and custom grillz to full wholesale drops. Share your
            vision below and our CAD team will bring it to life.
          </p>
          <div className="ch-meta rv">
            <a href="#contact-stage" className="btn btn-acc">
              <span>START ENQUIRY</span>
            </a>
          </div>
        </div>
        <div className="ch-visual rv">
          <img src={IMAGES.h1} alt="ICEDFLX Custom Commission" />
        </div>
      </section>

      <section id="contact-stage">
        <div className="c-grid">
          <div className="c-info rv">
            <div className="ey">COMMISSION BRIEF</div>
            <h2>
              TELL US YOUR <i>VISION.</i>
            </h2>
            <p className="sub" style={{ marginTop: "1.2rem" }}>
              Every piece is customised to your exact dimensions, metal choice, and stone setting.
              Fill out the brief and we will get back within 24 hours with CAD options and pricing.
            </p>
            <div className="c-channels">
              <div className="c-ch">
                <span>DIRECT EMAIL</span>
                <a href="mailto:hello@icedflx.com">hello@icedflx.com</a>
              </div>
              <div className="c-ch">
                <span>WHATSAPP / CONCIERGE</span>
                <a href="https://wa.me/15550199" target="_blank" rel="noopener noreferrer">
                  +1 (555) 019-9284
                </a>
              </div>
              <div className="c-ch">
                <span>INSTAGRAM</span>
                <a href="https://instagram.com/icedflx" target="_blank" rel="noopener noreferrer">
                  @icedflx
                </a>
              </div>
              <div className="c-ch">
                <span>TURNAROUND</span>
                <p>24–48h 3D CAD · 7–14 Days Production · Insured Global Express</p>
              </div>
            </div>
          </div>

          <form className="c-form rv" onSubmit={handleSubmit}>
            <div className="fg">
              <label htmlFor="e-name">1. FULL NAME *</label>
              <input id="e-name" type="text" placeholder="Your full name" required />
            </div>

            <div className="fg">
              <label htmlFor="e-contact">2. CONTACT DETAILS (EMAIL / PHONE) *</label>
              <input id="e-contact" type="text" placeholder="Email or phone number" required />
            </div>

            <div className="fg">
              <label htmlFor="e-wapp">3. WHATSAPP NO. / INSTAGRAM ID *</label>
              <input id="e-wapp" type="text" placeholder="+1 555-0199 or @yourhandle" required />
            </div>

            <div className="fg">
              <label htmlFor="e-type">4. YOU WANT YOUR JEWELLERY IN *</label>
              <select id="e-type" required defaultValue="">
                <option value="" disabled>
                  Select Retail or Wholesale
                </option>
                <option value="Retail">Retail</option>
                <option value="Wholesale">Wholesale</option>
              </select>
            </div>

            <div className="fg">
              <label htmlFor="e-desc">5. DESCRIBE THE DESIGN YOU HAVE IN MIND *</label>
              <textarea
                id="e-desc"
                placeholder="Share your idea, dimensions, chain length, pendant style, or reference..."
                required
              />
            </div>

            <div className="fg">
              <label htmlFor="e-mat">6. WHAT MATERIAL AND DIAMOND COMBINATION WOULD YOU PREFER? *</label>
              <select id="e-mat" required defaultValue="">
                <option value="" disabled>
                  Select material &amp; stone combination
                </option>
                <option value="Silver + Moissanite Diamonds">Silver + Moissanite Diamonds</option>
                <option value="Silver + Lab-Grown Diamonds">Silver + Lab-Grown Diamonds</option>
                <option value="Silver + Natural Diamonds">Silver + Natural Diamonds</option>
                <option value="Need Guidance / Suggestions">Need Guidance / Suggestions</option>
              </select>
            </div>

            <div className="fg">
              <label htmlFor="e-budget">7. WHAT’S YOUR ESTIMATED BUDGET? *</label>
              <select id="e-budget" required defaultValue="">
                <option value="" disabled>
                  Select estimated budget
                </option>
                <option value="Under $250">Under $250</option>
                <option value="$250–$500">$250–$500</option>
                <option value="$500–$1,000">$500–$1,000</option>
                <option value="$1,000–$2,500">$1,000–$2,500</option>
                <option value="$2,500–$5,000">$2,500–$5,000</option>
                <option value="$5,000+">$5,000+</option>
                <option value="Open to Suggestions">Open to Suggestions</option>
              </select>
            </div>

            <div className="fg">
              <label htmlFor="e-ship">
                8. WHEN DO YOU NEED YOUR JEWELLERY, AND WHERE SHOULD WE SHIP IT? *
              </label>
              <input
                id="e-ship"
                type="text"
                placeholder="Required date and shipping city / address"
                required
              />
            </div>

            <button type="submit" className="btn btn-acc" style={{ width: "100%" }} disabled={submitting}>
              <span>{submitting ? "SUBMITTING..." : "SUBMIT ENQUIRY"}</span>
            </button>
          </form>
        </div>
      </section>

      <section id="solutions">
        <div className="ey rv">CUSTOM SOLUTIONS</div>
        <h2 className="rv">
          BUILT FOR <i>EVERY FLEX.</i>
        </h2>
        <div className="sol-grid">
          <div className="sol-card rv">
            <div className="sol-n">01</div>
            <h3>ONE-OF-ONE COMMISSIONS</h3>
            <p>
              Bespoke pendants, iced-out logos, and custom grillz engineered from your sketches or
              references with photoreal 3D CAD approval before casting.
            </p>
          </div>
          <div className="sol-card rv">
            <div className="sol-n">02</div>
            <h3>ARTIST &amp; LABEL DROPS</h3>
            <p>
              Small-batch or tour-ready jewellery runs with private-label packaging, bilateral NDA
              protection, and strict quality control.
            </p>
          </div>
          <div className="sol-card rv">
            <div className="sol-n">03</div>
            <h3>WHOLESALE PARTNERS</h3>
            <p>
              Consistent gram weights, calibrated VVS moissanite and lab diamonds, and reliable
              turnaround for boutiques and online retailers.
            </p>
          </div>
        </div>
      </section>

      <section id="specs-matrix">
        <div className="ey rv">MATERIAL ARCHITECTURE</div>
        <h2 className="rv">
          SPECIFICATIONS <i>AT A GLANCE.</i>
        </h2>
        <div className="mx-wrap rv">
          <table className="mx">
            <thead>
              <tr>
                <th>SPECIFICATION</th>
                <th>925 SILVER + MOISSANITE</th>
                <th>10K / 14K GOLD + MOISSANITE</th>
                <th>14K GOLD + LAB DIAMOND</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>BASE METAL</td>
                <td>Solid 925 Sterling Silver</td>
                <td>Solid 10K or 14K Gold</td>
                <td>Solid 14K Gold</td>
              </tr>
              <tr>
                <td>STONE GRADE</td>
                <td>VVS1 D-Color Moissanite</td>
                <td>VVS1 D-Color Moissanite</td>
                <td>VVS1–VS1 Lab-Grown Diamond</td>
              </tr>
              <tr>
                <td>DIAMOND TESTER</td>
                <td>Passes Thermal Tester</td>
                <td>Passes Thermal Tester</td>
                <td>Passes Thermal &amp; UV</td>
              </tr>
              <tr>
                <td>FINISH</td>
                <td>Triple-Layer Mirror Rhodium</td>
                <td>High-Specular Hand Polish</td>
                <td>High-Specular Hand Polish</td>
              </tr>
              <tr>
                <td>CUSTOM CAD LEAD</td>
                <td>24–48 Hours</td>
                <td>24–48 Hours</td>
                <td>24–48 Hours</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="r">
        <div className="ey rv">CLIENTELE // VERIFIED</div>
        <h2 className="rv">
          WORN BY THE <i>BOLD.</i>
        </h2>
        <div className="revs">
          <div className="rev rv">
            <div className="stars">★★★★★</div>
            <p>
              &ldquo;The CAD render matched the final pendant down to the millimeter. Heavyweight
              feel and the VVS stones hit insane in club lighting.&rdquo;
            </p>
            <div className="who">
              <div className="av">MV</div>
              <div>
                <b>MARCUS V.</b>
                <span>Custom Cross Pendant · Los Angeles</span>
              </div>
            </div>
          </div>
          <div className="rev rv">
            <div className="stars">★★★★★</div>
            <p>
              &ldquo;Ordered a full 8-on-8 grillz set and a skeleton watch. Fit was spot-on on the
              first impression and shipping was fast.&rdquo;
            </p>
            <div className="who">
              <div className="av">DK</div>
              <div>
                <b>DEVON K.</b>
                <span>Full Set Grillz · Atlanta</span>
              </div>
            </div>
          </div>
          <div className="rev rv">
            <div className="stars">★★★★★</div>
            <p>
              &ldquo;We ran a 30-piece capsule with ICEDFLX. Zero hollow links, consistent stone
              setting, and our customers sold it out in 48 hours.&rdquo;
            </p>
            <div className="who">
              <div className="av">TR</div>
              <div>
                <b>TYLER R.</b>
                <span>Streetwear Label · London</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="q">
        <div className="ey rv">QUESTIONS // ANSWERED</div>
        <h2 className="rv">
          FREQUENTLY <i>ASKED.</i>
        </h2>
        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className={`faq-item${isOpen ? " open" : ""}`}>
                <button
                  type="button"
                  className="faq-q"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <span className="faq-ic">{isOpen ? "−" : "+"}</span>
                </button>
                <div
                  className="faq-a"
                  style={{ maxHeight: isOpen ? "240px" : "0px" }}
                >
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="end">
        <h2 className="rv">
          EXPLORE THE <i>VAULT.</i>
        </h2>
        <div className="end-acts rv">
          <Link href="/products" className="btn btn-acc">
            <span>VIEW PRODUCTS</span>
          </Link>
          <Link href="/gallery" className="btn">
            <span>OPEN LOOKBOX</span>
          </Link>
        </div>
      </section>
    </>
  );
}
