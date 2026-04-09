import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
// Import required modules
import { Navigation } from 'swiper/modules';

import './Section9.css';

function Section9() {
  return (
    <div className="sec9-section-wrapper">
      <div className="sec9-header-box">
        <h2 className="sec9-main-title">Revolutionizing Innovation and Practicality</h2>
        <p className="sec9-sub-text">
          From creating backgrounds in mixed media artworks to achieving unique patterns in 
          abstract paintings, sprays offer a modern twist to artistic expression.
        </p>
      </div>

      <div className="sec9-swiper-container">
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}

          navigation={{
            nextEl: '.sec9-next',
            prevEl: '.sec9-prev',
          }}

          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }}

          observer={true}
          observeParents={true}
          watchOverflow={true}
          updateOnWindowResize={true}

          className="sec9-mySwiper"
        >
          {/* Card 1 */}
          <SwiperSlide className="sec9-swiper-slide">
            <div className="sec9-card">
              <img src="/img/s91.webp" alt="img" className="sec9-card-img" />
              <div className="sec9-card-content">
                <span className="sec9-label">Article</span>
                <h3 className="sec9-card-title">Aromatics Anonymous</h3>
                <p className="sec9-card-desc">We understand that fragrances are subjective. So break the seal, open the cap, and try the perfume...</p>
                <div className="sec9-card-footer">
                  <button className="sec9-read-btn">Read More &rarr;</button>
                  <span className="sec9-date">November 16, 2023</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Card 2 */}
          <SwiperSlide className="sec9-swiper-slide">
            <div className="sec9-card">
              <img src="/img/s92.webp" alt="img" className="sec9-card-img" />
              <div className="sec9-card-content">
                <span className="sec9-label">Article</span>
                <h3 className="sec9-card-title">The Perfume Diaries</h3>
                <p className="sec9-card-desc">Fragrance microcapsule pigment is an encapsulated fragrance produced by micro-encapsulation...</p>
                <div className="sec9-card-footer">
                  <button className="sec9-read-btn">Read More &rarr;</button>
                  <span className="sec9-date">November 16, 2023</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Card 3 */}
          <SwiperSlide className="sec9-swiper-slide">
            <div className="sec9-card">
              <img src="/img/s93.webp" alt="img" className="sec9-card-img" />
              <div className="sec9-card-content">
                <span className="sec9-label">Article</span>
                <h3 className="sec9-card-title">Sentimental Surprises</h3>
                <p className="sec9-card-desc">Aromatic microcapsule slowly releases a subtle fragrance, removing odor, relieving stress, and offering...</p>
                <div className="sec9-card-footer">
                  <button className="sec9-read-btn">Read More &rarr;</button>
                  <span className="sec9-date">November 16, 2023</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Card 4 */}
          <SwiperSlide className="sec9-swiper-slide">
            <div className="sec9-card">
              <img src="/img/s94.webp" alt="img" className="sec9-card-img" />
              <div className="sec9-card-content">
                <span className="sec9-label">Article</span>
                <h3 className="sec9-card-title">The Scent Scribe</h3>
                <p className="sec9-card-desc">Thermal resistance: If high temperature needs to be applied, less than 10 minutes at 230°C is recommended...</p>
                <div className="sec9-card-footer">
                  <button className="sec9-read-btn">Read More &rarr;</button>
                  <span className="sec9-date">November 16, 2023</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Card 5 */}
          <SwiperSlide className="sec9-swiper-slide">
            <div className="sec9-card">
              <img src="/img/s91.webp" alt="img" className="sec9-card-img" />
              <div className="sec9-card-content">
                <span className="sec9-label">Article</span>
                <h3 className="sec9-card-title">Essence of Innovation</h3>
                <p className="sec9-card-desc">Discover how modern chemistry is reshaping the way we experience traditional scents in daily life...</p>
                <div className="sec9-card-footer">
                  <button className="sec9-read-btn">Read More &rarr;</button>
                  <span className="sec9-date">December 01, 2023</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Card 6 */}
          <SwiperSlide className="sec9-swiper-slide">
            <div className="sec9-card">
              <img src="/img/s92.webp" alt="img" className="sec9-card-img" />
              <div className="sec9-card-content">
                <span className="sec9-label">Article</span>
                <h3 className="sec9-card-title">Mist & Mystery</h3>
                <p className="sec9-card-desc">An deep dive into the historical significance of aromatic sprays in ancient rituals and medicine...</p>
                <div className="sec9-card-footer">
                  <button className="sec9-read-btn">Read More &rarr;</button>
                  <span className="sec9-date">December 05, 2023</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Card 7 */}
          <SwiperSlide className="sec9-swiper-slide">
            <div className="sec9-card">
              <img src="/img/s93.webp" alt="img" className="sec9-card-img" />
              <div className="sec9-card-content">
                <span className="sec9-label">Article</span>
                <h3 className="sec9-card-title">The Spritz Standard</h3>
                <p className="sec9-card-desc">What makes a premium spray? We look at nozzle technology and liquid consistency for the perfect mist...</p>
                <div className="sec9-card-footer">
                  <button className="sec9-read-btn">Read More &rarr;</button>
                  <span className="sec9-date">December 10, 2023</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Card 8 */}
          <SwiperSlide className="sec9-swiper-slide">
            <div className="sec9-card">
              <img src="/img/s94.webp" alt="img" className="sec9-card-img" />
              <div className="sec9-card-content">
                <span className="sec9-label">Article</span>
                <h3 className="sec9-card-title">Future Fragrances</h3>
                <p className="sec9-card-desc">Sustainable packaging and eco-friendly propellants are the next frontier for the spray industry...</p>
                <div className="sec9-card-footer">
                  <button className="sec9-read-btn">Read More &rarr;</button>
                  <span className="sec9-date">December 15, 2023</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

        </Swiper>

        {/* CUSTOM NAVIGATION BUTTONS */}
        <div className="sec9-prev">&#10094;</div>
        <div className="sec9-next">&#10095;</div>
      </div>
    </div>
  );
}

export default Section9;