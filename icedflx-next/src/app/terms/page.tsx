"use client";

import { useEffect, useState } from "react";
import { fetchPageContent, DEFAULT_PAGE_CONTENT, PageContent } from "@/lib/firebase";

export default function TermsPage() {
  const [content, setContent] = useState<PageContent>(DEFAULT_PAGE_CONTENT);

  useEffect(() => {
    fetchPageContent().then(setContent);
  }, []);

  const blocks = (content.termsBody || "").split(/\n\n+/);

  return (
    <section className="legal-wrap">
      <div className="ey">LEGAL // TERMS</div>
      <h1>
        TERMS OF <i>SERVICE.</i>
      </h1>
      <p className="legal-meta">{content.termsLastUpdated}</p>

      {blocks.map((block, idx) => {
        const lines = block.split("\n");
        if (lines.length > 1 && /^\d+\./.test(lines[0])) {
          return (
            <div key={idx}>
              <h2>{lines[0]}</h2>
              <p>{lines.slice(1).join("\n")}</p>
            </div>
          );
        }
        return <p key={idx}>{block}</p>;
      })}
    </section>
  );
}
