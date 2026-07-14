import React from 'react';
import card from '../assets/AboutCards/card.png';
import health from '../assets/AboutCards/health.png';
import growth from '../assets/AboutCards/growth.png';
import love from '../assets/AboutCards/love.png';
import career from '../assets/AboutCards/career.png';

export default function AboutSection() {
  return (
    <section id="about" className="about-wrapper py-5 my-3 my-md-5">
      <div className="container px-3 px-md-4">
        
        <div className="text-center mb-5">
          <span className="text-muted small text-uppercase tracking-widest font-serif d-block mb-2 fst-italic" style={{ fontSize: '0.8rem' }}>
            About Cards
          </span>
          <h2 className="display-5 font-serif fw-normal text-dark" style={{ fontSize: '2.5rem' }}>
            Unfolds the Mysteries of the Universe
          </h2>
        </div>

        <div className="row align-items-center g-4 pt-2">
          
          {/* Left Column Container */}
          <div className="col-12 col-md-6 col-lg-4 order-2 order-lg-1">
            <div className="d-flex flex-column gap-4 gap-md-5">
              <div className="d-flex gap-3 flex-column flex-md-row text-center text-md-start align-items-center align-items-md-start">
                <img src={health} alt="Health" width="26" height="26" className="mt-1" />
                <div>
                  <h4 className="fw-semibold font-serif h5 text-dark mb-2">Health</h4>
                  <p className="text-muted small lh-base mb-0">
                    Cards may guide you toward balance, healing, and actions that promote holistic wellness. Understand what your body and spirit need to thrive.
                  </p>
                </div>
              </div>
              <div className="d-flex gap-3 flex-column flex-md-row text-center text-md-start align-items-center align-items-md-start">
                <img src={growth} alt="Personal Growth" width="26" height="26" className="mt-1" />
                <div>
                  <h4 className="fw-semibold font-serif h5 text-dark mb-2">Personal Growth</h4>
                  <p className="text-muted small lh-base mb-0">
                    Whether you're seeking confidence, resilience, or inner clarity, the cards can illuminate your path toward becoming your highest self.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Central Frame Card Graphic (Stacks on top on mobile screens) */}
          <div className="col-12 col-lg-4 text-center order-1 order-lg-2 my-4 my-lg-0 px-4">
            <img 
              src={card} 
              alt="The Sun Symmetrical Deck Focal Piece" 
              className="img-fluid about-center-img" 
              style={{ maxHeight: '390px', width: 'auto', objectFit: 'contain' }} 
            />
          </div>

          {/* Right Column Container */}
          <div className="col-12 col-md-6 col-lg-4 order-3">
            <div className="d-flex flex-column gap-4 gap-md-5">
              <div className="d-flex gap-3 flex-column flex-md-row text-center text-md-start align-items-center align-items-md-start">
                <img src={love} alt="Love Life" width="26" height="26" className="mt-1" />
                <div>
                  <h4 className="fw-semibold font-serif h5 text-dark mb-2">Love Life</h4>
                  <p className="text-muted small lh-base mb-0">
                    Gain clarity on emotional connections, future possibilities, and the intentions of those around you—whether you're single, dating, or in a relationship.
                  </p>
                </div>
              </div>
              <div className="d-flex gap-3 flex-column flex-md-row text-center text-md-start align-items-center align-items-md-start">
                <img src={career} alt="Career" width="26" height="26" className="mt-1" />
                <div>
                  <h4 className="fw-semibold font-serif h5 text-dark mb-2">Career</h4>
                  <p className="text-muted small lh-base mb-0">
                    The cards may reveal new opportunities, challenges, and how to align your work with your passion and purpose.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}