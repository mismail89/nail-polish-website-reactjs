import React from 'react'
import './footer.css'
import { FaLocationPin } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
import {Link} from 'react-router-dom'

const Footer = () => {
  return (
    <div className='main-footer-section'>
        <div className="upper-footer-section">
            <div>
            <h3>LOCATION</h3>
            <h4>Element Nail Bar - Avondale</h4>
            <a href=''><FaLocationPin/> 10665 W Indian School Rd Ste G, Avondale, AZ 85392</a>
            <a href="tel:+16237726276"><FaPhoneAlt/> +16237726276</a>
            <a href="mailto:contact@elementnailbar.com"><MdEmail/> Contact@elementnailbar.com</a>
            <div className="footer-map-section" id='footer-map'>
                  <iframe
      src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d53237.51880309237!2d-112.287651!3d33.492402!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b419734207785%3A0x2e7138a072482c28!2sElement%20Nail%20Bar%20-%20Avondale!5e0!3m2!1sen!2sus!4v1762511504599!5m2!1sen!2sus"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
            </div>
            </div>
            <div>
                <h3>Areas We Serve</h3>
    <Link to="/glendale">Glendale</Link>
    <Link to="/goodyear">Goodyear</Link>
    <Link to="/litchfield">Litchfield</Link>
    <Link to="/surprise">Surprise</Link>
    <Link to="/el-mirage">El Mirage</Link>
    <Link to="/sun-city">Sun City</Link>
    <Link to="/tolleson">Tolleson</Link>
    <Link to="/maryvale">Maryvale</Link>
    <Link to="/village">Village</Link>
    <Link to="/pebblecreek">Pebblecreek</Link>
    <Link to="/peoria">Peoria</Link>
            </div>
            <div>
                <h3>HOURS OF OPERATION</h3>
                <p>Mon: 9:30 AM - 7:00 PM</p>
                <p>Tue: 9:30 AM - 7:00 PM</p>
                <p>Wed: 9:30 AM - 7:00 PM</p>
                <p>Thu: 9:30 AM - 7:00 PM</p>
                <p>Fri: 9:30 AM - 7:00 PM</p>
                <p>Sat: 9:30 AM - 7:00 PM</p>
                <p>Sun: 10:00 AM - 5:00 PM</p>
            </div>
            
            <div>
            <h3>Our Company</h3>
<p><Link to="/">Home</Link></p>
<p><Link to="/about">About Us</Link></p>
<p><Link to="/menu">Menu</Link></p>
<p><Link to="/gallery">Gallery</Link></p>
<p><Link to="/dip-nails">Services</Link></p>
<p><Link to="/policy">Salon Policy</Link></p>
<p><Link to="/blog">Blog</Link></p>
<p><Link to="/booking">Booking</Link></p>
            </div>
            <div>
                <h3>OUR SERVICES</h3>
                <Link to={'dip-nails'}>Dip Nails</Link>
                <Link to={'spa-pedicure'}>Spa Pedicure</Link>
                <Link to={'acrylic-nails'}>Acrylic Nails</Link>
                <Link to={'gel-x-nails'}>Gel X Nails</Link>
                <Link to={'builder-gel'}>Builder Gel (Hard Gel)</Link>
                <div id="footer-links">
                    <a href="https://web.facebook.com/share/v/179trBpjVp/"><FaFacebookF/></a>
                    <a href=""><FaTwitter/></a>
                    <a href=""><FaInstagram/></a>
                    <a href="https://maps.app.goo.gl/6QVwZ3LqmWyYChLs5"><FaGoogle/></a>
                </div>
            </div>
        </div>
        <div className="copyright-footer-section">
            <p>© Copyright 2025 | ELEMENT NAIL BAR Avondale - All rights reserved.</p>
        </div>
    </div>
  )
}

export default Footer