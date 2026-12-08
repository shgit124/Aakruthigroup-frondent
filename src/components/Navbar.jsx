// import React from 'react'
// import { FaBuilding } from 'react-icons/fa'

// function Navbar() {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-black shadow-sm sticky-top">
//       <div className="container">

//         {/* Logo */}

//         <a className="navbar-brand d-flex align-items-center gap-2" href="#home">

//           <FaBuilding className="logo-icon" />

//           <div>
//             <h5 className="mb-0 fw-bold text-white">AAKRUTHI GROUP</h5>
//             <small>ENRICHING HUMANITY</small>
//           </div>

//         </a>

//         {/* Mobile Toggle */}

//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarMenu"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         {/* Menu */}

//         <div className="collapse navbar-collapse" id="navbarMenu">

//           <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

//             <li className="nav-item">
//               <a className="nav-link text-white" href="#home">Home</a>
//             </li>

//             <li className="nav-item">
//               <a className="nav-link text-white" href="#about">About</a>
//             </li>

//             <li className="nav-item">
//               <a className="nav-link text-white" href="#features">Features</a>
//             </li>

//             <li className="nav-item">
//               <a className="nav-link text-white" href="#homeview">Home View</a>
//             </li>

//             <li className="nav-item">
//               <a className="nav-link text-white" href="#contact">Contact</a>
//             </li>

//             <li className="nav-item">
//               <a className="btn enquiry-btn" href="#enquiry">
//                 Enquire Now
//               </a>
//             </li>

//           </ul>

//         </div>

//       </div>
//     </nav>
//   )
// }

// export default Navbar




// import React from 'react'
// import { FaBuilding } from 'react-icons/fa'
// import { Link } from 'react-router-dom'

// function Navbar() {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-black shadow-sm sticky-top">
//       <div className="container">

//         {/* Logo */}

//       <a className="navbar-brand" href="#home">
//   <img
//     src="https://aakruthi-group.vercel.app/assets/aakruthi-logo-BbNFI-6t.jpg"
//     alt="Aakruthi Group"
//     className="navbar-logo"
//   />
// </a>

//         {/* Mobile Toggle */}

//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarMenu"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         {/* Menu */}

//         <div className="collapse navbar-collapse" id="navbarMenu">

//           <ul className="navbar-nav align-items-lg-center">

//             <li className="nav-item">
//                 <Link className='nav-link' to={'/'}>Home</Link>
//               {/* <a className="nav-link" href="#home">Home</a> */}
//             </li>

//             <li className="nav-item">
//               {/* <a className="nav-link" href="#about">About</a> */}
//                <Link className='nav-link' to={'/aboutpage'}>About</Link>
//             </li>

//             <li className="nav-item">
//                <Link className='nav-link' to={'/featurepage'}>Features</Link>
//             </li>

//             <li className="nav-item">
// <Link className='nav-link' to={'/Homeviewpage'}>HomeView</Link>           
//  </li>

//             <li className="nav-item">
//             <Link className='nav-link'  to={'/contactpage'}>Contact</Link>
//             </li>

//           </ul>

//           {/* Enquiry Button */}

//           <a className="btn enquiry-btn" href="#enquiry">
//             Enquire Now
//           </a>

//         </div>

//       </div>
//     </nav>
//   )
// }

// export default Navbar



import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark  shadow-sm  custom-navbar">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand" to="/" onClick={closeMenu}>
          <img
            src="https://aakruthi-group.vercel.app/assets/aakruthi-logo-BbNFI-6t.jpg"
            alt="Aakruthi Group"
            className="navbar-logo"
          />
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>

          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/" onClick={closeMenu}>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/aboutpage" onClick={closeMenu}>
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/featurepage" onClick={closeMenu}>
                Features
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/Homeviewpage" onClick={closeMenu}>
                HomeView
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contactpage" onClick={closeMenu}>
                Contact
              </Link>
            </li>

          </ul>

          <Link
            className="btn enquiry-btn"
            to="/contactpage"
            onClick={closeMenu}
          >
            Enquire Now<span> →</span>
          </Link>

        </div>
      </div>
    </nav>
  )
}

export default Navbar



