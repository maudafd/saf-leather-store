import { useEffect, useMemo, useState } from 'react';
import { categories, products } from './data/products.js';
import { siteConfig } from './data/siteConfig.js';

function ArrowUpRight() {
  return <span className="arrow-up-right" aria-hidden="true">↗</span>;
}

function Mark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 140 140" role="img" aria-label="Ilustrasi produk kulit">
      <defs>
        <linearGradient id="leather" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#bd8058" />
          <stop offset="1" stopColor="#75432f" />
        </linearGradient>
      </defs>
      <path d="M40 47c1-20 12-30 30-30s29 10 30 30" fill="none" stroke="#6d422f" strokeWidth="7" strokeLinecap="round" />
      <path d="M23 48h94l-5 75H28z" fill="url(#leather)" stroke="#613b2b" strokeWidth="2" />
      <path d="M32 57h76l-4 57H36z" fill="none" stroke="#d9a27a" strokeWidth="1.4" strokeDasharray="3 3" opacity=".75" />
      <path d="M52 51v-4c0-8 7-14 18-14s18 6 18 14v4" fill="none" stroke="#6d422f" strokeWidth="4" />
      <circle cx="70" cy="78" r="3" fill="#e6bd8a" opacity=".9" />
    </svg>
  );
}

function ImageSlot({ src, alt, className = '', variant = 'tote', label = 'PRODUCT PHOTOGRAPH' }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

  return (
    <div className={`image-slot ${className} ${loaded && !failed ? 'has-image' : ''}`}>
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading={className.includes('hero-main-photo') ? 'eager' : 'lazy'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      ) : null}
      {(!src || failed) && (
        <div className={`art-fallback art-${variant}`} aria-label={`Slot ${label.toLowerCase()}`}>
          <span className="art-label">{label}</span>
          <div className="art-sun" />
          <Mark className="art-mark" />
          <span className="art-bottom-line">SAF · LEATHER GOODS</span>
        </div>
      )}
    </div>
  );
}

