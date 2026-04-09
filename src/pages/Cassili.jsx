import React from 'react'
import './Cassili.css'

function Cassili() {
  return (
    <div className="product-page">
      <div className="product-container">
        
        {/* Gallery Section */}
        <div className="product-gallery">
          <div className="main-image-wrapper">
            <img src="/img/cp2.webp" alt="Cassili Eau De Parfum" />
          </div>
          <div className="thumbnail-sidebar">
            <img src="/img/cp1.avif" alt="thumb" className="active" />
            <img src="/img/cp2.webp" alt="thumb" />
            <img src="/img/cp3.webp" alt="thumb" />
            <img src="/img/cp4.webp" alt="thumb" />
          </div>
        </div>

        {/* Info Section */}
        <div className="product-info">
          <div className="header-actions">
            <button className="back-category-btn">← Back to category</button>
            <span className="heart-icon">♡</span>
          </div>

          <div className="rating-row">
            <span className="stars">★★★★★</span>
            <span className="write-review">✎ Write a Review</span>
          </div>

          <h1 className="product-name">Cassili Eau De Parfum</h1>

          <p className="product-description">
            Cassili Eau De Parfum is a luxurious fragrance that will leave you feeling confident 
            and ready to take on the day. Its exquisite blend of delicate floral, earthy and 
            powdery accords provide a delicate yet sophisticated scent that is sure to turn heads. 
            With a unique blend of high-quality ingredients, this scent is sure to provide long-lasting 
            durability and a beautiful scent for any occasion.
          </p>

          <div className="utility-links">
            <span>✂ See Sizing Guide</span>
            <span>🔗 Share</span>
          </div>

          <div className="pricing">
            <span className="price-now">$20.00</span>
            <span className="price-old">$30.00</span>
          </div>

          <div className="selection-group">
            <label>Quantity</label>
            <div className="qty-picker">
              <button>−</button>
              <input type="text" defaultValue="1" />
              <button>+</button>
            </div>
          </div>

          <div className="selection-group">
            <label>Weight: 60ml</label>
            <div className="size-btns">
              <button className="size-btn black-bg">60ml</button>
              <button className="size-btn">50ml</button>
            </div>
          </div>

          <div className="action-buttons">
            <button className="btn-add-cart">Add to Cart →</button>
            <button className="btn-buy-now">Buy it now</button>
          </div>
        </div>

      </div>
      <div className="ctg-container">

      {/* Recently Viewed */}
      <section className="ctg-recent">
        <h2 className="ctg-recent-title">Recently Viewed Products</h2>

        <div className="ctg-product-card">
          <img
            src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539"
            alt="perfume"
            className="ctg-product-img"
          />

          <h4 className="ctg-product-name">Cologne Arabic Air</h4>

          <div className="ctg-price">
            <span className="ctg-price-new">$20.00</span>
            <span className="ctg-price-old">$25.00</span>
          </div>
        </div>
      </section>

      {/* Stellar Section */}
      <section className="ctg-stellar">

        <div className="ctg-stellar-text">
          <p className="ctg-tag">Sprays</p>

          <h1 className="ctg-stellar-title">Stellar Explorations</h1>

          <p className="ctg-desc">
            A space-themed setting is a vast expanse that beckons with its
            cosmic mysteries and celestial wonders. It encapsulates the
            boundless universe, featuring celestial bodies, interstellar
            phenomena, and the enigmatic depths of the cosmos.
          </p>

          <button className="ctg-btn">Show More</button>
        </div>

        <div className="ctg-stellar-image">
          <img
            src="/img/main.webp"
            alt="perfume"
            className="ctg-img"
          />
        </div>

      </section>

    </div>
    <div className="ctg-review-section">

      <h2 className="ctg-review-title">Customer Reviews</h2>

      {/* Summary */}
      <div className="ctg-review-summary">

        <div className="ctg-rating-left">
          <div className="ctg-stars">★★★★★</div>
          <p className='ctg-p'> 5.00 out of 5</p>
          <span>Based on 2 reviews ✅</span>
        </div>

        <div className="ctg-rating-bars">
          <div className="ctg-bar-row">
            <span>★★★★★</span>
            <div className="ctg-bar"><div className="ctg-bar-fill"></div></div>
            <span>2</span>
          </div>

          <div className="ctg-bar-row">
            <span>★★★★☆</span>
            <div className="ctg-bar"></div>
            <span>0</span>
          </div>

          <div className="ctg-bar-row">
            <span>★★★☆☆</span>
            <div className="ctg-bar"></div>
            <span>0</span>
          </div>

          <div className="ctg-bar-row">
            <span>★★☆☆☆</span>
            <div className="ctg-bar"></div>
            <span>0</span>
          </div>

          <div className="ctg-bar-row">
            <span>★☆☆☆☆</span>
            <div className="ctg-bar"></div>
            <span>0</span>
          </div>
        </div>

        <button className="ctg-write-btn">Write a review</button>
      </div>


      {/* Reviews List */}
      <div className="ctg-review-list">

        <div className="ctg-review-item">
          <div className="ctg-review-header">
            <span>★★★★★</span>
            <span className="ctg-review-date">09/19/2025</span>
          </div>

          <div className="ctg-review-user">👤 rhffgh</div>
          <h4>htfghy</h4>
          <p className='ctg-p'>hjnghjnh</p>
        </div>


        <div className="ctg-review-item">
          <div className="ctg-review-header">
            <span>★★★★★</span>
            <span className="ctg-review-date">08/29/2024</span>
          </div>

          <div className="ctg-review-user">👤 Sensok</div>
          <p className='ctg-p'>Test comment, but i haven't bought the product yet</p>
        </div>

      </div>


      {/* Bottom Testimonials */}
      <div className="ctg-testimonial-row">

        <div className="ctg-testimonial-card">
          <img src="/img/cp2.webp" alt="product" />
          <div>
            <h3>Excellent!</h3>
            <p className='ctg-p'>
              from cooling systems in industrial machinery to lubrication
              processes and the creation of various products...
            </p>
            <strong>Isabel Hanson, SEO Manger</strong>
          </div>
        </div>


        <div className="ctg-testimonial-card">
          <img src="/img/cp3.webp" alt="product" />
          <div>
            <h3>Great Products!!</h3>
            <p className='ctg-p'>
              Sprays also facilitate cooling systems in industries dealing
              with high-temperature processes.
            </p>
            <strong>Ewan Sharpe, Developer</strong>
          </div>
        </div>

      </div>

    </div>
    <div className="product-grid">

        {/* Card 1 */}
        <div className="card">
          <img src="/img/p1.webp" alt="" />
          <p className="brand">Swiss</p>
          <h3>Valaya Eau De Parfum</h3>

          <div className="weight">
            <label>Weight:</label>
            <select>
              <option>60ml</option>
            </select>
          </div>

          <div className="rating">★★★★★</div>

          <div className="card-footer">
            <span className="price">$20.00</span>
            <button className="cart-btn">Add to Cart</button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="card">
          <span className="badge discount">20%</span>

          <img src="/img/p2.webp" alt="" />
          <p className="brand">Swiss</p>
          <h3>Oriana Eau De Parfum</h3>

          <div className="weight">
            <label>Weight:</label>
            <select>
              <option>90ml</option>
            </select>
          </div>

          <div className="rating">★★★★★</div>

          <div className="card-footer">
            <span className="price">$20.00</span>
            <button className="cart-btn">Add to Cart</button>
          </div>
        </div>

        {/* Card 3 */}
        <div className="card">
          <span className="badge discount">20%</span>

          <img src="/img/p3.webp" alt="" />
          <p className="brand">Swiss</p>
          <h3>Delina La Rosee Eau De Parfum</h3>

          <div className="weight">
            <label>Weight:</label>
            <select>
              <option>60ml</option>
            </select>
          </div>

          <div className="rating">★★★★★</div>

          <div className="card-footer">
            <span className="price">$20.00</span>
            <button className="cart-btn">Add to Cart</button>
          </div>
        </div>

        {/* Card 4 */}
        <div className="card">
          <span className="badge discount">20%</span>
          <span className="badge new">New</span>

          <img src="/img/p4.webp" alt="" />
          <p className="brand">Swiss</p>
          <h3>Delina Eau De Parfum</h3>

          <div className="weight">
            <label>Weight:</label>
            <select>
              <option>90ml</option>
            </select>
          </div>

          <div className="rating">★★★★★</div>

          <div className="card-footer">
            <span className="price">$20.00</span>
            <button className="cart-btn">Add to Cart</button>
          </div>
        </div>

      </div>
    

    </div>
    
  )
}

export default Cassili
