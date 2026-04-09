import React, { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import './section6.css';

function Section6() {
  const [swiperReady, setSwiperReady] = useState(false);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    setSwiperReady(true); // enable after refs mount
  }, []);

  const PRODUCTS = [
    { id: 1, name: "Valaya Eau De Parfum", price: 20.0, oldPrice: null, img: "/img/p1.webp", weight: "60ml", brand: "Swiss", discount: null },
    { id: 2, name: "Oriana Eau De Parfum", price: 20.0, oldPrice: 25.0, img: "/img/p2.webp", weight: "90ml", brand: "Swiss", discount: "20%" },
    { id: 3, name: "Delina La Rosee Eau", price: 20.0, oldPrice: 25.0, img: "/img/p3.webp", weight: "60ml", brand: "Swiss", discount: "20%" },
  ];

  return (
    <div className="sec6-outer">
      <div className="sec6-container">
        {/* LEFT */}
        <div className="sec6-left">
          <h1 className="sec6-main-title">Unique perfumes for women and men</h1>
          <p className="sec6-subtext">
            The applications of sprays span a wide spectrum, catering to industrial, artistic, medicinal, and everyday needs.
          </p>
          <div className="sec6-btn-group">
            <button className="sec6-outline">Unisex</button>
            <button className="sec6-outline">Men</button>
          </div>
          <button className="sec6-black-btn">Check More Products →</button>
        </div>

        {/* RIGHT */}
        <div className="sec6-right">
          {swiperReady && (
            // Inside your Swiper component in Section6.js
            <Swiper
              modules={[Navigation]}
              spaceBetween={20}
              slidesPerView={2} // Default: 2 slides
              loop={true}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }}
              onSwiper={(swiper) => {
                // Ensure navigation buttons connect to refs correctly
                setTimeout(() => {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                  swiper.navigation.destroy();
                  swiper.navigation.init();
                  swiper.navigation.update();
                });
              }}
              breakpoints={{
                // Under 480px, 2 slides will be too small to read, so we use 1.2 to show a "peek" of the next one
                0: { slidesPerView: 1.2, spaceBetween: 10 }, 
                // From 481px and up (including iPad Mini 768px), we force exactly 2
                481: { slidesPerView: 2, spaceBetween: 15 },
                1024: { slidesPerView: 2, spaceBetween: 25 },
              }}
              observer={true}
              observeParents={true}
              className="mySwiper"
            >
              {PRODUCTS.map((p) => (
                <SwiperSlide key={p.id}>
                  <div className="sec6-card">
                    {p.discount && <div className="sec6-badge">{p.discount}</div>}
                    <div className="sec6-actions">
                      <button className="sec6-action">♡</button>
                      <button className="sec6-action">⇄</button>
                      <button className="sec6-action">👁</button>
                    </div>
                    <div className="sec6-img"><img src={p.img} alt={p.name} /></div>
                    <span className="sec6-brand">{p.brand}</span>
                    <h3 className="sec6-title">{p.name}</h3>
                    <div className="sec6-weight">
                      <span>Weight:</span>
                      <div className="sec6-select">
                        <select><option>{p.weight}</option></select>
                      </div>
                    </div>
                    <div className="sec6-rating">☆☆☆☆☆</div>
                    <div className="sec6-footer">
                      <div>
                        <div className="sec6-price">${p.price.toFixed(2)}</div>
                        {p.oldPrice && <div className="sec6-old">${p.oldPrice.toFixed(2)}</div>}
                      </div>
                      <button className="sec6-cart">Add to Cart 👜</button>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
          {/* NAV BUTTONS */}
          <button ref={prevRef} className="sec6-nav sec6-prev">←</button>
          <button ref={nextRef} className="sec6-nav sec6-next">→</button>
        </div>
      </div>
    </div>
  );
}

export default Section6;