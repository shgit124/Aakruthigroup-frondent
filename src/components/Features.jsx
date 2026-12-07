
import React, { useState } from 'react'
import './Features.css'

function Features() {

  const [view, setView] = useState('day')
  const [activeTab, setActiveTab] = useState('flooring')
  const [zoomImage, setZoomImage] = useState(false)

  const specifications = {
    flooring: {
      title: 'Flooring & Painting',
      points: [
        'Vitrified tile flooring in living, dining, bedrooms and kitchen.',
        'Anti-skid tile flooring in balconies, utility areas and toilets.',
        'Granite or tile flooring for staircases, lobbies and common areas.',
        'High-quality emulsion paint for interior walls.'
      ]
    },
    kitchen: {
      title: 'Kitchen & Utility',
      points: [
        'Granite-finish kitchen platform.',
        '2 ft ceramic tile dado above kitchen platform.',
        'Well-ventilated utility area.',
        'Private balconies for comfortable living.'
      ]
    },
    bath: {
      title: 'Bathroom Fittings',
      points: [
        'Jaquar or equivalent branded C.P. sanitary fittings.',
        'Glazed wall tiles up to 7 ft height.',
        'Anti-skid flooring in wet areas.',
        'Quality bathroom fittings and accessories.'
      ]
    },
    doors: {
      title: 'Doors, Windows & Electrical',
      points: [
        'Teak-finish main entrance door.',
        'Granite window sills.',
        'Modular electrical switches.',
        'Minimum common walls for better privacy.'
      ]
    }
  }

  const gallery = [
    {
      title: 'Corner Architectural Perspective',
      day: 'https://aakruthi-group.vercel.app/assets/exterior-corner-day-C-Ct9L21.jpg',
      night: 'https://aakruthi-group.vercel.app/assets/exterior-corner-day-C-Ct9L21.jpg'
    },
    {
      title: 'Central Courtyard Aerial',
      day: 'https://aakruthi-group.vercel.app/assets/courtyard-aerial-day-BxjFpf88.jpg',
      night: 'https://aakruthi-group.vercel.app/assets/courtyard-aerial-night-C2GYh41q.jpg'
    },
    {
      title: 'Stepped Lawn Terrace Entry',
      day: 'https://aakruthi-group.vercel.app/assets/courtyard-entry-day-o1QgVle8.jpg',
      night: 'https://aakruthi-group.vercel.app/assets/courtyard-entry-day-o1QgVle8.jpg'
    },
    {
      title: 'Courtyard Leisure Pool',
      day: 'https://aakruthi-group.vercel.app/assets/pool-day-CuXoI6L0.jpg',
      night: 'https://aakruthi-group.vercel.app/assets/pool-night-DcR35xr3.jpg'
    },
    {
      title: 'Periphery Road Elevation',
      day: 'https://aakruthi-group.vercel.app/assets/street-day-D6Y703cJ.jpg',
      night: 'https://aakruthi-group.vercel.app/assets/street-day-D6Y703cJ.jpg'
    }
  ]

  const standards = [
    {
      number: '01',
      title: 'Courtyard-Centric Masterplanning',
      description: 'Thoughtfully planned open spaces and green courtyards.'
    },
    {
      number: '02',
      title: 'Vastu & Natural Ventilation',
      description: 'Homes designed with Vastu principles and natural airflow.'
    },
    {
      number: '03',
      title: 'Multi-Generational Living',
      description: 'Comfortable spaces designed for every generation.'
    },
    {
      number: '04',
      title: 'Transparent Credibility',
      description: 'Focus on transparent legal and banking processes.'
    }
  ]

  const amenities = [
    'Open-Air Swimming Pool',
    'Children’s Play Zone',
    'Jogging & Walking Track',
    'Multipurpose Game Court',
    'Open-Air Stage & Amphitheatre',
    'Senior-Friendly Lounges & Seating'
  ]

  const clubhouse = [
    'Modern Well-Equipped Gymnasium',
    'Indoor Games Lounge',
    'Arcade Games Zone for Kids',
    'Resident Coffee Desk & Lounge Area',
    'Community Hall for Gatherings, Parties & Meditation',
    'Rooftop Terrace Overhang & Viewing Deck'
  ]

  const facilities = [
    'Vastu-compliant architectural planning',
    'On-site water treatment plant',
    'Comprehensive fire safety system',
    'Covered car parking',
    'Visitor car parking',
    '24/7 security with intercom',
    'CCTV surveillance',
    '6 feet wing corridors with lifts',
    'Gated entrance with security cabin',
    'Landscaped plantation and periphery roads'
  ]

  return (
    <div className="features-page">

      {/* FEATURES HERO */}
      <section className="features-hero">
        <div className="features-hero-overlay">
          <div className="container">
            <span className="features-label">
              DESIGNED FOR BETTER LIVING
            </span>

            <h1>
              FEATURES & <span>AMENITIES</span>
            </h1>

            <p>
              Thoughtfully designed spaces, modern amenities and
              quality construction come together to create a
              comfortable living experience.
            </p>
          </div>
        </div>
      </section>


      {/* FOUR DESIGN STANDARDS */}
      <section className="standards-section py-5">
        <div className="container">

          <div className="section-heading text-center">
            <span className="features-label">OUR DESIGN PHILOSOPHY</span>
            <h2>Four Pillars of Better Living</h2>
            <p>
              Every detail is planned around comfort, space and quality.
            </p>
          </div>

          <div className="row g-4 mt-3">
            {standards.map((item) => (
              <div className="col-lg-3 col-md-6" key={item.number}>
                <div className="standard-card">
                  <span className="standard-number">{item.number}</span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* DAY AND NIGHT VIEW */}
      <section className="tour-section py-5">
        <div className="container">

          <div className="section-heading text-center">
            <span className="features-label">PROJECT GALLERY</span>
            <h2>Explore Aristo Marvel</h2>
            <p>
              Experience the architecture and thoughtfully planned
              spaces of Aristo Marvel.
            </p>
          </div>

          <div className="tour-toggle">
            <button
              className={view === 'day' ? 'active' : ''}
              onClick={() => setView('day')}
            >
              Day View
            </button>

            <button
              className={view === 'night' ? 'active' : ''}
              onClick={() => setView('night')}
            >
              Night View
            </button>
          </div>

          <div className="row g-4 mt-3">
            {gallery.map((item, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div className="tour-card">

                  <img
                    src={view === 'night' ? item.night : item.day}
                    alt={item.title}
                  />

                  <div className="tour-card-content">
                    <span>
                      {view === 'night' && item.night !== item.day
                        ? 'NIGHT VIEW'
                        : 'DAY RENDER'}
                    </span>

                    <h5>{item.title}</h5>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* AMENITIES */}
      <section className="amenities-section py-5">
        <div className="container">

          <div className="section-heading text-center">
            <span className="features-label">LIFESTYLE AMENITIES</span>
            <h2>Spaces to Relax & Enjoy</h2>
            <p>
              Thoughtfully selected amenities for residents of all ages.
            </p>
          </div>

          <div className="row align-items-center g-5 mt-3">

            <div className="col-lg-6">
              <img
                src="https://aakruthi-group.vercel.app/assets/courtyard-top-day-CPjRQ6kL.jpg"
                alt="Aristo Marvel courtyard amenities"
                className="amenities-main-image"
              />
            </div>

            <div className="col-lg-6">
              <div className="amenities-list">
                {amenities.map((item, index) => (
                  <div className="amenity-item" key={index}>
                    <span>✓</span>
                    <h5>{item}</h5>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* CLUBHOUSE */}
      <section className="clubhouse-section py-5">
        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <span className="features-label">COMMUNITY LIVING</span>

              <h2>Modern Clubhouse</h2>

              <p className="clubhouse-description">
                A welcoming space designed for recreation, fitness,
                relaxation and community gatherings.
              </p>

              <div className="clubhouse-list">
                {clubhouse.map((item, index) => (
                  <div className="clubhouse-item" key={index}>
                    <span>✓</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6">
              <img
                src="https://aakruthi-group.vercel.app/assets/pool-night-DcR35xr3.jpg"
                alt="Aristo Marvel clubhouse and pool"
                className="clubhouse-image"
              />
            </div>

          </div>

        </div>
      </section>


      {/* BUILD SPECIFICATIONS */}
      <section className="specifications-section py-5">
        <div className="container">

          <div className="section-heading text-center">
            <span className="features-label">QUALITY & CRAFTSMANSHIP</span>
            <h2>Build Specifications</h2>
            <p>
              Quality materials and carefully selected fittings
              for everyday comfort.
            </p>
          </div>

          <div className="specification-tabs mt-4">
            <button
              className={activeTab === 'flooring' ? 'active' : ''}
              onClick={() => setActiveTab('flooring')}
            >
              Flooring
            </button>

            <button
              className={activeTab === 'kitchen' ? 'active' : ''}
              onClick={() => setActiveTab('kitchen')}
            >
              Kitchen
            </button>

            <button
              className={activeTab === 'bath' ? 'active' : ''}
              onClick={() => setActiveTab('bath')}
            >
              Bathroom
            </button>

            <button
              className={activeTab === 'doors' ? 'active' : ''}
              onClick={() => setActiveTab('doors')}
            >
              Doors & Electrical
            </button>
          </div>

          <div className="specification-content">
            <h3>{specifications[activeTab].title}</h3>

            <ul>
              {specifications[activeTab].points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>

        </div>
      </section>


      {/* INFRASTRUCTURE & SAFETY */}
      <section className="infrastructure-section py-5">
        <div className="container">

          <div className="section-heading text-center">
            <span className="features-label">SAFETY & INFRASTRUCTURE</span>
            <h2>Designed for Peace of Mind</h2>
            <p>
              Essential infrastructure and safety features
              for comfortable community living.
            </p>
          </div>

          <div className="row g-3 mt-4">
            {facilities.map((item, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div className="facility-card">
                  <span>✓</span>
                  <p>{item}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ARISTO MARVEL FLOOR PLANS */}
      <section className="floorplan-section py-5">
        <div className="container">

          <div className="row align-items-center g-5">

            {/* LEFT SIDE CONTENT */}
            <div className="col-lg-6">

              <span className="features-label">
                SMART SPACES • THOUGHTFUL DESIGN
              </span>

              <h2 className="floorplan-title mt-3">
                ARISTO MARVEL
                <span>FLOOR PLANS</span>
              </h2>

              <p className="floorplan-description">
                Discover thoughtfully designed 2 & 3 BHK residences
                at Aristo Marvel, Electronic City, Bengaluru.
                Every home is planned to provide comfort, natural
                ventilation and efficient space utilisation.
              </p>

              <div className="floorplan-details">

                <h5>A WING</h5>

                <p>
                  9 spacious 2 & 3 BHK apartments per floor with
                  dual-side corridor access and central courtyard
                  key-plan orientation.
                </p>

                <h5>B WING</h5>

                <p>
                  8 thoughtfully planned 2 & 3 BHK residences per
                  floor with corner ventilation and minimum common walls.
                </p>

              </div>

              <a
                href="https://aakruthi-group.vercel.app/contact"
                className="floorplan-brochure-btn"
                target="_blank"
                rel="noreferrer"
              >
                Request Unit Brochure
              </a>

            </div>


            {/* RIGHT SIDE IMAGE */}
            <div className="col-lg-6">

              <div
                className="floorplan-image-wrapper"
                onClick={() => setZoomImage(true)}
              >

                <img
                  src="https://aakruthi-group.vercel.app/assets/floor-plans-BjZkEOit.jpg"
                  alt="Aristo Marvel Floor Plans"
                  className="floorplan-image"
                />

                <span className="floorplan-zoom-text">
                  Click to enlarge
                </span>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* FLOOR PLAN ZOOM MODAL */}
      {zoomImage && (
        <div
          className="floorplan-modal"
          onClick={() => setZoomImage(false)}
        >

          <button
            className="modal-close"
            onClick={() => setZoomImage(false)}
            aria-label="Close image"
          >
            ×
          </button>

          <img
            src="https://aakruthi-group.vercel.app/assets/floor-plans-BjZkEOit.jpg"
            alt="Enlarged Aristo Marvel Floor Plans"
            onClick={(e) => e.stopPropagation()}
          />

        </div>
      )}

    </div>
  )
}

export default Features
