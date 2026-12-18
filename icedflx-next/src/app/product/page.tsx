'use client';

import { Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { IMAGES, PRODUCTS, Product } from '@/data/assets';
import {
  fetchProductById,
  fetchProducts,
  fetchPageContent,
  DEFAULT_PAGE_CONTENT,
  PageContent,
} from '@/lib/firebase';

const METAL_OPTIONS = [
  { label: '14K Gold · Lab Diamond', value: 'Lab Diamond / 14K Gold' },
  { label: '14K Gold · VVS Moissanite', value: 'VVS Moissanite / 14K Gold' },
  { label: '10K Gold · VVS Moissanite', value: 'VVS Moissanite / 10K Gold' },
  { label: '925 Silver · VVS Moissanite', value: 'VVS Moissanite / 925 Silver' },
];

function ProductDetailContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id') || PRODUCTS[0].id;
  const [product, setProduct] = useState<Product>(
    () => PRODUCTS.find(p => p.id === id) || PRODUCTS[0]
  );
  const [allProducts, setAllProducts] = useState<Product[]>(PRODUCTS);
  const [pageContent, setPageContent] = useState<PageContent>(DEFAULT_PAGE_CONTENT);

  const [activeImg, setActiveImg] = useState(product.img);
  const [selectedStone, setSelectedStone] = useState(DEFAULT_PAGE_CONTENT.productMetalOptions[0]);

  useEffect(() => {
    fetchProductById(id).then(p => {
      if (p) {
        setProduct(p);
        setActiveImg(p.img);
        if (p.metalOptions?.length) {
          setSelectedStone(p.metalOptions[0]);
        }
      }
    });
    fetchProducts().then(setAllProducts);
    fetchPageContent().then(pc => {
      setPageContent(pc);
    });
  }, [id]);

  const related = allProducts.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <>
      <main id="detail-stage">
        <div className="gallery-col">
          <div className="main-frame">
            <span className="stage-badge">{product.badge}</span>
            <img src={IMAGES[activeImg] || activeImg} alt={product.name} />
          </div>
          <div className="thumb-strip">
            {product.gallery.map((key, idx) => (
              <button
                key={key}
                type="button"
                className={`thumb-btn ${activeImg === key ? 'active' : ''}`}
                onClick={() => setActiveImg(key)}
              >
                <img src={IMAGES[key] || key} alt={`${product.name} view ${idx + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="info-col">
          <div>
            <div className="crumb">
              <Link href="/products">Vault</Link> /{' '}
              <Link href={`/products?cat=${encodeURIComponent(product.category)}`}>
                <span>{product.category}</span>
              </Link>
            </div>
            <h1>{product.name}</h1>
            <div className="piece-tagline">{product.tagline}</div>
            <p className="piece-desc">{product.description}</p>
          </div>

          <div>
            <div className="opt-label">Select Metal &amp; Stone Spec</div>
            <div className="metal-pills">
              {((product.metalOptions && product.metalOptions.length > 0
                ? product.metalOptions
                : pageContent.productMetalOptions) || []
              )
                .filter(Boolean)
                .map(opt => (
                  <button
                    key={opt}
                    type="button"
                    className={`metal-pill ${selectedStone === opt ? 'active' : ''}`}
                    onClick={() => setSelectedStone(opt)}
                  >
                    {opt}
                  </button>
                ))}
            </div>

            <div className="detail-actions">
              <Link className="btn" href="/enquiries">
                {product.enquireCta || pageContent.productEnquireCta || 'Enquire / Request CAD'}
              </Link>
              <Link className="btn btn-ghost" href="/products">
                {product.backCta || pageContent.productBackCta || 'Back to Vault'}
              </Link>
            </div>
          </div>
        </div>
      </main>

      <section className="screen-sec" id="related">
        <div className="rel-head">
          <h2>
            More from <span className="o">the vault.</span>
          </h2>
          <Link className="btn" href="/products">
            View All Pieces
          </Link>
        </div>
        <div className="rel-grid">
          {related.map(p => (
            <Link key={p.id} className="card" href={`/product?id=${p.id}`}>
              <img src={IMAGES[p.img] || p.img} alt={p.name} />
              <div className="card-info">
                <h4>{p.name}</h4>
                <p>{p.tagline}</p>
              </div>
              <i className="sh" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={null}>
      <ProductDetailContent />
    </Suspense>
  );
}
