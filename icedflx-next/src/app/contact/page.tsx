"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IMAGES } from "@/data/assets";
import { submitContact } from "@/lib/firebase";

export default function ContactPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("contact") as HTMLInputElement).value;
    const whatsappOrInsta = (form.elements.namedItem("social") as HTMLInputElement).value;
    const pieceType = (form.elements.namedItem("piece_type") as RadioNodeList).value || "";
    const stone = (form.elements.namedItem("stone") as HTMLSelectElement).value;
    const budget = (form.elements.namedItem("budget") as HTMLInputElement).value;
    const notes = (form.elements.namedItem("notes") as HTMLTextAreaElement).value;
    const nda = (form.elements.namedItem("nda") as HTMLInputElement).checked;

    const message = `[${pieceType} | ${stone}${budget ? ` | ${budget}` : ""}${nda ? " | NDA" : ""}] ${notes}`;

    try {
      await submitContact({ name, email, whatsappOrInsta, message });
    } catch (err) {
      console.error("Contact save error:", err);
    }
    router.push("/thank-you");
  };

  return (
    <>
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

      <main id="contact-stage">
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
                  <label htmlFor="c-name">Your Name *</label>
                  <input
                    type="text"
                    id="c-name"
                    name="name"
                    placeholder="e.g. Travis S."
                    required
                    autoComplete="name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="c-contact">Email / Phone *</label>
                  <input
                    type="text"
                    id="c-contact"
                    name="contact"
                    placeholder="contact@domain.com or +1..."
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="c-social">WhatsApp No. / Instagram ID *</label>
                <input
                  type="text"
                  id="c-social"
                  name="social"
                  placeholder="+1... or @yourhandle"
                  required
                />
              </div>

              <div className="form-group">
                <label>Piece Type</label>
                <div className="form-chips">
                  <label className="chip">
                    <input type="radio" name="piece_type" value="Pendant / Cross" defaultChecked />
                    <span>Pendant</span>
                  </label>
                  <label className="chip">
                    <input type="radio" name="piece_type" value="Cuban / Chain" />
                    <span>Cuban Chain</span>
                  </label>
                  <label className="chip">
                    <input type="radio" name="piece_type" value="Baguette Watch" />
                    <span>Watch</span>
                  </label>
                  <label className="chip">
                    <input type="radio" name="piece_type" value="Iced Ring" />
                    <span>Ring</span>
                  </label>
                  <label className="chip">
                    <input type="radio" name="piece_type" value="Full Grillz" />
                    <span>Grillz</span>
                  </label>
                  <label className="chip">
                    <input type="radio" name="piece_type" value="Custom Bespoke" />
                    <span>Other</span>
                  </label>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="c-stone">Metal &amp; Stone</label>
                  <select id="c-stone" name="stone" defaultValue="Lab Diamond / 14K Gold">
                    <option value="VVS Moissanite / 925 Silver">VVS Moissanite · 925 Silver</option>
                    <option value="VVS Moissanite / 10K Gold">VVS Moissanite · 10K Gold</option>
                    <option value="VVS Moissanite / 14K Gold">VVS Moissanite · 14K Gold</option>
                    <option value="Lab Diamond / 14K Gold">Lab Diamond (VVS/D-F) · 14K Gold</option>
                    <option value="Lab Diamond / 925 Silver">Lab Diamond · 925 Silver</option>
                    <option value="Custom Mixed / Unsure">Custom Mixed / Recommend to me</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="c-budget">Budget / Deadline</label>
                  <input
                    type="text"
                    id="c-budget"
                    name="budget"
                    placeholder="e.g. $2.5K / 3 weeks"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="c-notes">Design Notes &amp; Specs</label>
                <textarea
                  id="c-notes"
                  name="notes"
                  rows={2}
                  placeholder="Dimensions, logos, stone layout, or reference notes..."
                />
              </div>

              <label className="form-check">
                <input type="checkbox" name="nda" defaultChecked />
                <span>Keep this commission confidential under NDA</span>
              </label>

              <button type="submit" className="btn btn-submit" disabled={submitting}>
                <span>{submitting ? "Submitting..." : "Submit Brief & Request CAD"}</span>
              </button>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
