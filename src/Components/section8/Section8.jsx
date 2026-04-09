import React from 'react'
import './Section8.css'

function Section8() {
  return (
    <div className="newsletter-section-8">
      <div className="inner-wrapper-8">
        <h1 className="hero-text-8">
          Subscribe newsletter and <br />
          get -20% off
        </h1>
        
        <p className="summary-text-8">
          Sprays play a crucial role in manufacturing, from cooling systems in 
          industrial machinery to lubrication processes and the creation of various products.
        </p>

        <form className="form-group-8" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter email address..." 
            className="input-field-8" 
            required 
          />
          <button type="submit" className="circle-btn-8">
            <span className="arrow-8">→</span>
          </button>
        </form>
      </div>
    </div>
  )
}

export default Section8
