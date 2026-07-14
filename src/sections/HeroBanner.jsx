import React from 'react';
import women from '../assets/Home/women.png';
import play from '../assets/Home/play.png';

export default function HeroBanner() {
  return (
    <div className="container-fluid figma-container py-4 py-lg-5 w-100">
      <div className="row align-items-center flex-column-reverse flex-lg-row w-100 m-0">
        
        <div className="col-12 col-lg-6 text-start p-0 mt-4 mt-lg-0">
          <h1 className="hero-title mb-3">
            Step Into the Mystical - <br />
            <span className="discover-italic">Discover</span> What the Tarot Reveals
          </h1>
          <p className="hero-desc my-4">
            Welcome to [Your Name]'s Tarot Sanctuary - a sacred space for those seeking guidance, purpose, and healing through the ancient wisdom of tarot.
          </p>
          
          <div className="d-flex align-items-center justify-content-start gap-4 mt-4 pt-2">
            <button 
              className="btn btn-figma-primary shadow-sm"
              onClick={() => window.location.href='#bookings'}
            >
              Book A Slot
            </button>
            <a href="#about" className="watch-link d-flex align-items-center gap-2">
              <img src={play} alt="Play Action" width="22" height="22" /> Watch Now
            </a>
          </div>
        </div>
        
        <div className="col-12 col-lg-6 text-center text-lg-end p-0">
          <img 
            src={women} 
            alt="Tarot Illustration Canvas" 
            className="img-fluid blended-portrait" 
          />
        </div>

      </div>
    </div>
  );
}