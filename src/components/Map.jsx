import React from 'react'
import './map.css'
import {Link} from 'react-router-dom'
const Map = () => {

  return (
    <>
        <div className="main-map-section">
            <div className="map-header">
                <h3>Your Local Nail Bar for Artistic Nails and Relaxing Spa Services in Avondale</h3>
                <p className='para'>We are your local destination for artistic nails and relaxing spa services at Element Nail Bar in Avondale located. Proudly serving residents, students, and professionals across Avondale and nearby communities, we offer a premier nail salon experience. Whether stopping by for a fresh manicure, luxurious spa pedicure, or creative SNS nails, our skilled team ensures every visit feels special. From Glendale and Goodyear to Phoenix or Surprise, we make every moment at our non-toxic, safe, and organic nail spa count. Contact us today!</p>
                <p className='para'>Proudly Serving people from these areas-85037, 85392, 85307, 85305, 85033, 85303, 85323, 85035, 85395, 85301, 85031, 85340, 85043, 85009, 85345.</p>
                <h5>Find Our nail Salon</h5>
            </div>
            <div className="map-google-section">
                <div className="map-details-section" id='map-details-mobile'>
                    <h5>All Locations (1)</h5>
                    <hr />
                    <h4>Element Nail Bar - Avondale</h4>
                    <p>Nail salon in Avondale
                    </p>
                    <Link to={'/booking'} >Book appointment</Link>
                </div>
                <div className="google-map" id='google-maps'>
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
        </div>
    </>
  )
}

export default Map