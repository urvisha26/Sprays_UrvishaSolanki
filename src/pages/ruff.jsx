import { useState } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Cormorant+Garamond:wght@400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --black: #0a0a0a;
    --white: #ffffff;
    --off-white: #f5f5f5;
    --border: #e0e0e0;
    --text-muted: #888;
    --accent: #0a0a0a;
  }

  body { font-family: 'Space Mono', monospace; background: var(--off-white); color: var(--black); }

  /* HERO */
  .hero {
    background: var(--black);
    color: var(--white);
    padding: 48px 40px 56px;
  }
  .hero h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 64px;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1;
  }

  /* MAIN CONTENT */
  .main-content { display: flex; align-items: flex-start; min-height: 100vh; }

  /* SIDEBAR */
  .sidebar {
    width: 300px;
    min-width: 300px;
    border-right: 1px solid var(--border);
    background: var(--white);
    padding: 0;
    position: sticky;
    top: 0;
    height: 100vh;
    overflow-y: auto;
  }
  .sidebar-header {
    padding: 20px 28px;
    border-bottom: 1px solid var(--border);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .filter-section { border-bottom: 1px solid var(--border); }
  .filter-section-header {
    padding: 16px 28px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    user-select: none;
  }
  .filter-section-header:hover { background: var(--off-white); }
  .filter-section-body { padding: 8px 28px 16px; }
  .filter-meta {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--text-muted);
    margin-bottom: 12px;
  }
  .filter-meta button {
    background: none;
    border: none;
    font-size: 11px;
    font-family: 'Space Mono', monospace;
    cursor: pointer;
    color: var(--black);
    text-decoration: underline;
  }
  .filter-option {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 5px 0;
    font-size: 12px;
    cursor: pointer;
  }
  .filter-option input[type="checkbox"] {
    width: 16px;
    height: 16px;
    border: 1.5px solid var(--border);
    border-radius: 2px;
    cursor: pointer;
    accent-color: var(--black);
  }
  .price-inputs { display: flex; gap: 12px; margin-top: 12px; }
  .price-input {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 10px;
    color: var(--text-muted);
    letter-spacing: 0.05em;
  }
  .price-input input {
    border: 1px solid var(--border);
    padding: 6px 8px;
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    width: 100%;
    border-radius: 2px;
    outline: none;
  }
  .price-input input:focus { border-color: var(--black); }

  /* PRODUCTS AREA */
  .products-area { flex: 1; background: var(--off-white); padding: 0; }

  .products-toolbar {
    padding: 18px 32px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--white);
    border-bottom: 1px solid var(--border);
  }
  .breadcrumb { font-size: 12px; color: var(--text-muted); }
  .breadcrumb span { color: var(--black); }
  .sort-control { display: flex; align-items: center; gap: 10px; font-size: 12px; }
  .sort-select {
    border: 1px solid var(--border);
    background: var(--white);
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    padding: 6px 12px;
    cursor: pointer;
    outline: none;
    border-radius: 2px;
  }

  /* PRODUCT GRID */
  .product-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--border);
    margin: 24px;
    border: 1px solid var(--border);
  }

  /* PRODUCT CARD */
  .product-card {
    background: var(--white);
    position: relative;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .product-card:hover .card-actions { opacity: 1; }

  .card-image-wrap {
    position: relative;
    aspect-ratio: 1 / 1;
    background: #f8f8f8;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .card-image-wrap img {
    width: 65%;
    height: 65%;
    object-fit: contain;
    transition: transform 0.4s ease;
  }
  .product-card:hover .card-image-wrap img { transform: scale(1.05); }

  .badge {
    position: absolute;
    top: 12px;
    left: 12px;
    background: var(--white);
    border: 1px solid var(--border);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.05em;
    padding: 3px 8px;
    border-radius: 12px;
  }
  .badge-new { background: var(--black); color: var(--white); border-color: var(--black); }

  .card-actions {
    position: absolute;
    top: 12px;
    right: 12px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    opacity: 0;
    transition: opacity 0.25s;
  }
  .card-action-btn {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 1px solid var(--border);
    background: var(--white);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    transition: all 0.2s;
  }
  .card-action-btn:hover { background: var(--black); color: var(--white); border-color: var(--black); }

  .card-body { padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 10px; }

  .card-brand { font-size: 10px; color: var(--text-muted); letter-spacing: 0.08em; text-transform: uppercase; }
  .card-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 19px;
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: 0.01em;
  }

  .card-weight {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 11px;
  }
  .weight-label { color: var(--text-muted); }
  .weight-select {
    border: 1px solid var(--border);
    background: var(--white);
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    padding: 4px 10px;
    cursor: pointer;
    outline: none;
    border-radius: 2px;
    min-width: 80px;
  }

  .card-stars { display: flex; gap: 2px; font-size: 13px; color: #ccc; }
  .star-filled { color: #f5a623; }

  .card-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 4px; }
  .card-price { font-size: 15px; font-weight: 700; }
  .card-price-orig { font-size: 12px; color: var(--text-muted); text-decoration: line-through; margin-left: 6px; font-weight: 400; }

  .add-to-cart-btn {
    background: var(--black);
    color: var(--white);
    border: none;
    border-radius: 24px;
    padding: 9px 18px;
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    transition: background 0.2s, transform 0.15s;
    white-space: nowrap;
  }
  .add-to-cart-btn:hover { background: #333; transform: scale(1.03); }
`;

const products = [
  { id: 1, brand: "Rihanna", name: "Pegasus Eau De Parfum", weight: "60ml", badge: "20%", stars: 0, price: 25, oldPrice: null, color: "#e8e4df", img: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=300&q=80" },
  { id: 2, brand: "Rihanna", name: "Herod Eau De Parfum", weight: "80ml", badge: "New", stars: 0, price: 20, oldPrice: null, color: "#2a2a2a", img: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=300&q=80" },
  { id: 3, brand: "Rihanna", name: "Greenley Eau De Parfum", weight: "50ml", badge: "20%", stars: 0, price: 25, oldPrice: null, color: "#2d5a3d", img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=300&q=80" },
  { id: 4, brand: "Rihanna", name: "Carlisle Eau De Parfum", weight: "60ml", badge: null, stars: 0, price: 25, oldPrice: null, color: "#c8b89a", img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=300&q=80" },
  { id: 5, brand: "Rihanna", name: "Althair Eau De Parfum", weight: "75ml", badge: "20%", stars: 0, price: 20, oldPrice: 25, color: "#8b4513", img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=300&q=80" },
  { id: 6, brand: "Rihanna", name: "Lattafa Eau De Parfum", weight: "85ml", badge: "New", stars: 4, price: 22, oldPrice: null, color: "#6b5b95", img: "https://images.unsplash.com/photo-1616594266015-1e78b4dfb978?w=300&q=80" },
];

const filterSections = [
  {
    label: "AVAILABILITY",
    options: [{ label: "In stock", count: 5 }, { label: "Out of stock", count: 1 }],
  },
  {
    label: "PRICE",
    isPrice: true,
  },
  {
    label: "BRAND",
    options: [{ label: "Rihanna", count: 5 }],
  },
  {
    label: "WEIGHT",
    options: [
      { label: "50ml", count: 2 },
      { label: "60ml", count: 2 },
      { label: "75ml", count: 3 },
      { label: "80ml", count: 1 },
      { label: "85ml", count: 1 },
      { label: "100ml", count: 1 },
    ],
  },
  {
    label: "CUSTOM_LABEL",
    options: [{ label: "New", count: 3 }],
  },
];

function StarRating({ count }) {
  return (
    <div className="card-stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= count ? "star-filled" : ""}>★</span>
      ))}
    </div>
  );
}

function FilterSection({ section }) {
  const [open, setOpen] = useState(true);
  const [checked, setChecked] = useState({});

  const toggle = (label) => setChecked((prev) => ({ ...prev, [label]: !prev[label] }));
  const selectedCount = Object.values(checked).filter(Boolean).length;

  return (
    <div className="filter-section">
      <div className="filter-section-header" onClick={() => setOpen((o) => !o)}>
        <span>{section.label}</span>
        <span>{open ? "−" : "+"}</span>
      </div>
      {open && (
        <div className="filter-section-body">
          {section.isPrice ? (
            <>
              <div className="filter-meta">
                <span>The highest price is $25.00</span>
                <button>Reset</button>
              </div>
              <div className="price-inputs">
                <div className="price-input">
                  <label>MIN PRICE</label>
                  <input type="number" defaultValue={0} />
                </div>
                <div className="price-input">
                  <label>MAX PRICE</label>
                  <input type="number" defaultValue={25} />
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="filter-meta">
                <span>{selectedCount} selected</span>
                <button onClick={() => setChecked({})}>Reset</button>
              </div>
              {section.options.map((opt) => (
                <label className="filter-option" key={opt.label}>
                  <input
                    type="checkbox"
                    checked={!!checked[opt.label]}
                    onChange={() => toggle(opt.label)}
                  />
                  {opt.label} ({opt.count})
                </label>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="card-image-wrap">
        <img src={product.img} alt={product.name} />
        {product.badge && (
          <span className={`badge${product.badge === "New" ? " badge-new" : ""}`}>
            {product.badge === "New" ? "New" : `${product.badge}`}
          </span>
        )}
        <div className="card-actions">
          <button className="card-action-btn" title="Wishlist">♡</button>
          <button className="card-action-btn" title="Compare">⇄</button>
          <button className="card-action-btn" title="Quick view">◎</button>
        </div>
      </div>
      <div className="card-body">
        <div className="card-brand">{product.brand}</div>
        <div className="card-name">{product.name}</div>
        <div className="card-weight">
          <span className="weight-label">Weight:</span>
          <select className="weight-select">
            <option>{product.weight}</option>
          </select>
        </div>
        <StarRating count={product.stars} />
        <div className="card-footer">
          <div>
            <span className="card-price">${product.price}.00</span>
            {product.oldPrice && (
              <span className="card-price-orig">${product.oldPrice}.00</span>
            )}
          </div>
          <button className="add-to-cart-btn">
            Add to Cart <span>🛒</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SpraysShop() {
  return (
    <>
      <style>{css}</style>

      {/* HERO */}
      <div className="hero">
        <h1>Signature Perfumes</h1>
      </div>

      {/* MAIN */}
      <div className="main-content">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-header">Filters</div>
          {filterSections.map((s) => (
            <FilterSection key={s.label} section={s} />
          ))}
        </aside>

        {/* PRODUCTS */}
        <div className="products-area">
          <div className="products-toolbar">
            <div className="breadcrumb">
              Home / <span>Signature Perfumes</span>
            </div>
            <div className="sort-control">
              Sort by:
              <select className="sort-select">
                <option>Best selling</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>
          </div>

          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}