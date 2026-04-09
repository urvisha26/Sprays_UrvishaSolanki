import React from 'react'
import './Contact.css'

function Contact() {
  return (
    <div className="con-main-container">
      {/* Top Black Section */}
      <div className="con-black-section">
        <div className="con-content-wrapper">
          <div className="con-text-content">
            <h1 className="con-main-title">Contact</h1>
            <p className="con-description-text">
              the act or state of touching; a touching or meeting, as of two things or
              people. immediate proximity or association. an acquaintance,
              colleague, or relative through whom a person can gain access to
              information, favors, influential people, and the like.
            </p>
          </div>
          <div className="con-form-title-container">
            <h1 className="con-main-title con-form-title">Contact form</h1>
          </div>
        </div>
      </div>

      {/* White Section */}
      <div className="con-white-section">
        <div className="con-content-wrapper">
          {/* Left Side: Info */}
          
          <div className="con-contact-info-panel">
            {/* Wrap Call and Email so they stay together in the first column */}
            <div>
              <div className="con-info-group">
                <h4 className="con-info-heading">CALL US</h4>
                <p className="con-info-detail">+48 0021-32-12</p>
              </div>
              <div className="con-info-group">
                <h4 className="con-info-heading">EMAIL:</h4>
                <p className="con-info-detail">shop@company.com</p>
              </div>
            </div>

            {/* Address will now automatically move to the second column */}
            <div className="con-info-group">
              <h4 className="con-info-heading">ADDRESS:</h4>
              <p className="con-info-detail">1093 Marigold Lane, <br />
              Coral Way, Miami, <br />
              Florida, 33169</p>
            </div>
          </div>

          {/* Right Side: The Form */}
          <div className="con-contact-form-panel">
            <form className="con-contact-form">
              <div className="con-form-row">
                <div className="con-form-group">
                  <label>First name</label>
                  <input type="text" placeholder="First name" />
                </div>
                <div className="con-form-group">
                  <label>Last name</label>
                  <input type="text" placeholder="Last name" />
                </div>
              </div>
              
              <div className="con-form-row">
                <div className="con-form-group">
                  <label>Email</label>
                  <input type="email" placeholder="shop@company.com" />
                </div>
                <div className="con-form-group">
                  <label>Phone number</label>
                  <input type="tel" placeholder="Phone number" />
                </div>
              </div>

              <div className="con-form-group">
                <label>Description:</label>
                <textarea placeholder="How Can We Help?" rows="6"></textarea>
              </div>

              <button type="submit" className="con-submit-button">
                Send Message <span className="con-arrow">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
