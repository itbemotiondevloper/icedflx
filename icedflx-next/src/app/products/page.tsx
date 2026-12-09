'use client';

import { Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { IMAGES, PRODUCTS, Product } from '@/data/assets';
import { fetchProducts, fetchPageContent, DEFAULT_PAGE_CONTENT, PageContent } from '@/lib/firebase';

const CATALOG_ITEMS = [
  { id: 'iced-cross', name: 'Pendants', category: 'Pendants', img: 'cross' },
  { id: 'skeleton-watch', name: 'Watch', category: 'Watch', img: 'wat4' },
  { id: 'full-set-grillz', name: 'Grills', category: 'Grills', img: 'grill' },
  { id: 'bolt-ring', name: 'Ring', category: 'Ring', img: 'ring4' },
  { id: 'onyx-link', name: 'Bracelets', category: 'Bracelets', img: 'cuff' },
  { id: 'green-signet-lightning-chain', name: 'Chains', category: 'Chains', img: 'neck' },
];

const FILTERS = ['All', 'Pendants', 'Watch', 'Grills', 'Ring', 'Bracelets', 'Chains'];

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [activeCat, setActiveCat] = useState(searchParams.get('cat') || 'All');
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [pageContent, setPageContent] = useState<PageContent>(DEFAULT_PAGE_CONTENT);

  useEffect(() => {
    fetchProducts().then(setProducts);
    fetchPageContent().then(setPageContent);
  }, []);

  useEffect(() => {
    const c = searchParams.get('cat');
    if (c) setActiveCat(c);
  }, [searchParams]);

  const list =
    activeCat === 'All'
      ? products
      : products.filter(
          p =>
            p.category.toLowerCase() === activeCat.toLowerCase() ||
            p.category.toLowerCase().startsWith(activeCat.toLowerCase().slice(0, 4))
        );

  const handleFilter = (cat: string) => {
    setActiveCat(cat);
    router.replace(cat === 'All' ? '/products' : `/products?cat=${encodeURIComponent(cat)}`, { scroll: false });
  };

  return (
    <>
      <header id="products-hero">
        <div className="bg-wrap">
          <img src={pageContent.productsHeroImage || IMAGES.h1} alt="ICEDFLX bespoke iced jewellery collection" />
        </div>
        <div className="hero-inner rv">
          <h1>
            {pageContent.productsHeroTitle} <span className="o">{pageContent.productsHeroHighlight}</span>
          </h1>
          <p>
            {pageContent.productsHeroSubtitle}
          </p>
          <div className="hero-actions">
            <a className="btn" href="#catalog">
              Browse the Vault
            </a>
            <Link className="btn btn-ghost" href="/enquiries">
              Start Custom CAD
            </Link>
          </div>
        </div>
      </header>

      <section id="catalog">
        <div className="cat-header">
          <div>
            <h2>
              The <span className="o">vault.</span>
            </h2>
          </div>
          <div className="cat-controls">
            <div className="filter-bar">
              {FILTERS.map(cat => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn ${activeCat.toLowerCase() === cat.toLowerCase() ? 'active' : ''}`}
                  onClick={() => handleFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="vault-grid">
          {list.map(p => (
            <Link key={p.id} className="card" href={`/product?id=${p.id}`}>
              <img src={IMAGES[p.img] || p.img} alt={p.name} />
              <div className="card-info">
                <h4>{p.name}</h4>
              </div>
              <i className="sh" />
            </Link>
          ))}
        </div>
      </section>

      <section id="end">
        <img src={IMAGES.h3} alt="" />
        <svg id="chain" viewBox="0 0 520 150" aria-hidden="true" suppressHydrationWarning />
        <h2>
          Your idea.
          <br />
          <span className="o">Iced.</span>
        </h2>
        <p>Don’t see your exact piece? Send a sketch or reference and we’ll model custom 3D CAD in 24 hours.</p>
        <div className="tags">
          <span>NDA available</span>
          <span>Worldwide shipping</span>
          <span>Factory direct</span>
          <span>Bulk &amp; private label</span>
        </div>
        <Link className="btn" href="/enquiries">
          Start a piece
        </Link>
      </section>
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={null}>
      <ProductsContent />
    </Suspense>
  );
}
