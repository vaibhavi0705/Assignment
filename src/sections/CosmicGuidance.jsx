import React from 'react';

export default function CosmicGuidance() {
  const packages = Array(5).fill({
    title: "Audio - 1 Question Reading",
    price: "₹555",
    meta: "Format: Audio Answer sent via WhatsApp\nWaiting Period: 1 Week\nReading Style: 4-Card Tarot Spread",
    includes: [
      "Audio response to your 1 question, sent directly to your WhatsApp",
      "Clear, focused insights tailored to your question",
      "No crystal guidance provided"
    ]
  });

  return (
    <section id="bookings" className="py-4 my-3 my-md-5">
      <div className="guidance-outer-wrap py-5 px-2 px-sm-3 px-md-5">
        <div className="container-fluid">
          
          <div className="text-center mb-5">
            <span className="text-rust d-block mb-2 figma-section-tag">
              Personalized Cosmic Guidance
            </span>
            <h2 className="figma-main-headline">
              Discover an Affordable Package
            </h2>
          </div>
          
          
          <div className="row flex-nowrap overflow-auto hide-scrollbar g-3 g-md-4 pb-4 px-2">
            {packages.map((pkg, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-md-4 col-lg-3" style={{ minWidth: '280px' }}>
                <div className="cosmic-card p-4 d-flex flex-column justify-content-between text-start">
                  <div>
                    <h6 className="text-uppercase tracking-wider text-gold fw-semibold mb-1" style={{ fontSize: '0.75rem' }}>
                      {pkg.title}
                    </h6>
                    <h2 className="font-serif my-3 text-white fw-normal tracking-wide" style={{ fontSize: '2rem' }}>
                      {pkg.price}
                    </h2>
                    <hr className="border-gold opacity-25 my-3" />
                    <p className="small text-white-50 lh-base mb-3" style={{ whiteSpace: 'pre-line', fontSize: '0.825rem' }}>
                      {pkg.meta}
                    </p>
                    <hr className="border-gold opacity-25 my-3" />
                    <h6 className="text-uppercase text-gold fw-bold mb-2 tracking-wide" style={{ fontSize: '0.7rem' }}>
                      Package Includes:
                    </h6>
                    <ul className="list-unstyled small text-white-50 lh-sm p-0 m-0">
                      {pkg.includes.map((inc, i) => (
                        <li key={i} className="mb-2 d-flex align-items-start gap-2" style={{ fontSize: '0.8rem' }}>
                          <span className="text-gold">✨</span> <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className="btn btn-outline-light rounded-0 w-100 py-2 mt-4 btn-sm border-gold text-gold tracking-widest fw-semibold small bg-transparent">
                    BOOK SLOT
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}