import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import './Section4.css';

const PRODUCTS = [
  { id: 1, name: "Valaya Eau De Parfum", price: 20.00, oldPrice: 25.00, img: "/img/p1.webp", weight: "60ml", brand: "Swiss", discount: null, isNew: false },
  { id: 2, name: "Oriana Eau De Parfum", price: 20.00, oldPrice: 25.00, img: "/img/p2.webp", weight: "90ml", brand: "Swiss", discount: "20%", isNew: false },
  { id: 3, name: "Delina La Rosee Eau D...", price: 20.00, oldPrice: 25.00, img: "/img/p3.webp", weight: "60ml", brand: "Swiss", discount: "20%", isNew: false },
  { id: 4, name: "Delina Eau De Parfum", price: 20.00, oldPrice: 25.00, img: "/img/p4.webp", weight: "90ml", brand: "Swiss", discount: "20%", isNew: true },
  { id: 5, name: "Pegasus Eau De Parfum", price: 20.00, oldPrice: 25.00, img: "/img/p2.webp", weight: "60ml", brand: "Swiss", discount: "20%", isNew: false },
];

function Section4() {
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);

  return (
    <div className="perfume-section">
      <div className="section-header">
        <div>
          <h2 className="text-sub">Exploring the</h2>
          <h1 className='text4'>Versatility of Sprays</h1>
        </div>
        <div className="filters">
          <button>Fragrances</button>
          <button className="active">Unisex Perfume</button>
          <button className="active">Solid Perfume</button>
        </div>
      </div>

      <div className="sec4-outer-wrapper">
        <div className="sec4-swiper-container">
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={4}
            slidesPerGroup={1}
            loop={true}
            watchSlidesProgress={true}
            navigation={{ prevEl, nextEl }}
            breakpoints={{
              320: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
            className="sec4-mySwiper"
          >
            {PRODUCTS.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="card">
                  <div className="badge-container">
                    {product.discount && <span className="badge">{product.discount}</span>}
                    {product.isNew && <span className="badge">New</span>}
                  </div>

                  <div className="product-icons">
                    <button className="icon-btn">♡</button>
                    <button className="icon-btn">⇄</button>
                    <button className="icon-btn">👁</button>
                  </div>

                  <div className="img-wrapper">
                    <img src={product.img} alt={product.name} />
                  </div>

                  <div className="card-body">
                    <p className="brand">{product.brand}</p>
                    <h3 className="product-title">{product.name}</h3>
                    
                    <div className="weight-row">
                      <span>Weight:</span>
                      <div className="weight-dropdown-wrapper">
                        <select className="weight-select">
                          <option value={product.weight}>{product.weight}</option>
                          <option value="100ml">100ml</option>
                          <option value="150ml">150ml</option>
                        </select>
                      </div>
                    </div>

                    <div className="rating">☆☆☆☆☆</div>
                  </div>

                  <div className="card-footer">
                    <div className="price-group">
                      <span className="price">${product.price.toFixed(2)}</span>
                      {product.oldPrice && <span className="old-price">${product.oldPrice.toFixed(2)}</span>}
                    </div>
                    <button className="cart-btn">Add to Cart 👜</button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Arrows */}
          <div ref={(node) => setPrevEl(node)} className="sec4-prev">←</div>
          <div ref={(node) => setNextEl(node)} className="sec4-next">→</div>
        </div>
      </div>
    </div>
  );
}

export default Section4;