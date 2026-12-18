"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { IMAGES } from "@/data/assets";
import {
  fetchGallery,
  fetchPageContent,
  GalleryItem,
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_PAGE_CONTENT,
  PageContent,
} from "@/lib/firebase";

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>(() =>
    DEFAULT_GALLERY_ITEMS.map((item, idx) => ({ ...item, id: `default-${idx + 1}` }))
  );
  const [pageContent, setPageContent] = useState<PageContent>(DEFAULT_PAGE_CONTENT);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    fetchGallery().then(setItems);
    fetchPageContent().then(setPageContent);
  }, []);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (activeIdx !== null) {
      if (!dlg.open) dlg.showModal();
    } else {
      if (dlg.open) dlg.close();
    }
  }, [activeIdx]);

  const activeItem = activeIdx !== null ? items[activeIdx] : null;

  return (
    <>
      {/* Hero Section (100vh) */}
      <header id="gallery-hero">
        <div className="bg-wrap">
          <img src={IMAGES.h2} alt="ICEDFLX street lookbox photography" />
        </div>
        <div className="hero-inner rv">
          <h1>
            {pageContent.galleryTitle === "THE" ? (
              <>
                Seen on <span className="o">the street.</span>
              </>
            ) : (
              <>
                {pageContent.galleryTitle} <span className="o">{pageContent.galleryHighlight}</span>
              </>
            )}
          </h1>
          <p>{pageContent.gallerySubtitle}</p>
          <div className="hero-actions">
            <a className="btn" href="#gallery-vault">
              Open Lookbox
            </a>
            <Link className="btn btn-ghost" href="/enquiries">
              Start a Piece
            </Link>
          </div>
        </div>
      </header>

      {/* Lookbox Full Grid Section */}
      <section id="gallery-vault">
        <div className="gal-header">
          <div>
            <h2>
              The <span className="o">lookbox.</span>
            </h2>
          </div>
        </div>

        <div className="gal-grid" id="gal-grid">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="gal-item"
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

      {/* Lightbox Preview Dialog */}
      <dialog
        ref={dialogRef}
        id="lightbox"
        className="lightbox"
        onClose={() => setActiveIdx(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveIdx(null);
        }}
      >
        {activeItem && (
          <div className="lb-box">
            <button
              type="button"
              className="modal-close"
              id="lb-close"
              aria-label="Close preview"
              onClick={() => setActiveIdx(null)}
            >
              &times;
            </button>
            <div className="lb-img-wrap">
              <img id="lb-img" src={activeItem.url} alt={activeItem.alt} />
            </div>
            <div className="lb-info">
              <div>
                <div className="gal-meta" id="lb-cat">
                  EDITORIAL
                </div>
                <h3 id="lb-title">{activeItem.alt}</h3>
                <p id="lb-desc" />
              </div>
              <Link href="/enquiries" className="btn" id="lb-enquire">
                Commission Similar
              </Link>
            </div>
          </div>
        )}
      </dialog>

      {/* Final CTA (100vh) */}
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
        <Link href="/enquiries" className="btn">
          Start a piece
        </Link>
      </section>
    </>
  );
}
