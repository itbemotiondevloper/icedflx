"use client";

import { useState } from "react";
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
    const name = (form.elements.namedItem("c-name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("c-email") as HTMLInputElement).value;
    const whatsappOrInsta = (form.elements.namedItem("c-wapp") as HTMLInputElement).value;
    const message = (form.elements.namedItem("c-msg") as HTMLTextAreaElement).value;
    try {
      await submitContact({ name, email, whatsappOrInsta, message });
    } catch (err) {
      console.error("Contact save error:", err);
    }
    router.push("/thank-you");
  };

  return (
    <>
      <section id="contact-hero">
        <div className="ch-content">
          <div className="ey rv">DIRECT LINE // ATELIER</div>
          <h1 className="rv">
            START THE <i>CONVERSATION.</i>
          </h1>
          <p className="rv">
            Have a custom concept, wholesale inquiry, or sizing question? Reach out directly and
            our team will guide you from sketch to sparkle.
          </p>
          <div className="ch-meta rv">
            <a href="#contact-stage" className="btn btn-acc">
              <span>SEND MESSAGE</span>
            </a>
          </div>
        </div>
        <div className="ch-visual rv">
          <img src={IMAGES.h1} alt="ICEDFLX Custom Jewellery" />
        </div>
      </section>

      <section id="contact-stage">
        <div className="c-grid">
          <div className="c-info rv">
            <div className="ey">ATELIER DESK</div>
            <h2>
              DROP US A <i>LINE.</i>
            </h2>
            <p className="sub" style={{ marginTop: "1.2rem" }}>
              Whether it’s a one-of-one pendant, custom grillz, or a full retail drop, we respond
              within 24 hours.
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
                <span>DISPATCH</span>
                <p>Insured Worldwide Express · 7–14 Days Custom Turnaround</p>
              </div>
            </div>
          </div>

          <form className="c-form rv" onSubmit={handleSubmit}>
            <div className="fg">
              <label htmlFor="c-name">YOUR NAME *</label>
              <input id="c-name" type="text" placeholder="e.g. Marcus Vance" required />
            </div>
            <div className="fg">
              <label htmlFor="c-email">EMAIL ADDRESS *</label>
              <input id="c-email" type="email" placeholder="you@domain.com" required />
            </div>
            <div className="fg">
              <label htmlFor="c-wapp">WHATSAPP NO. / INSTAGRAM ID *</label>
              <input id="c-wapp" type="text" placeholder="+1 555-0199 or @yourhandle" required />
            </div>
            <div className="fg">
              <label htmlFor="c-msg">MESSAGE *</label>
              <textarea
                id="c-msg"
                placeholder="Tell us about the piece, sizing, or inquiry..."
                required
              />
            </div>
            <button type="submit" className="btn btn-acc" style={{ width: "100%" }} disabled={submitting}>
              <span>{submitting ? "SENDING..." : "SEND MESSAGE"}</span>
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
