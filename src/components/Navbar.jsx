import React from 'react'
import assets from '../assets/assets'
import './navbar.css'
import { CiMenuFries } from "react-icons/ci";
import { IoIosCall } from "react-icons/io";
import {Link, useNavigate} from 'react-router-dom'

const Navbar = ({setOpenNav}) => {
  const navigate = useNavigate();
 const redirect = (e) => {
    e.preventDefault();
    navigate("/"); // or any internal route
  };
  const checkClick = (e)=>{
    e.preventDefault()
  }
  return (
    <>
        <div className="nav-headers">
            <div className="logo">
                <img src={assets.logo} alt="" onClick={redirect} />
            </div>
            <div className="nav-links">
                <Link to="/">Home</Link>
                  <div className="dropdown">
    <Link>Services</Link>
    <div className="dropdown-menu">
             <Link to="/dip-nails">DIP NAILS</Link>
            <Link to="/spa-pedicure">SPA PEDICURE</Link>
            <Link to="/acrylic-nails">ACRYLIC NAILS</Link>
            <Link to="/gel-x-nails">GEL X NAILS</Link>
            <Link to="/builder-gel">BUILDER GEL (HARD GEL)</Link>
    </div>
  </div>
                <Link to="/menu" >Menu</Link>
                <Link to="/gallery" >Gallery</Link>
                <Link to="/booking" >Booking</Link>
                <Link to="/policy" >Policy</Link>
                <Link to="/blog" >Blog</Link>
                <Link to="/about" >About Us</Link>
            </div>
            <button className='btn' id='call-btn' onClick={() => window.location.href = 'tel:+16237726276'}>Call Now</button>
            </div>
            

            {/* /// for mobile view navbar /// */}

            <div className="mobile-navbar">
              <h5 className='btn'><IoIosCall/></h5>
              <img src={assets.logo} alt="" />
              <h5 className='btn' onClick={()=>setOpenNav(true)}><CiMenuFries/></h5>
            </div>
    </>
  )
}

export default Navbar