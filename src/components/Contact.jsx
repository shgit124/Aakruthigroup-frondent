
import React, { useState } from 'react'
import './Contact.css'

function Contact() {

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    preferredDate: '',
    project: 'Aristo Marvel (2 & 3 BHK)',
    enquiryType: 'Schedule a Site Visit',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    console.log('Enquiry Details:', formData)

    alert('Thank you! Your enquiry has been submitted.')

    setFormData({
      fullName: '',
      phone: '',
      email: '',
      preferredDate: '',
      project: 'Aristo Marvel (2 & 3 BHK)',
      enquiryType: 'Schedule a Site Visit',
      message: ''
    })
  }

  return (
    <section className="contact-section" id="contact">

      {/* CONTACT HERO */}
      <div className="contact-hero">
        <div className="contact-hero-overlay">

          <div className="container">

            <span className="contact-tag">
              CONNECT WITH AAKRUTHI GROUP OF COMPANIES
            </span>

            <h1>Get in Touch With Our Team</h1>

            <p>
              Whether you wish to schedule a guided site visit for
              Aristo Marvel, request project documentation, or discuss
              partnerships with Aakruthi Group, our Bengaluru desk
              is here to assist you.
            </p>

          </div>

        </div>
      </div>

      {/* CONTACT MAIN */}
      <div className="container contact-main">

        <div className="row g-4 align-items-stretch">

          {/* LEFT COLUMN - ENQUIRY FORM */}
          <div className="col-lg-7">

            <div className="contact-form-box">

              <div className="contact-form-heading">

                <span>DIRECT ENQUIRY DESK</span>

                <h2>How Can Aakruthi Group Help You?</h2>

              </div>

              <form onSubmit={handleSubmit}>

                <div className="row">

                  {/* FULL NAME */}
                  <div className="col-md-6 mb-3">

                    <label htmlFor="fullName">
                      Full Name *
                    </label>

                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />

                  </div>

                  {/* PHONE */}
                  <div className="col-md-6 mb-3">

                    <label htmlFor="phone">
                      Phone Number *
                    </label>

                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      pattern="[0-9+\-\s()]{7,20}"
                      required
                    />

                  </div>

                  {/* EMAIL */}
                  <div className="col-md-6 mb-3">

                    <label htmlFor="email">
                      Email Address *
                    </label>

                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter email address"
                      required
                    />

                  </div>

                  {/* DATE */}
                  <div className="col-md-6 mb-3">

                    <label htmlFor="preferredDate">
                      Preferred Date (Optional)
                    </label>

                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                    />

                  </div>

                  {/* PROJECT */}
                  <div className="col-md-6 mb-3">

                    <label htmlFor="project">
                      Project / Development
                    </label>

                    <select
                      id="project"
                      name="project"
                      value={formData.project}
                      onChange={handleChange}
                    >
                      <option>Aristo Marvel (2 & 3 BHK)</option>
                      <option>Aristo Nova</option>
                      <option>Aristo Palms</option>
                      <option>Aristo Pearl</option>
                      <option>General Corporate Enquiry</option>
                    </select>

                  </div>

                  {/* ENQUIRY TYPE */}
                  <div className="col-md-6 mb-3">

                    <label htmlFor="enquiryType">
                      Enquiry Type
                    </label>

                    <select
                      id="enquiryType"
                      name="enquiryType"
                      value={formData.enquiryType}
                      onChange={handleChange}
                    >
                      <option>Schedule a Site Visit</option>
                      <option>Request Floor Plans & Pricing</option>
                      <option>Home Loan / Finance Assistance</option>
                      <option>Vendor / Joint Venture Partnership</option>
                    </select>

                  </div>

                  {/* MESSAGE */}
                  <div className="col-12 mb-3">

                    <label htmlFor="message">
                      Message or Requirements
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your requirements..."
                    />

                  </div>

                  {/* SUBMIT */}
                  <div className="col-12">

                    <button
                      type="submit"
                      className="contact-submit-btn"
                    >
                      Submit Enquiry
                    </button>

                  </div>

                </div>

              </form>

            </div>

          </div>

          {/* RIGHT COLUMN - OFFICE DETAILS */}
          <div className="col-lg-5">

            <div className="office-details">

              <span className="office-tag">
                CORPORATE & SITE OFFICE
              </span>

              <h3>Aakruthi Group of Companies</h3>

              <p className="office-address">
                Aristo Marvel, 10th Cross Road, Neeladri Layout,
                Electronic City Phase - 1, Hosur Road,
                Bengaluru - 5600100
              </p>

              {/* OFFICE HOURS */}
              <div className="office-info">

                <h5>Office & Site Hours</h5>

                <p>
                  Monday – Sunday: 10:00 AM to 6:30 PM
                </p>

              </div>

              {/* DIVISION */}
              <div className="office-info">

                <h5>Division</h5>

                <p>Builders & Developers</p>

              </div>

              {/* GOOGLE MAP LINK */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=10th+Cross+Road+Neeladri+Layout+Electronic+City+Phase+1+Bengaluru+560100"
                target="_blank"
                rel="noreferrer"
                className="map-link"
              >
                Open in Google Maps →
              </a>

              {/* GOOGLE MAP */}
              <div className="contact-map">

                <iframe
                  title="Aakruthi Group Office Location"
                  src="https://maps.google.com/maps?q=10th%20Cross%20Road%2C%20Neeladri%20Layout%2C%20Electronic%20City%20Phase%201%2C%20Bengaluru%20560100&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="190"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

              </div>

            </div>

          </div>

        </div>

        {/* HOME FINANCE SECTION */}
        <div className="finance-section">

          <span className="finance-tag">
            FINANCIAL ASSISTANCE
          </span>

          <h2>Pre-Approved Home Finance</h2>

          <p>
            Aakruthi Group developments enjoy high credibility and
            approvals from leading banks and financial institutions:
          </p>

          <div className="row g-3 finance-row">

            {/* SBI */}
            <div className="col-6 col-md-3">

              <div className="finance-card">

                <h4>State Bank of India</h4>

                <p>SBI</p>

              </div>

            </div>

            {/* LIC HFL */}
            <div className="col-6 col-md-3">

              <div className="finance-card">

                <h4>LIC Housing Finance Ltd</h4>

                <p>LIC HFL</p>

              </div>

            </div>

            {/* AXIS BANK */}
            <div className="col-6 col-md-3">

              <div className="finance-card">

                <h4>Axis Bank</h4>

              </div>

            </div>

            {/* ICICI BANK */}
            <div className="col-6 col-md-3">

              <div className="finance-card">

                <h4>ICICI Bank</h4>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Contact
