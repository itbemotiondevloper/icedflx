"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  fetchGallery,
  fetchPageContent,
  GalleryItem,
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_PAGE_CONTENT,
  PageContent,
} from "@/lib/firebase";
import { IMAGES } from "@/data/assets";

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>(() =>
    DEFAULT_GALLERY_ITEMS.map((item, idx) => ({ ...item, id: `default-${idx + 1}` }))
  );
  const [pageContent, setPageContent] = useState<PageContent>(DEFAULT_PAGE_CONTENT);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    fetchGallery().then(setItems);
    fetchPageContent().then(setPageContent);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (activeIdx !== null) {
        if (e.key === "ArrowRight") setActiveIdx((activeIdx + 1) % items.length);
        if (e.key === "ArrowLeft")
          setActiveIdx((activeIdx - 1 + items.length) % items.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx, items.length]);

  return (
    <>
      <section id="gallery-hero">
        <div className="bg-wrap">
          <img src={IMAGES.h1} alt="ICEDFLX Lookbox" />
        </div>
        <div className="hero-inner" style={{ position: "relative", zIndex: 2 }}>
          <div className="ey">{pageContent.galleryEyebrow}</div>
          <h1>
            {pageContent.galleryTitle} <i>{pageContent.galleryHighlight}</i>
          </h1>
          <p>
            {pageContent.gallerySubtitle}
          </p>
        </div>
      </section>

      <section id="gallery-vault">
        <div className="gal-grid">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="gal-card"
              onClick={() => setActiveIdx(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActiveIdx(idx);
              }}
            >
              <img src={item.url} alt={item.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section id="end">
        <h2 className="rv">
          START YOUR <i>PIECE.</i>
        </h2>
        <div className="end-acts rv">
          <Link href="/enquiries" className="btn btn-acc">
            <span>ENQUIRE</span>
          </Link>
          <Link href="/products" className="btn">
            <span>EXPLORE VAULT</span>
          </Link>
        </div>
      </section>

      {activeIdx !== null && (
        <div
          className="lightbox open"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIdx(null);
          }}
        >
          <button
            className="lb-close"
            aria-label="Close lightbox"
            onClick={() => setActiveIdx(null)}
          >
            ✕
          </button>
          <img
            src={items[activeIdx]?.url}
            alt={items[activeIdx]?.alt}
          />
        </div>
      )}
    </>
  );
}
