import Link from "next/link";

export default function PrivacyPage() {
  return (
    <section className="legal-wrap">
      <div className="ey">LEGAL // PRIVACY</div>
      <h1>
        PRIVACY <i>POLICY.</i>
      </h1>
      <p className="legal-meta">LAST UPDATED: 2026</p>

      <h2>1. INFORMATION WE COLLECT</h2>
      <p>
        When you submit an enquiry or contact form on ICEDFLX, we collect the details you
        provide—such as your name, email address, WhatsApp number or Instagram handle, design
        preferences, budget range, and shipping destination—solely to prepare your custom
        jewellery quote, 3D CAD renders, and order fulfilment.
      </p>

      <h2>2. HOW WE USE YOUR INFORMATION</h2>
      <p>
        Your information is used strictly to communicate with you regarding your custom piece,
        wholesale inquiry, or order status. We never sell, rent, or trade your personal details
        to third-party marketers.
      </p>

      <h2>3. DESIGN CONFIDENTIALITY</h2>
      <p>
        All custom sketches, logos, and unreleased drop concepts shared with ICEDFLX are treated
        as confidential. Bilateral NDA protection is available upon request for artist and brand
        commissions.
      </p>

      <h2>4. CONTACT US</h2>
      <p>
        For any privacy-related questions or to request deletion of your enquiry data, contact us
        at <a href="mailto:hello@icedflx.com">hello@icedflx.com</a> or visit our{" "}
        <Link href="/contact">Contact page</Link>.
      </p>
    </section>
  );
}
