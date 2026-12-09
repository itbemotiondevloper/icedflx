import Link from "next/link";

export default function TermsPage() {
  return (
    <section className="legal-wrap">
      <div className="ey">LEGAL // TERMS</div>
      <h1>
        TERMS OF <i>SERVICE.</i>
      </h1>
      <p className="legal-meta">LAST UPDATED: 2026</p>

      <h2>1. CUSTOM COMMISSIONS &amp; CAD APPROVAL</h2>
      <p>
        Every custom ICEDFLX piece is made to order based on your approved 3D CAD render,
        dimensions, metal selection, and stone specification. Production begins only after you
        confirm the final CAD design.
      </p>

      <h2>2. PRICING &amp; ESTIMATES</h2>
      <p>
        Quotes provided through our enquiry desk reflect current metal weights and stone grades.
        Final pricing is confirmed prior to casting and deposit.
      </p>

      <h2>3. PRODUCTION &amp; SHIPPING</h2>
      <p>
        Standard custom production takes 7–14 business days following CAD approval. All orders
        ship via insured worldwide express courier with tracking.
      </p>

      <h2>4. CONTACT</h2>
      <p>
        Questions about these terms? Reach out at{" "}
        <a href="mailto:hello@icedflx.com">hello@icedflx.com</a> or via our{" "}
        <Link href="/enquiries">Enquiries page</Link>.
      </p>
    </section>
  );
}
