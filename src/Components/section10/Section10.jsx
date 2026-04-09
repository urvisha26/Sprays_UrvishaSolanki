import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import './Section10.css';

function Section10() {

  const testimonials = [
    {
      id: 1,
      img: "/img/s101.avif",
      title: "Excellent!",
      text: "from cooling systems in industrial machinery to lubrication processes and the creation of various products. They are integral in the production of items ranging from...",
      name: "Isabel Hanson",
      role: "SEO Manager"
    },
    {
      id: 2,
      img: "/img/s102.avif",
      title: "Great Products !!",
      text: "Sprays also facilitate cooling systems in industries dealing with high-temperature processes, effectively dissipating heat through atomized droplets.",
      name: "Ewan Sharpe",
      role: "Developer"
    },
    {
      id: 3,
      img: "/img/s101.avif",
      title: "Highly Recommend!",
      text: "The applications of sprays span a wide spectrum, catering to industrial, artistic, medicinal, and everyday needs. Truly versatile products.",
      name: "Alex Reed",
      role: "Designer"
    }
  ];

  return (
    <div className="container-10">
      <h2 className="main-title-10">Testimonials</h2>

      <div className="slider-outer-10">
        <Swiper
          modules={[Navigation]}
          spaceBetween={20} // Reduced space for better fit
          slidesPerView={2} // Base setting
          loop={true}
          navigation={{
            prevEl: '.prev-10',
            nextEl: '.next-10',
          }}
          breakpoints={{
            0: { slidesPerView: 1 },    // Only 1 slide on tiny phones
            600: { slidesPerView: 2 },  // 2 slides for everything else
            1024: { slidesPerView: 2 },
          }}
          // Crucial for responsive recalculation
          observer={true}
          observeParents={true}
          className="swiper-10"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="card-10">
                <div className="img-box-10">
                  <img src={item.img} alt="user" className="product-img-10" />
                </div>

                <div className="info-box-10">
                  <div className="rating-row-10">
                    <h3 className="card-heading-10">{item.title}</h3>
                    <span className="stars-10">
                      ★★★★★ <span className="score-10">4.5 / 5.0</span>
                    </span>
                  </div>

                  <p className="feedback-text-10">{item.text}</p>

                  <p className="user-name-10">
                    {item.name}, <span className="user-role-10">{item.role}</span>
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* NAV BUTTONS */}
        <button className="nav-arrow-10 prev-10">←</button>
        <button className="nav-arrow-10 next-10">→</button>
      </div>
    </div>
  );
}

export default Section10;