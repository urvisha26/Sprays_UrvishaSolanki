import React from 'react'
import './Section5.css'

function Section5() {
  return (
    <div className="section5">

      {/* Card 1 */}
      <div className="card5 large5">
        <img
          src="/img/bg1.webp"
          alt=""
        />

        <div className="overlay5">
          <h2>Unisex</h2>
          <p className='sec5-text'>
            On an everyday level, household products <br /> such as air fresheners,
            cleaners, and <br /> personal care items often utilize spray...
          </p>

          <button className="btn5">
            Check More Products →
          </button>
        </div>
      </div>

      {/* Card 2 */}
      <div className="card5">
        <img
          src="/img/bg2.avif"
          alt=""
        />

        <div className="overlay5">
          <h2>Men</h2>
          <p className='sec5-text'>
            In agriculture, sprays are used to apply fertilizers,
            pesticides, and herbicides to crops...
          </p>

          <button className="btn5">
            Check More Products →
          </button>
        </div>
      </div>

      {/* Card 3 */}
      <div className="card5">
        <img
          src="/img/bg3.avif"
          alt=""
        />

        <div className="overlay5">
          <h2>Trending</h2>
          <p className='sec5-text'>
            Additionally, in the manufacturing sector, sprays are integral
            to cooling systems and lubrication...
          </p>

          <button className="btn5">
            Check More Products →
          </button>
        </div>
      </div>

    </div>
  )
}

export default Section5
