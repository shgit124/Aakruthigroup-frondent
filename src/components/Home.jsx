import React from 'react'
import './Home.css'

function Home() {
  return (
    <>
      {/* Hero */}
      <section id="home" className="hero-section">
        <div className="hero-overlay">
          <div className="container">
            <div className="hero-content">

              <span className="hero-tag" style={{color:" #B59A62"}}>
                BUILDERS & DEVELOPERS • BENGALURU
              </span>

              <h1 >
                Aakruthi Group
                <span style={{color:" #B59A62"}}>Enriching Humanity</span>
              </h1>

              <p>
                Crafting enduring, Vastu-compliant residential landmarks
                across South Bengaluru and Electronic City — where green
                courtyards, natural ventilation, and honest engineering
                turn houses into thriving communities.
              </p>

              <div className="hero-buttons" >
                <a href="#features" className="main-btn" >
                  Explore Features & Projects <span> →</span>
                </a>

                <a href="#about" className="outline-btn">
                  About Aakruthi Group 
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-section">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-3 col-6 stat-item">
              <h2>4+</h2>
              <p>Aristo Enclaves</p>
              <small>Signature Portfolio</small>
            </div>

            <div className="col-md-3 col-6 stat-item">
              <h2>100%</h2>
              <p>Vastu-Compliant</p>
              <small>Planning Ethos</small>
            </div>

            <div className="col-md-3 col-6 stat-item">
              <h2>EC</h2>
              <p>Electronic City</p>
              <small>Core Footprint</small>
            </div>

            <div className="col-md-3 col-6 stat-item">
              <h2>6+</h2>
              <p>Approved Banks</p>
              <small>Financial Trust</small>
            </div>

          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="portfolio-section" id="features">
        <div className="container">

          <div className="section-heading">
            <span>OUR PORTFOLIO</span>
            <h2>Signature Developments by Aakruthi Group</h2>
            <a href="#about" className="text-link">
              View Builder Legacy →
            </a>
          </div>

          <div className="row g-4">

            <div className="col-lg-6">
              <div className="project-card">
                <img
                  src="https://aakruthi-group.vercel.app/assets/exterior-corner-day-C-Ct9L21.jpg"
                  alt="Aristo Marvel"
                />

                <div className="project-content">
                  <span className="project-label">FEATURED FLAGSHIP</span>
                  <h3>Aristo Marvel</h3>
                  <p className="project-location">
                    Neeladri Layout, Electronic City Phase - 1
                  </p>
                  <p>
                    Aakruthi Group’s signature courtyard community featuring
                    A & B Wings, an open-air swimming pool, independent
                    clubhouse, and Vastu-compliant residences.
                  </p>
                  <h6>2 & 3 BHK • 6 Storeys + Rooftop Deck</h6>
                  <a href="#homeview" className="project-btn">Explore →</a>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="project-card">
                <div className="project-content">
                  <span className="project-label">DELIVERED LANDMARK</span>
                  <h3>Aristo Nova</h3>
                  <p className="project-location">
                    Electronic City Vicinity, Bengaluru
                  </p>
                  <p>
                    Contemporary residential enclave celebrated for
                    functional layouts, natural light, and lasting
                    community value.
                  </p>
                  <h6>Residential Apartments</h6>
                  <a href="#contact" className="project-btn">Enquire →</a>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="project-card">
                <div className="project-content">
                  <span className="project-label">DELIVERED LANDMARK</span>
                  <h3>Aristo Palms</h3>
                  <p className="project-location">
                    Electronic City Vicinity, Bengaluru
                  </p>
                  <p>
                    Serene, green-lined residences designed for
                    multi-generational comfort with strong connectivity
                    to IT corridors.
                  </p>
                  <h6>Residential Apartments</h6>
                  <a href="#contact" className="project-btn">Enquire →</a>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="project-card">
                <div className="project-content">
                  <span className="project-label">DELIVERED LANDMARK</span>
                  <h3>Aristo Pearl</h3>
                  <p className="project-location">
                    Electronic City Vicinity, Bengaluru
                  </p>
                  <p>
                    Thoughtfully crafted urban homes reflecting Aakruthi
                    Group’s commitment to Vastu harmony and enduring quality.
                  </p>
                  <h6>Residential Apartments</h6>
                  <a href="#contact" className="project-btn">Enquire →</a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="architecture-section" id="homeview">
        <div className="container">

          <div className="section-heading">
            <span>ARCHITECTURAL CRAFTSMANSHIP</span>
            <h2>How Aakruthi Designs for Light, Air & Community</h2>
            <p>
              Previewed through our flagship courtyard enclave,
              Aristo Marvel in Electronic City Phase - 1.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-lg-6">
              <div className="architecture-card">
                <img
                  src="https://aakruthi-group.vercel.app/assets/exterior-corner-day-C-Ct9L21.jpg"
                  alt="Aakruthi facade design"
                />
                <div className="architecture-content">
                  <span>DAY VIEW</span>
                  <h3>Low-Rise Courtyard Architecture</h3>
                  <p>
                    6-storeyed proportions with warm timber-soffit
                    rooftop terraces, privacy louvers, and green-lined
                    periphery roads.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="architecture-card">
                <img
                  src="https://aakruthi-group.vercel.app/assets/courtyard-aerial-day-BxjFpf88.jpg"
                  alt="Landscaped courtyard"
                />
                <div className="architecture-content">
                  <span>DAY VIEW</span>
                  <h3>Vehicle-Free Central Courtyards</h3>
                  <p>
                    Every block opens onto lush central lawns,
                    children’s play zones, cobblestone jogging tracks,
                    and leisure pools.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Advantage */}
      <section className="advantage-section" id="about">
        <div className="container">

          <div className="section-heading">
            <span>THE AAKRUTHI ADVANTAGE</span>
            <h2>Built Around Integrity, Light & Lasting Value</h2>
            <p>
              Every Aakruthi Group project pairs experienced architectural
              partners with rigorous structural engineering, Vastu science,
              and bank-vetted documentation.
            </p>
          </div>

          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <img
                src="https://aakruthi-group.vercel.app/assets/pool-day-CuXoI6L0.jpg"
                alt="Aakruthi community swimming pool"
                className="advantage-image"
              />
            </div>

            <div className="col-lg-6">

              <div className="advantage-item">
                <h4>Courtyard-Centric Masterplanning</h4>
                <p>
                  Rather than crowding plots with concrete, Aakruthi Group
                  designs inward-looking green courtyards and landscaped
                  periphery roads that invite fresh air and neighbourly warmth.
                </p>
              </div>

              <div className="advantage-item">
                <h4>Vastu & Natural Ventilation Engineering</h4>
                <p>
                  Each residence is planned alongside Vedic Vastu consultants
                  with minimum common walls and OTS shafts to maximize
                  cross-ventilation and natural daylight.
                </p>
              </div>

              <div className="advantage-item">
                <h4>Multi-Generational Living Spaces</h4>
                <p>
                  From circular children’s play arenas and game courts to
                  senior-friendly shaded seating lounges and meditation halls,
                  every generation finds its own sanctuary.
                </p>
              </div>

              <div className="advantage-item">
                <h4>Transparent Legal & Banking Credibility</h4>
                <p>
                  Our developments undergo rigorous legal vetting and enjoy
                  pre-approvals from leading national and private financial
                  institutions across India.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Banks */}
      <section className="bank-section">
        <div className="container text-center">
          <span>EASY HOME FINANCE</span>
          <h2>Approved Across Leading Banking Partners</h2>
          <p>Approved across leading public & private banking partners</p>

          <div className="bank-list">
            <span>State Bank of India (SBI)</span>
            <span>LIC Housing Finance Ltd (LIC HFL)</span>
            <span>Axis Bank</span>
            <span>ICICI Bank</span>
            <span>ING Vysya Bank</span>
            <span>Deutsche Bank</span>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="contact-cta bg-[#061426]/95 backdrop-blur-xl text-cream border-t border-gold/25" id="contact" >
        <div className="container text-center">
          <span>LET'S CONNECT</span>

          <h2>Partner or Plan Your Next Home With Aakruthi Group</h2>

          <p>
            Reach out to our Bengaluru team for project brochures,
            floor plans, site tours, or corporate & development enquiries.
          </p>

          <a href="#enquiry" className="main-btn">
            Contact Aakruthi Group
          </a>
        </div>
      </section>
    </>
  )
}

export default Home