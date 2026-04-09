import React, { useState } from 'react'
import './Section2.css'
import { Swiper, SwiperSlide } from 'swiper/react'
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from 'swiper/modules';

function Section2() {
  // States to hold the navigation elements
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);

  const perfumes = [
    { tag: "20%", brand: "Rihanna", name: "Pegasus Eau De Parfum", weight: "60ml", rating: "★★☆☆☆", price: "$20.00", old: "$25.00", img: "/img/sp1.webp" },
    { tag: "New", brand: "Rihanna", name: "Herod Eau De Parfum", weight: "80ml", rating: "☆☆☆☆☆", price: "$10.00", old: "", img: "/img/sp2.webp" },
    { tag: "20%", brand: "Rihanna", name: "Greenley Eau De Parfum", weight: "50ml", rating: "★★★☆☆", price: "$20.00", old: "$25.00", img: "/img/sp3.webp" },
    { tag: "New", brand: "Rihanna", name: "Carlisle Eau De Parfum", weight: "60ml", rating: "☆☆☆☆☆", price: "$25.00", old: "", img: "/img/sp4.webp" },
    { tag: "20%", brand: "Rihanna", name: "Althair Eau De Parfum", weight: "75ml", rating: "☆☆☆☆☆", price: "$20.00", old: "$25.00", img: "/img/sp5.webp" },
    { tag: "New", brand: "Rihanna", name: "Oajan Eau De Parfum", weight: "50ml", rating: "★★★★☆", price: "$22.00", old: "$28.00", img: "/img/sp1.webp" },
    { tag: "20%", brand: "Rihanna", name: "Layton Eau De Parfum", weight: "100ml", rating: "★★★★★", price: "$30.00", old: "$35.00", img: "/img/sp2.webp" },
    { tag: "New", brand: "Rihanna", name: "Percival Eau De Parfum", weight: "90ml", rating: "★★★☆☆", price: "$26.00", old: "", img: "/img/sp3.webp" },
    { tag: "20%", brand: "Rihanna", name: "Delina Eau De Parfum", weight: "70ml", rating: "★★★★☆", price: "$24.00", old: "$29.00", img: "/img/sp4.webp" },
    { tag: "New", brand: "Rihanna", name: "Kalan Eau De Parfum", weight: "65ml", rating: "★★★☆☆", price: "$23.00", old: "", img: "/img/sp5.webp" }
  ]

  return (
    <div className="sec2-wrapper">
      <h2 className="sec2-heading">
        Transforming Surfaces with Spray Mastery
      </h2>

      <div className="sec2-container" style={{ position: 'relative' }}>
        <Swiper
          modules={[Navigation]}
          spaceBetween={25}
          slidesPerView={1.2}      /* Default for mobile: 1 full + 1 peek */
          centeredSlides={true}    /* Centers the main slides */
          navigation={{
            prevEl,
            nextEl,
          }}
          loop={true}
          grabCursor={true}
          speed={600}
          breakpoints={{
            768: {
              slidesPerView: 2.5,  /* Tablet: 2 full + 2 halves */
            },
            1024: {
              slidesPerView: 3.5,  /* Small Desktop: 3 full + 2 halves */
            },
            1400: {
              slidesPerView: 4.5,  /* Large Desktop: 4 full + 2 halves */
            }
          }}
          className="sec2-swiper"
        >
          {perfumes.map((item, index) => (
            <SwiperSlide key={index} className="sec2-swiper-slide">
              <div className="sec2-card">
                <div className="sec2-tag">{item.tag}</div>

                <div className="sec2-icons">
                  <span>♡</span>
                  <span>⇄</span>
                  <span>👁</span>
                </div>

                <div className="sec2-imgbox">
                  <img src={item.img} alt="perfume" />
                </div>

                <p className="sec2-brand">{item.brand}</p>
                <h3 className="sec2-title">{item.name}</h3>

                <div className="sec2-weight">
                  <span>Weight:</span>
                  <select>
                    <option>{item.weight}</option>
                    <option>50ml</option>
                    <option>75ml</option>
                    <option>100ml</option>
                  </select>
                </div>

                <div className="sec2-rating">
                  {item.rating}
                </div>

                <div className="sec2-bottom">
                  <div className="sec2-price">
                    <span className="sec2-price-new">{item.price}</span>
                    <span className="sec2-price-old">{item.old}</span>
                  </div>

                  <button className="sec2-cart">
                    Add to Cart 🛒
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Arrows positioned outside/above the half cards */}
        <div ref={(node) => setPrevEl(node)} className="sec2-prev">❮</div>
        <div ref={(node) => setNextEl(node)} className="sec2-next">❯</div>
      </div>
    </div>
  )
}

export default Section2