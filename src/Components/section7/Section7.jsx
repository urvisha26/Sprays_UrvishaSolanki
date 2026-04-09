import React from 'react'
import './Section7.css'

function Section7() {
  return (
    <div>
        <div className="section-container-7">
           
            <div className="text-block-7 left-7">
                <h2 className="header-7">
                    Power, and Practicality<br />
                    <span className="sub-header-7">Manufacturing Processes</span>
                </h2>
                <p className="para-7">
                    Sprays, in their multifaceted forms, represent a diverse 
                    range of applications across industries, sciences, arts, 
                    and daily life.
                </p>
                <button className="action-btn-7">
                    Check More Products <span className="cart-icon-7">👜</span>
                </button>
            </div>

            
            <div className="visual-container-7">
                
                <img 
                src="/img/sec7.webp" 
                alt="Product" 
                className="main-img-7" 
                />
                
            </div>

        
            <div className="text-block-7 right-7">
                <h2 className="header-7">
                The Artistry of Atomization<br />
                <span className="sub-header-7">Diving into Spray</span>
                </h2>
                <p className="para-7">
                The Artistry of Atomization: Diving into Spray Techniques
                </p>
                <button className="action-btn-7">
                Check More Products <span className="cart-icon-7">👜</span>
                </button>
            </div>
        </div>
    </div>
  )
}

export default Section7
