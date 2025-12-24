import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './mobilenav.css';

const MobileNav = ({ openNav, setOpenNav }) => {
  const [openServices, setOpenServices] = useState(false);

  return (
    <div className={`main-mobile-navbar ${openNav ? 'open' : ''}`}>
      <div className="mobile-nav-top-section">
        <h4 onClick={() => setOpenNav(false)}>✕</h4>
      </div>

      <div className="mobile-nav-link-sections">
        <Link to="/" onClick={() => setOpenNav(false)}>Home</Link>

        {/* Services Dropdown */}
        <div className={`mobile-dropdown ${openServices ? 'active' : ''}`}>
          <button
            className="mobile-dropdown-btn"
            onClick={() => setOpenServices(!openServices)}
          >
            Services
            <span className="arrow">{openServices ? '▲' : '▼'}</span>
          </button>

          <div className="mobile-dropdown-menu">
            
      <Link to="/dip-nails" onClick={() => setOpenNav(false)}>DIP NAILS</Link>
      <Link to="/spa-pedicure" onClick={() => setOpenNav(false)}>SPA PEDICURE</Link>
      <Link to="/acrylic-nails" onClick={() => setOpenNav(false)}>ACRYLIC NAILS</Link>
      <Link to="/gel-x-nails" onClick={() => setOpenNav(false)}>GEL X NAILS</Link>
      <Link to="/builder-gel" onClick={() => setOpenNav(false)}>BUILDER GEL (HARD GEL)</Link>
          </div>
        </div>

        <Link to="/menu" onClick={() => setOpenNav(false)}>Menu</Link>
        <Link to="/gallery" onClick={() => setOpenNav(false)}>Gallery</Link>
        <Link to="/booking" onClick={() => setOpenNav(false)}>Booking</Link>
        <Link to="/policy" onClick={() => setOpenNav(false)}>Policy</Link>
        <Link to="/blog" onClick={() => setOpenNav(false)}>Blog</Link>
        <Link to="/about" onClick={() => setOpenNav(false)}>About Us</Link>
      </div>
    </div>
  );
};

export default MobileNav;
