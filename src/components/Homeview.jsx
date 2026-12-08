
import React, { useState } from 'react'
import './HomeViews.css'

function HomeView() {

  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)

  const categories = [
    'All',
    'Interior Spaces',
    'Exterior & Facade',
    'Courtyard & Leisure'
  ]

  const gallery = [
    {
      title: 'Sunlit Living Suite',
      category: 'Interior Spaces',
      description: 'Open-plan living room finished with vitrified flooring, tall sheer-draped windows, and warm natural textures.',
      image: 'https://aakruthi-group.vercel.app/assets/interior-living-By56TjDd.jpg'
    },
    {
      title: 'Modern Kitchen & Dining',
      category: 'Interior Spaces',
      description: 'Sleek modular cabinetry paired with granite-finish platforms, 2 ft dado, and integrated family dining space.',
      image: 'https://aakruthi-group.vercel.app/assets/interior-kitchen-CvKweCTf.jpg'
    },
    {
      title: 'Serene Master Bedroom',
      category: 'Interior Spaces',
      description: 'Peaceful sleeping quarters designed for cross-ventilation, soft daylight, and calm minimalist living.',
      image: 'https://aakruthi-group.vercel.app/assets/interior-bedroom-C84bF30w.jpg'
    },
    {
      title: 'Private Balcony Lounge',
      category: 'Interior Spaces',
      description: 'Well-aired sit-out balcony overlooking landscaped surroundings — crafted for morning coffee and evening unwind.',
      image: 'https://aakruthi-group.vercel.app/assets/interior-balcony-BhSLRxfr.jpg'
    },
    {
      title: 'Garden-Lined Terrace Sit-Out',
      category: 'Interior Spaces',
      description: 'Anti-skid balcony flooring with timber-toned ceiling soffit and vertical greenery.',
      image: 'https://aakruthi-group.vercel.app/assets/interior-balcony-green-COEYXGuG.jpg'
    },
    {
      title: 'Designer Bath & Vanity',
      category: 'Interior Spaces',
      description: 'Up to 7 ft glazed wall tiles paired with Jaquar or equivalent branded C.P. sanitary fittings.',
      image: 'https://aakruthi-group.vercel.app/assets/interior-bath-ChW3F1k7.jpg'
    },
    {
      title: 'Clubhouse Games & Lounge',
      category: 'Courtyard & Leisure',
      description: 'Double-height clubhouse lounge featuring indoor billiards, fireplace seating, and floor-to-ceiling views.',
      image: 'https://aakruthi-group.vercel.app/assets/clubhouse-lounge-ClorRkS8.jpg'
    },
    {
      title: 'Grand Gated Approach (Dusk)',
      category: 'Exterior & Facade',
      description: 'Tree-lined avenue leading to the main security gate and illuminated 6-storey Aristo Marvel facade.',
      image: 'https://aakruthi-group.vercel.app/assets/entry-dusk-CI6lxvjE.jpg'
    },
    {
      title: 'Front Architectural Elevation',
      category: 'Exterior & Facade',
      description: 'Symmetrical sage-grey facade with white window frames, privacy louvers, and glass-railed rooftop deck.',
      image: 'https://aakruthi-group.vercel.app/assets/front-elevation-B7X5GD95.jpg'
    },
    {
      title: 'Corner Avenue Perspective (Day)',
      category: 'Exterior & Facade',
      description: 'Landscaped boundary hedges, palm-lined walkways, and wide periphery road frontage.',
      image: 'https://aakruthi-group.vercel.app/assets/exterior-corner-day-C-Ct9L21.jpg'
    },
    {
      title: 'Central Courtyard Aerial View',
      category: 'Courtyard & Leisure',
      description: 'Top-angle look at the green heart of the enclave — play zone, jogging paths, and freeform swimming pool.',
      image: 'https://aakruthi-group.vercel.app/assets/courtyard-aerial-day-BxjFpf88.jpg'
    },
    {
      title: 'Stepped Lawn Promenade (Night)',
      category: 'Courtyard & Leisure',
      description: 'Tiered green courtyard entrance accented with warm recessed architectural strip lighting.',
      image: 'https://aakruthi-group.vercel.app/assets/courtyard-entry-night-CWBtB1M3.jpg'
    },
    {
      title: 'Courtyard Leisure Pool',
      category: 'Courtyard & Leisure',
      description: 'Mosaic-tiled swimming pool framed by flowering landscape beds and shaded palm walkways.',
      image: 'https://aakruthi-group.vercel.app/assets/pool-day-CuXoI6L0.jpg'
    },
    {
      title: 'Children’s Courtyard Play Zone',
      category: 'Courtyard & Leisure',
      description: 'Circular soft-floored play court inside the vehicle-free courtyard surrounded by resident seating.',
      image: 'https://aakruthi-group.vercel.app/assets/play-area-B5L_V_V4.jpg'
    }
  ]

  const filteredGallery = activeFilter === 'All'
    ? gallery
    : gallery.filter(item => item.category === activeFilter)

  return (
    <div className="homeviews-page">

      {/* HERO SECTION */}
      <section className="homeviews-hero">
        <div className="homeviews-hero-overlay">
          <div className="container">

            <span className="homeviews-label">
              AAKRUTHI GROUP VISUAL SHOWCASE
            </span>

            <h1>
              Home Views
              <span>Inside & Out</span>
            </h1>

            <p>
              Step inside Aakruthi Group residences—explore sunlit
              interiors, private balconies, landscaped courtyards,
              and architectural elevations from our project portfolio.
            </p>

          </div>
        </div>
      </section>


      {/* GALLERY SECTION */}
      <section className="homeviews-gallery py-5">
        <div className="container">

          <div className="homeviews-heading text-center">
            <span className="homeviews-label">
              CURATED PERSPECTIVES
            </span>

            <h2>Experience Every Corner of Home</h2>

            <p>
              Explore thoughtfully designed interiors,
              architectural views and community spaces.
            </p>
          </div>


          {/* FILTER BUTTONS */}
          <div className="gallery-filters">

            {categories.map((category) => (
              <button
                key={category}
                className={activeFilter === category ? 'active' : ''}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}

          </div>


          {/* IMAGE GALLERY */}
          <div className="row g-4">

            {filteredGallery.map((item, index) => (
              <div className="col-lg-4 col-md-6" key={item.title}>

                <div className="homeviews-card">

                  <div
                    className="homeviews-image-wrapper"
                    onClick={() => setSelectedImage(item)}
                  >

                    <img
                      src={item.image}
                      alt={item.title}
                      className="homeviews-image"
                      loading="lazy"
                    />

                    <button
                      className="gallery-view-btn"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedImage(item)
                      }}
                    >
                      View
                    </button>

                  </div>

                  <div className="homeviews-card-content">

                    <span className="homeviews-category">
                      {item.category}
                    </span>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>


      {/* SITE VISIT CTA */}
      <section className="homeviews-cta bg-[#061426]/95 backdrop-blur-xl text-cream border-t border-gold/25">
        <div className="container text-center">

          <span className="homeviews-label">
            WALK THROUGH IN PERSON
          </span>

          <h2>Ready to See These Spaces Live?</h2>

          <p>
            Book a guided tour with the Aakruthi Group team in
            Electronic City Phase - 1, Bengaluru.
          </p>

          <a
            href="https://aakruthi-group.vercel.app/contact"
            target="_blank"
            rel="noreferrer"
            className="homeviews-cta-btn"
            style={{color:""}}
          >
            Schedule Site Visit
          </a>

        </div>
      </section>


      {/* IMAGE PREVIEW MODAL */}
      {selectedImage && (

        <div
          className="homeviews-modal"
          onClick={() => setSelectedImage(null)}
        >

          <button
            className="homeviews-modal-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            ×
          </button>

          <div
            className="homeviews-modal-content"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
            />

            <div className="homeviews-modal-info">
              <span>{selectedImage.category}</span>
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
            </div>

          </div>

        </div>

      )}

    </div>
  )
}

export default HomeView
