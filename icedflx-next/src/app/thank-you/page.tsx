"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ThankYouPage() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(7);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push("/");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [router]);

  return (
    <section id="ty-stage">
      <div className="ty-card">
        <div className="ty-badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div className="ey">ENQUIRY RECEIVED</div>
        <h1>
          THANK <i>YOU.</i>
        </h1>
        <p className="ty-sub">
          Your commission brief is locked in with our atelier team. We will reach out via your
          WhatsApp, Instagram, or email within 24 hours.
        </p>
        <div className="ty-timer">
          REDIRECTING TO HOME IN <b>{seconds}S</b>
        </div>
        <Link href="/" className="btn btn-acc">
          <span>RETURN HOME NOW</span>
        </Link>
      </div>
    </section>
  );
}
