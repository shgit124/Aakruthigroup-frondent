
import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer-section bg-[#061426]/95 backdrop-blur-xl text-cream border-t border-gold/25">

      <div className="container ">

        <div className="row g-4 footer-main">

          {/* COMPANY DETAILS */}
          <div className="col-lg-4 col-md-6">

            <div className="footer-company">

              <a href="#home" className="footer-logo">
                <img
                  src="https://aakruthi-group.vercel.app/assets/aakruthi-logo-BbNFI-6t.jpg"
                  alt="Aakruthi Group logo"
                />
              </a>

              <p>
                Aakruthi Group of Companies — Builders & Developers
                crafting Vastu-compliant residential communities
                in Bengaluru with enduring engineering quality.
              </p>

            </div>

          </div>

          {/* COMPANY LINKS */}
          <div className="col-lg-2 col-md-6">

            <div className="footer-links">

              <h4>Company</h4>

              <ul>
                <li>
                  <a href="#home">Home</a>
                </li>

                <li>
                  <a href="#about">About Aakruthi Group</a>
                </li>

                <li>
                  <a href="#features">
                    Builder Standards & Projects
                  </a>
                </li>

                <li>
                  <a href="#homeview">Home Views Gallery</a>
                </li>

                <li>
                  <a href="#contact">Contact & Site Visits</a>
                </li>
              </ul>

            </div>

          </div>

          {/* OFFICE DETAILS */}
          <div className="col-lg-3 col-md-6">

            <div className="footer-office">

              <h4>Bengaluru Office</h4>

              <p>
                10th Cross Road, Neeladri Layout,
                Electronic City Phase - 1, Hosur Road,
                Bengaluru - 5600100
              </p>

              <span>Aristo Series • Electronic City</span>

            </div>

          </div>

          {/* HOME FINANCE */}
          <div className="col-lg-3 col-md-6">

            <div className="footer-finance">

              <h4>Approved Home Finance</h4>

              <p>
                Pre-approved by leading banking & housing
                finance institutions:
              </p>

              <div className="footer-bank-list">

                <span>SBI</span>
                <span>LIC HFL</span>
                <span>Axis Bank</span>
                <span>ICICI Bank</span>
                <span>Deutsche Bank</span>
                <span>ING Vysya</span>

              </div>

            </div>

          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">

          <p>
            © 2026 Aakruthi Group of Companies. All rights reserved.
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer
