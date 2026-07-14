import React, { useState } from 'react';
import cards from '../assets/DevineService/cards.png';
import tarotIcon from '../assets/DevineService/tarot.png';
import videoIcon from '../assets/DevineService/video.png';
import crystalIcon from '../assets/DevineService/crystal.png';

export default function DivineServices() {
  const [activeTab, setActiveTab] = useState('tarot');

  return (
    <section id="services" className="services-wrapper py-5 my-3 my-md-5">
      <div className="container px-3 px-md-4">
        <div className="row align-items-center g-4 g-lg-5">
          
          <div className="col-12 col-lg-5">
            <span className="text-rust d-block mb-2 figma-section-tag">
              Divine Services
            </span>
            <h2 className="figma-main-headline mb-4">
              What We Offer to <br className="d-none d-md-block" />Illuminate Your Journey
            </h2>
            
            <div className="d-flex flex-column gap-2 mt-4">
              <div 
                onClick={() => setActiveTab('tarot')} 
                className={`p-3 d-flex align-items-center  service-tab rounded-2 ${activeTab === 'tarot' ? 'active' : ''}`}
              >
                <img src={tarotIcon} alt="Icon" width="20" height="20" style={{ filter: activeTab === 'tarot' ? 'brightness(0) invert(1)' : 'none' }} />
                <span className="fw-medium small tracking-wide">Tarot Spread Reading</span>
              </div>
              {activeTab === 'tarot' && (
                <div className="p-4 service-desc-box rounded-2 shadow-sm my-2 animate-fade-in">
                  Welcome to [Your Name]'s Tarot Sanctuary - a sacred space for those seeking guidance, purpose, and healing through the ancient wisdom of tarot.
                </div>
              )}

              <div 
                onClick={() => setActiveTab('video')} 
                className={`p-3 d-flex align-items-center gap-3 service-tab rounded-2 ${activeTab === 'video' ? 'active' : ''}`}
              >
                <img src={videoIcon} alt="Icon" width="20" height="20" style={{ filter: activeTab === 'video' ? 'brightness(0) invert(1)' : 'none' }} />
                <span className="fw-medium small tracking-wide">Video Consultation</span>
              </div>
              {activeTab === 'video' && (
                <div className="p-4 service-desc-box rounded-2 shadow-sm my-2 animate-fade-in">
                  Experience personal, face-to-face live stream structural cosmic pathing assessments providing comprehensive clarity instantly.
                </div>
              )}

              <div 
                onClick={() => setActiveTab('crystal')} 
                className={`p-3 d-flex align-items-center gap-3 service-tab rounded-2 ${activeTab === 'crystal' ? 'active' : ''}`}
              >
                <img src={crystalIcon} alt="Icon" width="20" height="20" style={{ filter: activeTab === 'crystal' ? 'brightness(0) invert(1)' : 'none' }} />
                <span className="fw-medium small tracking-wide">Crystal Guidance</span>
              </div>
              {activeTab === 'crystal' && (
                <div className="p-4 service-desc-box rounded-2 shadow-sm my-2 animate-fade-in">
                  Identify custom mineral properties and gemstone resonance layout mapping to properly realign domestic working spaces.
                </div>
              )}
            </div>
          </div>
          
          <div className="col-12 col-lg-7 text-center mt-4 mt-lg-0">
            <img src={cards} alt="Tarot Fan Graphic Layout" className="img-fluid cards-image" />
          </div>

        </div>
      </div>
    </section>
  );
}