function SocialLinks({ compact = false }) {
  return (
    <div className={`social-links ${compact ? 'compact' : ''}`}>
      <a href={siteConfig.instagram} target="_blank" rel="noreferrer" aria-label="Instagram SAF Leather">IG <ArrowUpRight /></a>
      <a href={siteConfig.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok SAF Leather">TT <ArrowUpRight /></a>
    </div>
  );
}

function ProductCard({ product, onOpen, onOrder }) {
  return (
    <article className="product-card">
      <button className="product-image-button" onClick={() => onOpen(product)} aria-label={`Lihat detail ${product.name}`}>
        <ImageSlot src={product.image} alt={product.name} variant={product.visual} className={`product-image ${product.color}`} label="YOUR PRODUCT PHOTO" />
        <span className="quick-view">Quick view <ArrowUpRight /></span>
      </button>
      <div className="product-info">
        <div>
          <p className="product-category">{product.category}</p>
          <h3>{product.name}</h3>
          <p className="product-price">{product.price}</p>
        </div>
        <button className="product-order" onClick={() => onOrder(product)} aria-label={`Tanyakan ${product.name} melalui WhatsApp`}>↗</button>
      </div>
      {product.badge && <span className="product-badge">{product.badge}</span>}
    </article>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState('');

  const visibleProducts = useMemo(
    () => activeCategory === 'Semua' ? products : products.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  const whatsappReady = /^\d{10,15}$/.test(siteConfig.whatsappNumber);
  const makeWhatsAppUrl = (message) => `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

  const handleWhatsApp = (message) => {
    if (!whatsappReady) {
      window.setTimeout(() => setToast(''), 4200);
      return;
    }
    window.open(makeWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!selectedProduct) return undefined;
    const onKeyDown = (event) => event.key === 'Escape' && setSelectedProduct(null);
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProduct]);

  return (
    <div className="site-shell">
      <div className="announcement-bar">
        <span>LEATHER FOOTWEAR FOR EVERYDAY LIVING</span>
        <span className="announcement-right">FIND YOUR NEXT FAVORITE PAIR</span>
      </div>

      <header className="site-header">
        <a className="brand-lockup" href="#home" onClick={closeMenu} aria-label="SAF Leather homepage">
          <img className="brand-logo" src="/images/logo.jpeg" alt="Logo SAF Leather" />
          <span className="brand-lockup-copy">
            <span className="brand-name">{siteConfig.brandName}</span>
            <span className="brand-subtitle">{siteConfig.brandDescriptor}</span>
          </span>
        </a>
        <button className="mobile-menu-button" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span>{menuOpen ? 'CLOSE' : 'MENU'}</span><i>{menuOpen ? '×' : '☰'}</i>
        </button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Navigasi utama">
          <a href="#collection" onClick={closeMenu}>KOLEKSI</a>
          <a href="#story" onClick={closeMenu}>CERITA KAMI</a>
          <a href="#craft" onClick={closeMenu}>DETAILS</a>
          <a href="#contact" onClick={closeMenu}>KONTAK</a>
        </nav>
        <a className="header-social" href={siteConfig.instagram} target="_blank" rel="noreferrer">FOLLOW US <ArrowUpRight /></a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" />{siteConfig.heroEyebrow}</p>
            <h1>{siteConfig.heroTitle}</h1>
            <p className="hero-description">{siteConfig.heroDescription}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#collection">EXPLORE THE COLLECTION <ArrowUpRight /></a>
              <a className="text-link" href={siteConfig.instagram} target="_blank" rel="noreferrer">Follow our journey <ArrowUpRight /></a>
            </div>
            <div className="hero-note"><span className="note-star">✳</span><span>Thoughtful details.<br />Made to be yours.</span></div>
          </div>
          <div className="hero-visual">
            <ImageSlot src="/images/products/03.jpeg" alt="Salah satu model sepatu kulit SAF Leather" className="hero-main-photo" variant="tote" label="HERO CAMPAIGN PHOTO" />
            <div className="hero-photo-caption"><span>01 / SAF LEATHER COLLECTION</span><span>MADE FOR YOUR EVERYDAY</span></div>
            <div className="hero-stamp"><span>SAF</span><small>MADE WITH<br />CHARACTER</small></div>
          </div>
          <div className="hero-bottomline"><span>MADE TO MOVE WITH YOU</span><span>SCROLL TO DISCOVER ↓</span></div>
        </section>

        <section className="intro-strip" aria-label="Brand introduction">
          <p>STEP OUT WITH CONFIDENCE.</p><span className="intro-ornament">✳</span><p>DISCOVER THE SAF LEATHER COLLECTION.</p>
        </section>

        <section className="collection-section section-pad" id="collection">
          <div className="section-heading">
            <div><p className="eyebrow">THE SAF COLLECTION</p><h2>Find your <em>next pair.</em></h2></div>
            <p className="section-aside">Jelajahi pilihan model sepatu kulit SAF Leather dan temukan pasangan yang sesuai dengan gayamu.</p>
          </div>
          <div className="category-tabs" role="group" aria-label="Filter kategori produk">
            {categories.map((category) => (
              <button key={category} className={activeCategory === category ? 'category-tab active' : 'category-tab'} onClick={() => setActiveCategory(category)}>{category}</button>
            ))}
          </div>
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpen={setSelectedProduct}
                onOrder={(item) => handleWhatsApp(`Halo SAF Leather, saya tertarik dengan ${item.name}. Boleh minta informasi produk dan harganya?`)}
              />
            ))}
          </div>
          <div className="catalog-footer"><span>SHOWING {visibleProducts.length} OF {products.length} PIECES</span><a href={siteConfig.instagram} target="_blank" rel="noreferrer">SEE MORE ON INSTAGRAM <ArrowUpRight /></a></div>
        </section>

        <section className="craft-section" id="craft">
          <div className="craft-image-wrap"><ImageSlot src="/images/products/02.jpeg" alt="Detail salah satu model sepatu kulit SAF Leather" className="craft-image" variant="custom" label="PRODUCT DETAIL PHOTO" /></div>
          <div className="craft-copy">
            <p className="eyebrow light"><span className="eyebrow-line" />A CLOSER LOOK</p>
            <h2>Details that<br /><em>define your style.</em></h2>
            <p>Lihat lebih dekat pilihan model sepatu kulit SAF Leather. Untuk informasi ukuran, harga, dan ketersediaan, tim kami siap membantu melalui WhatsApp.</p>
            <a className="button button-light" href="#collection">EXPLORE THE COLLECTION <ArrowUpRight /></a>
            <span className="craft-index">02 — PRODUCT DETAILS</span>
          </div>
        </section>

        <section className="story-section section-pad" id="story">
          <div className="story-heading"><p className="eyebrow">GET TO KNOW SAF LEATHER</p><h2>{siteConfig.storyTitle}</h2></div>
          <div className="story-body">
            <p>{siteConfig.storyDescription}</p>
            <div className="story-signature"><span className="signature-mark">Sf.</span><span>SAF Leather<br /><small>LEATHER GOODS</small></span></div>
          </div>
          <div className="lookbook-row">
            <div className="lookbook-card lookbook-wide"><ImageSlot src="/images/products/01.jpeg" alt="Foto sepatu kulit SAF Leather Model 01" variant="tote" label="LOOKBOOK PHOTO 01" /><span>01 — MODEL 01</span></div>
            <div className="lookbook-card"><ImageSlot src="/images/products/04.jpeg" alt="Foto sepatu kulit SAF Leather Model 04" variant="wallet" label="LOOKBOOK PHOTO 02" /><span>02 — MODEL 04</span></div>
            <div className="lookbook-card"><ImageSlot src="/images/products/06.jpeg" alt="Foto sepatu kulit SAF Leather Model 06" variant="sling" label="LOOKBOOK PHOTO 03" /><span>03 — MODEL 06</span></div>
          </div>
        </section>

        <section className="custom-section">
          <div className="custom-topline"><span>HAVE SOMETHING IN MIND?</span><span>LET'S FIND YOUR FIT.</span></div>
          <div className="custom-content">
            <div><p className="eyebrow light">ORDER & INQUIRIES</p><h2>Ready for<br /><em>your next pair?</em></h2></div>
            <div className="custom-side"><p>Tertarik dengan salah satu model? Hubungi SAF Leather untuk menanyakan ukuran, harga, stok, dan cara pemesanan.</p><button className="button button-light" onClick={() => handleWhatsApp('Halo SAF Leather, saya ingin bertanya mengenai koleksi sepatu, ukuran, dan harga.')}>START A CONVERSATION <ArrowUpRight /></button></div>
          </div>
        </section>

        <section className="social-section section-pad" id="contact">
          <div><p className="eyebrow">STAY IN THE LOOP</p><h2>Find your <em>style.</em></h2><p className="social-intro">Lihat foto koleksi terbaru dan hubungi kami untuk informasi produk serta pemesanan.</p></div>
          <div className="social-card-list">
            <a href={siteConfig.instagram} target="_blank" rel="noreferrer"><span className="social-platform">INSTAGRAM</span><strong>@saf.leather</strong><ArrowUpRight /></a>
            <a href={siteConfig.tiktok} target="_blank" rel="noreferrer"><span className="social-platform">TIKTOK</span><strong>@saf.leather</strong><ArrowUpRight /></a>
            <button onClick={() => handleWhatsApp('Halo SAF Leather, saya ingin bertanya mengenai katalog produk.') }><span className="social-platform">WHATSAPP</span><strong>Let's talk about it</strong><ArrowUpRight /></button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main"><a href="#home" className="footer-brand"><span>SAF</span><small>LEATHER GOODS</small></a><p>Find your fit.<br />Make every step count.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} SAF LEATHER. ALL RIGHTS RESERVED.</span><span>SAF LEATHER · {siteConfig.location.toUpperCase()}</span></div>
      </footer>

      {selectedProduct && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelectedProduct(null)}>
          <div className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" onClick={() => setSelectedProduct(null)} aria-label="Tutup detail">×</button>
            <ImageSlot src={selectedProduct.image} alt={selectedProduct.name} className="modal-image" variant={selectedProduct.visual} label="PRODUCT PHOTO" />
            <div className="modal-copy"><p className="eyebrow">{selectedProduct.category}</p><h2 id="modal-title">{selectedProduct.name}</h2><p>{selectedProduct.description}</p><strong>{selectedProduct.price}</strong><button className="button button-dark" onClick={() => handleWhatsApp(`Halo SAF Leather, saya ingin bertanya tentang ${selectedProduct.name}. Mohon info harga dan ketersediaannya.`)}>ASK ABOUT THIS PIECE <ArrowUpRight /></button></div>
          </div>
        </div>
      )}

      {toast && <div className="toast-message" role="status">{toast}</div>}
    </div>
  );
}
