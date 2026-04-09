import React from "react";
import "./Collection.css";

function Collection() {
  // ✅ Product Data
  const products = [
    { img: "/img/sp1.webp", name: "Pegasus Eau De Parfum", price: 20, tag: "20%" },
    { img: "/img/sp2.webp", name: "Herod Eau De parfum", price: 10, tag: "New" },
    { img: "/img/sp3.webp", name: "Greenley Eau De Parfum", price: 20, tag: "20%" },
    { img: "/img/sp4.webp", name: "Carlisle Eau De Parfum", price: 25, tag: "New" },
    { img: "/img/sp5.webp", name: "Althair Eau De Parfum", price: 20, tag: "20%" },
  ];

  const extraProducts = [
    { img: "/img/coll-1.webp", name: "Valaya Eau De Parfum", price: 20, badge: "" },
    { img: "/img/coll-3.webp", name: "Oriana Eau De Parfum", price: 20, badge: "20%" },
    { img: "/img/coll-2.webp", name: "Delina La Rosee Eau De Parfum", price: 20, badge: "20%" },
    { img: "/img/coll-1.webp", name: "Delina Eau De Parfum", price: 20, badge: "New" },
  ];

  return (
    <div className="coll-page-wrapper">
      <div className="coll-container">
        {/* ================= SIDEBAR ================= */}
        <div className="coll-sidebar">
          <h3 className="coll-filter-title">Filters</h3>

          <div className="coll-filter-box">
            <div className="coll-filter-head"><span>AVAILABILITY</span></div>
            <p className="coll-small">0 selected <span>Reset</span></p>
            <label><input type="checkbox" /> In stock (5)</label>
            <label><input type="checkbox" /> Out of stock (1)</label>
          </div>

          <div className="coll-filter-box">
            <div className="coll-filter-head"><span>PRICE</span></div>
            <p className="coll-small">The highest price is $25.00 <span>Reset</span></p>
            <div className="coll-price-inputs">
              <input placeholder="0" />
              <input placeholder="25.00" />
            </div>
          </div>

          <div className="coll-filter-box">
            <div className="coll-filter-head"><span>BRAND</span></div>
            <p className="coll-small">0 selected <span>Reset</span></p>
            <label><input type="checkbox" /> Rihanna (5)</label>
          </div>

          <div className="coll-filter-box">
            <div className="coll-filter-head"><span>WEIGHT</span></div>
            <p className="coll-small">0 selected <span>Reset</span></p>
            <label><input type="checkbox" /> 60ml (2)</label>
            <label><input type="checkbox" /> 90ml (3)</label>
          </div>
        </div>

        {/* ================= RIGHT CONTENT ================= */}
        <div className="coll-content">
          <div className="coll-top-bar">
            <p>Home / Signature Perfumes</p>
            <div className="coll-sort-wrapper">
              <span>Sort by:</span>
              <select><option>Best selling</option></select>
            </div>
          </div>

          <div className="coll-grid">
            {products.map((item, i) => (
              <div className="coll-card" key={i}>
                {item.tag && <span className="coll-badge">{item.tag}</span>}
                <div className="coll-hover-icons">
                  <button>♡</button>
                  <button>⇄</button>
                  <button>👁</button>
                </div>
                <img src={item.img} alt={item.name} />
                <p className="coll-brand">Swiss</p>
                <h3 className="coll-product-title">{item.name}</h3>
                <div className="coll-weight-selector">
                  <label>Weight:</label>
                  <select><option>60ml</option></select>
                </div>
                <div className="coll-rating">★★★★★</div>
                <div className="coll-card-footer">
                  <span className="coll-price">${item.price}.00</span>
                  <button className="coll-add-btn">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= BOTTOM SECTION ================= */}
      <div className="coll-bottom-section">
        <h2 className="coll-section-h2">Transforming Surfaces with Spray Mastery</h2>
        <div className="coll-grid bottom-grid">
          {extraProducts.map((item, i) => (
            <div className="coll-card" key={i}>
              {item.badge && <span className="coll-badge">{item.badge}</span>}
              <div className="coll-hover-icons">
                <button>♡</button>
                <button>⇄</button>
                <button>👁</button>
              </div>
              <img src={item.img} alt={item.name} />
              <p className="coll-brand">Swiss</p>
              <h3 className="coll-product-title">{item.name}</h3>
              <div className="coll-weight-selector">
                <label>Weight:</label>
                <select><option>90ml</option></select>
              </div>
              <div className="coll-rating">★★★★★</div>
              <div className="coll-card-footer">
                <span className="coll-price">${item.price}.00</span>
                <button className="coll-add-btn">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Collection;