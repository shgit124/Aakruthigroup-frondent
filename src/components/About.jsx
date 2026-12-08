
import React from 'react'
import './About.css'

function About() {
  return (
    <section id="about" className="about-page">

      {/* ABOUT HERO */}
      <div className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <span className="about-label">
              ABOUT AAKRUTHI GROUP OF COMPANIES
            </span>

            <h1>Enriching... Humanity</h1>

            <p>
              As dedicated builders and developers in Bengaluru,
              Aakruthi Group of Companies creates thoughtfully planned
              residential enclaves that balance architectural elegance,
              Vastu harmony, and everyday community joy.
            </p>
          </div>
        </div>
      </div>

      {/* VISION & ETHOS */}
      <div className="container about-ethos">
        <div className="row align-items-center g-5">

          <div className="col-lg-6">
            <img
              src="https://aakruthi-group.vercel.app/assets/front-elevation-B7X5GD95.jpg"
              alt="Aakruthi Group residential elevation"
              className="about-ethos-image"
            />
          </div>

          <div className="col-lg-6">
            <span className="about-label">OUR VISION & ETHOS</span>

            <h2>
              Crafting Homes That Enrich Everyday Living
            </h2>

            <p>
              Across Electronic City and Bengaluru’s growth corridors,
              <strong> Aakruthi Group of Companies</strong> has earned
              homebuyers’ trust through our celebrated
              <strong> Aristo</strong> portfolio—including
              <em> Aristo Nova, Aristo Palms, Aristo Pearl</em>, and our
              flagship enclave <em>Aristo Marvel</em>.
            </p>

            <p>
              We believe buying a home should elevate a family’s entire
              way of life: clean air, landscaped greenery, free-flowing
              cross ventilation, and spaces where children, working
              professionals, and seniors thrive together.
            </p>

            <div className="about-buttons">
              <a href="#features" className="about-primary-btn">
                Explore Builder Features
              </a>

              <a href="#contact" className="about-secondary-btn">
                Connect With Us
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* MASTERPLAN */}
      <div className="about-masterplan">
        <div className="container">
          <img
            src="https://aakruthi-group.vercel.app/assets/birdseye-UVUd60l0.jpg"
            alt="Masterplan aerial view of Aakruthi Group flagship courtyard development"
            className="masterplan-image"
          />

          <div className="masterplan-caption">
            <div>
              <span>FEATURED MASTERPLAN</span>
              <h3>Aristo Marvel</h3>
            </div>

            <p>Electronic City, Bengaluru</p>
          </div>
        </div>
      </div>

      {/* LEADERSHIP */}
      <div className="about-leadership">
        <div className="container">

          <div className="about-section-heading text-center">
            <span className="about-label">LEADERSHIP</span>
            <h2>Guiding Vision & Stewardship</h2>
          </div>

          <div className="row g-4 justify-content-center">

            <div className="col-md-6">
              <div className="leader-card">
                <span className="leader-role">MANAGING DIRECTOR</span>
                <h3>Tarun Kumar Choudhary</h3>
                <p>
                  Leads Aakruthi Group’s strategic vision, land
                  acquisition, and architectural quality standards
                  across Bengaluru residential developments.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="leader-card">
                <span className="leader-role">DIRECTOR</span>
                <h3>Mahaboob Sharif</h3>
                <p>
                  Oversees project execution, engineering excellence,
                  customer experience, and timely delivery across every
                  Aristo community.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* FOUR PILLARS */}
      <div className="container about-pillars">

        <div className="about-section-heading text-center">
          <span className="about-label">THE AAKRUTHI STANDARD</span>
          <h2>Four Pillars Behind Every Development</h2>
        </div>

        <div className="row g-4">

          <div className="col-md-6">
            <div className="pillar-card">
              <span className="pillar-number">01</span>
              <h3>Courtyard-Centric Masterplanning</h3>
              <p>
                Rather than crowding plots with concrete, Aakruthi
                Group designs inward-looking green courtyards and
                landscaped periphery roads that invite fresh air and
                neighbourly warmth.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="pillar-card">
              <span className="pillar-number">02</span>
              <h3>Vastu & Natural Ventilation Engineering</h3>
              <p>
                Each residence is planned alongside Vedic Vastu
                consultants with minimum common walls and OTS shafts
                to maximize cross-ventilation and natural daylight.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="pillar-card">
              <span className="pillar-number">03</span>
              <h3>Multi-Generational Living Spaces</h3>
              <p>
                From circular children’s play arenas and game courts
                to senior-friendly shaded seating lounges and
                meditation halls, every generation finds its own
                sanctuary.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="pillar-card">
              <span className="pillar-number">04</span>
              <h3>Transparent Legal & Banking Credibility</h3>
              <p>
                Our developments undergo rigorous legal vetting and
                enjoy pre-approvals from leading national and private
                financial institutions across India.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* TRACK RECORD */}
      <div className="about-projects">
        <div className="container">

          <div className="about-section-heading text-center">
            <span className="about-label">TRACK RECORD</span>
            <h2>Our Residential Landmarks in Bengaluru</h2>
          </div>

          <div className="row g-4">

            <div className="col-lg-6">
              <div className="project-card flagship-project">
                <span className="project-status">FEATURED FLAGSHIP</span>
                <h3>Aristo Marvel</h3>
                <h6>Neeladri Layout, Electronic City Phase - 1</h6>
                <p>
                  Aakruthi Group’s signature courtyard community
                  featuring A & B Wings, an open-air swimming pool,
                  independent clubhouse, and Vastu-compliant residences.
                </p>
                <a href="#features">Explore Project →</a>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="project-card">
                <span className="project-status">DELIVERED LANDMARK</span>
                <h3>Aristo Nova</h3>
                <h6>Electronic City Vicinity, Bengaluru</h6>
                <p>
                  Contemporary residential enclave celebrated for
                  functional layouts, natural light, and lasting
                  community value.
                </p>
                <a href="#contact">Enquire Now →</a>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="project-card">
                <span className="project-status">DELIVERED LANDMARK</span>
                <h3>Aristo Palms</h3>
                <h6>Electronic City Vicinity, Bengaluru</h6>
                <p>
                  Serene, green-lined residences designed for
                  multi-generational comfort with strong connectivity
                  to IT corridors.
                </p>
                <a href="#contact">Enquire Now →</a>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="project-card">
                <span className="project-status">DELIVERED LANDMARK</span>
                <h3>Aristo Pearl</h3>
                <h6>Electronic City Vicinity, Bengaluru</h6>
                <p>
                  Thoughtfully crafted urban homes reflecting
                  Aakruthi Group’s commitment to Vastu harmony and
                  enduring quality.
                </p>
                <a href="#contact">Enquire Now →</a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* PARTNER ECOSYSTEM */}
      <div className="container about-partners">

        <div className="about-section-heading text-center">
          <span className="about-label">PARTNER ECOSYSTEM</span>
          <h2>Architects, Engineers & Advisors We Work With</h2>
        </div>

        <div className="row g-3">

          <div className="col-md-6 col-lg-4">
            <div className="partner-card">
              <span>DEVELOPERS</span>
              <h4>Aakruthi Group of Companies</h4>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="partner-card">
              <span>ARCHITECTS</span>
              <h4>ThinkTanqq Design Studio (TDS)</h4>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="partner-card">
              <span>RCC CONSULTANTS</span>
              <h4>Structural Solutions, Bengaluru</h4>
            </div>
          </div>

          <div className="col-md-6 col-lg-6">
            <div className="partner-card">
              <span>LEGAL ADVISORS</span>
              <h4>D.O. Kotresh & N. Rajkumar</h4>
            </div>
          </div>

          <div className="col-md-6 col-lg-6">
            <div className="partner-card">
              <span>VASTU CONSULTANTS</span>
              <h4>Vedic Voice (T. Balraj Naidu)</h4>
            </div>
          </div>

        </div>
      </div>

      {/* CONTACT CTA */}
      <div className="about-contact bg-[#061426]/95 backdrop-blur-xl text-cream border-t border-gold/25" id="contact">
        <div className="container text-center">
          <span>BUILD YOUR FUTURE WITH US</span>
          <h2>Partner With Aakruthi Group</h2>
          <p>
            Connect with our Bengaluru team to explore our residential
            developments and learn more about our approach.
          </p>
          <a href="https://aakruthi-group.vercel.app/contact">
            Contact Aakruthi Group
          </a>
        </div>
      </div>

    </section>
  )
}

export default About
