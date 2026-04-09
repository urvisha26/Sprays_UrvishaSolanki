import React, { useState } from 'react';
import './Hero.css';

function Hero() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const FREE_SHIPPING_LIMIT = 890;

  const toggleWishlist = (product) => {
    const exists = wishlist.find(item => item.id === product.id);
    if (exists) {
      setIsWishlistOpen(true);
    } else {
      setWishlist(prev => [...prev, product]);
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist(prev => prev.filter(item => item.id !== id));
  };

  const addToCart = (product) => {
    setIsOpen(true);
    setCartItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const increaseQty = (id) => {
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item));
  };

  const decreaseQty = (id) => {
    setCartItems(prev =>
      prev.map(item => item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item)
    );
  };

  const deleteItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.qty, 0);
  const totalItemsCount = cartItems.reduce((total, item) => total + item.qty, 0);
  const shippingRemaining = Math.max(0, FREE_SHIPPING_LIMIT - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_SHIPPING_LIMIT) * 100);

  const heroProduct = { 
    id: 99, 
    name: "Pegasus Eau De Parfum", 
    price: 20, 
    img: "/img/mainp.webp", 
    weight: "60ml",
    brand: "Rihanna",
    color: "White"
  };

  return (
    <div className='hero-mainpart'>
      <div className='hero-container'>
        <div className='hero-text-section'>
          <span className='hero-category-tag'>Spray</span>
          <h1 className='hero-hh'>The World of Spray <br /> Techniques</h1>
          <p className='hero-description'>
            The art of spray painting encapsulates an explosion of colors and creativity.
            With a swift movement, aerosol cans release a fine mist that transforms
            ordinary surfaces into vibrant masterpieces.
          </p>
          <div className='hero-actions'>
            <button className='hero-btn-primary'>Check More Products</button>
            <button className='hero-btn-video'><span>▶</span> play video</button>
          </div>
          <div className='hero-benefits'>
            <div className='hero-benefit-item'>
              <img src="/img/sev-1.png" alt="Finished" />
              <div className="hero-benefit-text"><strong>Finished products</strong><span>gift wrapping included</span></div>
            </div>
            <div className='hero-benefit-item'>
              <img src="/img/sev-2.png" alt="Discounts" />
              <div className="hero-benefit-text"><strong>Frequent promos</strong><span>numerous discounts</span></div>
            </div>
            <div className='hero-benefit-item'>
              <img src="/img/sev-3.png" alt="Shipping" />
              <div className="hero-benefit-text"><strong>Free shipping</strong><span>on orders from $150</span></div>
            </div>
          </div>
        </div>

        <div className='hero-product-card'>
          <div className='hero-discount-badge'>20%</div>
          <div className='hero-product-actions'>
            <button onClick={() => toggleWishlist(heroProduct)}>
                {wishlist.find(i => i.id === 99) ? "❤️" : "♡"}
            </button>
            <button>⇄</button><button>👁</button>
          </div>
          <img src={heroProduct.img} alt="Product" className='hero-product-img' />
          <div className='hero-card-details'>
            <span className='hero-brand-name'>{heroProduct.brand}</span>
            <h3>{heroProduct.name}</h3>
            <div className="hero-weight-section">
              <span className="hero-weight-label">Weight:</span>
              <select className='hero-weight-dropdown'>
                <option>60ml</option><option>80ml</option><option>100ml</option>
              </select>
            </div>
            <div className='hero-rating'>★ ★ ★ ☆ ☆</div>
            <div className='hero-card-footer'>
              <span className='hero-price'>${heroProduct.price.toFixed(2)}</span>
              <button className='hero-add-btn' onClick={() => addToCart(heroProduct)}>Add to Cart</button>
            </div>
          </div>
        </div>
      </div>

      {/* SIDE CART */}
      <div className={`hero-side-cart ${isOpen ? 'active' : ''}`}>
        <div className="hero-cart-header">
             <button className="hero-close-x" onClick={() => setIsOpen(false)}>✕</button>
             <h3 className="hero-cart-title">My Cart</h3>
             <span className="hero-items-count-top">{totalItemsCount} ITEMS</span>
        </div>
        <div className="hero-cart-mid">
          <div className="hero-ship-info">
            <p className="hero-top-ship-text">
              {shippingRemaining > 0 
                ? <>You’re <b>${shippingRemaining.toFixed(2)}</b> away from <b>FREE shipping</b>.</>
                : <b>You've earned FREE shipping! 🎉</b>
              }
            </p>
            <div className="hero-ship-track">
              <div className="hero-ship-fill" style={{ width: `${progressPercent}%` }}></div>
              <div className="hero-truck-circle" style={{ left: `calc(${progressPercent}% - 20px)` }}>🚚</div>
            </div>
          </div>
          <div className="hero-cart-items-container">
            {cartItems.map(item => (
              <div className="hero-cart-item-card" key={item.id}>
                <div className="hero-item-img-box"><img src={item.img} alt={item.name} /></div>
                <div className="hero-item-info-content">
                  <h4 className="hero-item-name">{item.name}</h4>
                  <div className="hero-item-controls-row">
                    <div className="hero-qty-pill">
                      <button onClick={() => decreaseQty(item.id)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => increaseQty(item.id)}>+</button>
                    </div>
                    <div className="hero-price-delete-group">
                      <p className="hero-item-price-val">${(item.price * item.qty).toFixed(2)}</p>
                      <button className="hero-delete-icon-btn" onClick={() => deleteItem(item.id)}>🗑️</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-cart-bottom">
          <div className="hero-promo-row"><div className="hero-promo-btn">🎫</div><div className="hero-promo-btn">🎁</div></div>
          <div className="hero-subtotal-row">
            <div className="hero-sub-col"><span>Total Item</span><strong>{totalItemsCount}</strong></div>
            <div className="hero-sub-col hero-align-right"><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div>
          </div>
          <div className="hero-cart-btns">
            <button className="hero-v-btn">VIEW CART</button>
            <button className="hero-c-btn">CHECKOUT</button>
          </div>
        </div>
      </div>

      {/* WISHLIST MODAL */}
      {isWishlistOpen && (
        <>
          <div className="hero-wishlist-modal">
            <button onClick={() => setIsWishlistOpen(false)} className="hero-wishlist-close">✖</button>
            <h2>Wishlist ({wishlist.length})</h2>
            <div className="hero-wishlist-header-row">
              <div>Product</div><div>Details</div><div>Action</div><div>Remove</div>
            </div>
            <div className="hero-wishlist-items-wrap">
                {wishlist.map(item => (
                <div className="hero-wishlist-item" key={item.id}>
                    <img src={item.img} alt={item.name} />
                    <div className="hero-wishlist-details">
                      <h4>{item.name}</h4>
                      <p>{item.weight} • ${item.price}</p>
                    </div>
                    <button onClick={() => addToCart(item)}>Add To Cart</button>
                    <div className="hero-delete-btn" onClick={() => removeFromWishlist(item.id)}>🗑️</div>
                </div>
                ))}
            </div>
            <div className="hero-clear-btn"><button onClick={() => setWishlist([])}>Clear All Items</button></div>
          </div>
          <div className="hero-wishlist-overlay" onClick={() => setIsWishlistOpen(false)}></div>
        </>
      )}
      {isOpen && <div className="hero-cart-mask" onClick={() => setIsOpen(false)}></div>}
    </div>
  );
}
export default Hero;  