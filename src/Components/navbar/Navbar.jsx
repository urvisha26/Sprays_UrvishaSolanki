import React, { useState } from 'react'
import './Navbar.css'
import { Link } from "react-router-dom"

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="navbar">

      <div className="topbar">
        <div className="topbar-content">

          <div className="top-left">
            Monday - Friday 8:00 AM - 9:00 PM
          </div>

          <div className="top-right">

            {/* Language Dropdown */}
            <div className="dropdown-capsule">
              <input type="checkbox" id="lang-toggle" />
              <label htmlFor="lang-toggle" className="capsule">
                <img src="https://flagcdn.com/w20/gb.png" alt="en" />
                <span>English</span> ▾
              </label>
              <ul className="capsule-menu">
                <li className="active"><img src="https://flagcdn.com/w20/gb.png" alt="" /> English</li>
                <li><img src="https://flagcdn.com/w20/ar.png" alt="" /> العربية</li>
                <li><img src="https://flagcdn.com/w20/de.png" alt="" /> Deutsch</li>
                <li><img src="https://flagcdn.com/w20/es.png" alt="" /> Español</li>
              </ul>
            </div>

            {/* Currency Dropdown */}
            <div className="dropdown-capsule">
              <input type="checkbox" id="curr-toggle" />
              <label htmlFor="curr-toggle" className="capsule">
                <img src="https://flagcdn.com/w20/us.png" alt="usd" />
                <span>USD</span> ▾
              </label>
              <ul className="capsule-menu">
                <li><img src="https://flagcdn.com/w20/au.png" alt="" /> AUD $</li>
                <li><img src="https://flagcdn.com/w20/ca.png" alt="" /> CAD $</li>
                <li className="active"><img src="https://flagcdn.com/w20/us.png" alt="" /> USD $</li>
              </ul>
            </div>

            <a href="#">Faq</a>
            <a href="#">About Us</a>

          </div>
        </div>
      </div>

      <div className="main-nav">
        <div className="main-nav-content">

          <div className="logo-section">
            <img src="/img/logo.webp" alt="logo" />
            <div className="divider"></div>
          </div>

          {/* ✅ HAMBURGER */}
          <div 
            className={`hamburger ${menuOpen ? 'active' : ''}`} 
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          {/* ✅ MENU */}
          <ul className={`menu ${menuOpen ? 'active' : ''}`}>

            {/* ALL CATEGORIES */}
            <li className="dropdown">
              <input type="checkbox" id="mega-toggle" />
              <label htmlFor="mega-toggle" className="dropdown-label">
                All Categories ▾
              </label>

              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-column">
                    <h4>Universal Fragrances</h4>
                    <Link to="/cassili">Cassili Eau De Parfum</Link>
                    <Link to="/delina-rosee">Delina La Rosee Eau De Parfum</Link>
                    <Link to="/delina">Delina Eau De Parfum</Link>
                    <Link to="/pegasus">Pegasus Eau De Parfum</Link>
                    <Link to="/oriana">Oriana Eau De Parfum</Link>
                  </div>

                  <div className="mega-column">
                    <h4>Signature Perfumes</h4>
                    <Link to="/althair">Althair Eau De Parfum</Link>
                    <Link to="/carlisle">Carlisle Eau De Parfum</Link>
                    <Link to="/greenley">Greenley Eau De Parfum</Link>
                    <Link to="/herod">Herod Eau De Parfum</Link>
                  </div>

                  <div className="mega-column">
                    <h4>Unisex Perfume</h4>
                    <Link to="/arabic-air">Cologne Arabic Air</Link>
                    <Link to="/gripped-rose">Cologne Gripped Rose</Link>
                    <Link to="/sapphire-sea">Cologne Sapphire Sea</Link>
                    <Link to="/to-the-races">Cologne To The Races</Link>
                  </div>

                  <div className="mega-image">
                    <img src="/img/all-c.webp" alt="perfume product" />
                  </div>
                </div>
              </div>
            </li>

            {/* PAGES */}
            <li className="dropdown-small">
              <input type="checkbox" id="pages-toggle" />
              <label htmlFor="pages-toggle" className="dropdown-label">
                Pages ▾
              </label>
              <ul className="dropdown-menu">
                <li><Link to="/contact" className='blogL'>Contact</Link></li>
                <li>About us</li>
                <li>Faqs</li>
                <li>Privacy policy</li>
                <li>Shipping & Policy</li>
                <li>Terms & Conditions</li>
              </ul>
            </li>

            {/* COLLECTION */}
            <li className="dropdown-collection">
              <input type="checkbox" id="collection-toggle" />
              <label htmlFor="collection-toggle" className="dropdown-label">
                Collections ▾
              </label>
              <div className="collection-menu">
                <div className="collection-item">
                  <Link to="/Collection" className='blogL'><img src="/img/c1.jpg" alt="Signature Perfumes" /></Link>
                  <p>Signature Perfumes</p>
                </div>
                <div className="collection-item">
                  <img src="/img/c2.webp" alt="Unisex Perfume" />
                  <p>Unisex Perfume</p>
                </div>
                <div className="collection-item">
                  <img src="/img/c3.webp" alt="Men's Fragrances" />
                  <p>Men's Fragrances</p>
                </div>
                <div className="collection-item">
                  <img src="/img/c4.webp" alt="Universal Fragrances" />
                  <p>Universal Fragrances</p>
                </div>
              </div>
            </li>

            {/* BLOG */}
            <li className="dropdown-small">
              <input type="checkbox" id="blog-toggle" />
              <label htmlFor="blog-toggle" className="dropdown-label">
                Blog ▾
              </label>
              <ul className="dropdown-menu">
                <li><Link to="/BlogPage" className='blogL'>Blog page</Link></li>
                <li>Article page</li>
              </ul>
            </li>

          </ul>

          <div className="actions">
            <div className="icon-circle">
              <img src="/img/profile.png" alt="user" />
            </div>
            <div className="cart-pill">
              <img src="/img/shopping-cart.png" alt="cart" />
              <span>$20.00</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Navbar