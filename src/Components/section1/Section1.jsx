import React from 'react';
import './Section1.css'; 

function Section1() {
  return (
    <div className="sec1-container">

      {/* LEFT */}
      <div className="sec1-left">
        <span className="sec1-label">Spray</span>

        <h1 className="sec1-title">
          The Science Behind
          <br />
          Spray Dynamics
        </h1>

        <p className="sec1-desc">
          In agriculture, the use of spraying technology revolutionizes crop management.
          Farmers employ specialized equipment to disperse pesticides, fertilizers,
          or herbicides across fields.
        </p>

        <div className="sec1-btns">
          <button className="sec1-btn">Unisex Scent 🛍️</button>
          <button className="sec1-btn">Diamond scent 🛍️</button>
        </div>
      </div>

      {/* RIGHT */}
      <div className="sec1-right">

        <div className="sec1-image">
          <img src="/img/main.webp" className="sec1-mainimg" alt="perfume"/>
        </div>

        <div className="sec1-bottom">
          <p>
            This precise application method ensures targeted coverage,
            safeguarding crops from pests, promoting growth, and maximizing yields.
          </p>

          <button className="sec1-show">Show More</button>
        </div>

      </div>

    </div>
  );
}

export default Section1;