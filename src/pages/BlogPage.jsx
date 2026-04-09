import React from 'react'
import './BlogPage.css'

function BlogPage() {
  return (
    <div className='b-container'>
      <h1 className='news'>News</h1>

      {/* ONE PARENT BOX TO RULE THEM ALL */}
      <div className='news-grid'>
        
        {/* Card 1 */}
        <div className='b-card-wrapper'>
          <img src="/img/s95.webp" alt="" className='b-img' />
          <div className='b-card-body'>
            <p className='b-article-label'>article</p>
            <h3 className='b-title'>The Scented Haven</h3>
            <p className='b-des'>We understand that fragrances are subjective. So break the seal, open the cap, and try the perfume. If you do not absolutely love it....</p>
            <div className='b-footer'>
              <button className='b-btn'>Read More→</button>
              <p className='b-date'>November 16, 2023</p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className='b-card-wrapper'>
          <img src="/img/s92.webp" alt="" className='b-img' />
          <div className='b-card-body'>
            <p className='b-article-label'>article</p>
            <h3 className='b-title'>The Perfume Diaries</h3>
            <p className='b-des'>We understand that fragrances are subjective. So break the seal, open the cap, and try the perfume. If you do not absolutely love it....</p>
            <div className='b-footer'>
              <button className='b-btn'>Read More→</button>
              <p className='b-date'>November 16, 2023</p>
            </div>
          </div>
        </div>
        {/* Card 3 */}
        <div className='b-card-wrapper'>
          <img src="/img/s93.webp" alt="" className='b-img' />
          <div className='b-card-body'>
            <p className='b-article-label'>article</p>
            <h3 className='b-title'>Sentimental Surprises</h3>
            <p className='b-des'>We understand that fragrances are subjective. So break the seal, open the cap, and try the perfume. If you do not absolutely love it....</p>
            <div className='b-footer'>
              <button className='b-btn'>Read More→</button>
              <p className='b-date'>November 16, 2023</p>
            </div>
          </div>
        </div>
        {/* Card 4 */}
        <div className='b-card-wrapper'>
          <img src="/img/s94.webp" alt="" className='b-img' />
          <div className='b-card-body'>
            <p className='b-article-label'>article</p>
            <h3 className='b-title'>The Scent Scribe</h3>
            <p className='b-des'>We understand that fragrances are subjective. So break the seal, open the cap, and try the perfume. If you do not absolutely love it....</p>
            <div className='b-footer'>
              <button className='b-btn'>Read More→</button>
              <p className='b-date'>November 16, 2023</p>
            </div>
          </div>
        </div>
        {/* Card 5 */}
        <div className='b-card-wrapper'>
          <img src="/img/s91.webp" alt="" className='b-img' />
          <div className='b-card-body'>
            <p className='b-article-label'>article</p>
            <h3 className='b-title'>The Scented Haven</h3>
            <p className='b-des'>We understand that fragrances are subjective. So break the seal, open the cap, and try the perfume. If you do not absolutely love it....</p>
            <div className='b-footer'>
              <button className='b-btn'>Read More→</button>
              <p className='b-date'>November 16, 2023</p>
            </div>
          </div>
        </div>

      </div> 
    </div>
  );
}


export default BlogPage
