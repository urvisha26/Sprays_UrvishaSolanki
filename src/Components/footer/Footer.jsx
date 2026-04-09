import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className='footer'>
        <div className='f-container'>
            <div className='f-col'>
                <h2 className='footer-logo-text'>Sprays</h2>
                <p className='f-text'>Precision sprayers ensure targeted application, minimizing environmental impact while maximizing crop yield and health. Furthermore, irrigation systems utilize  sprays to distribute water efficiently.</p>
            </div>
            
            <div className='f-col'>
                <h3>Navigation :</h3>
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Catalog</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </div>

            <div className='f-col'>
                <h3>About us:</h3>
                <ul>
                    <li><a href="#">Contact</a></li>
                    <li><a href="#">About us</a></li>
                    <li><a href="#">Faqs</a></li>
                    <li><a href="#">privacy policy</a></li>
                    <li><a href="#">Shipping & Policy</a></li>
                    <li><a href="#">Terms & Conditions</a></li>
                </ul>
            </div>

            <div className='f-col'>
                <h3>Share:</h3>
                <div className='f-icon'>
                    <span><img src="/img/youtube.png" alt="YT" /></span>
                    <span><img src="/img/social.png" alt="FB" /></span>
                    <span><img src="/img/instagram.png" alt="IG" /></span>
                    <span><img src="/img/twitter.png" alt="X" /></span>
                </div>
            </div>
        </div>

        <div className='f-bottom'>
            <p>© 2026, Sprays WorkDo, Powered by WorkDo.io</p>
        </div>
    </footer>
  )
}

export default Footer