import React, { useState } from 'react';
import AllHero from '../../components/AllHero';
import { FaHandHoldingHeart, FaCheckCircle } from "react-icons/fa";
import './booking.css';
import Review from '../../components/review';
import TrustIndexWidget from '../../components/Trust';

const Booking = () => {
  const [email, setEmail] = useState('');

  const handleBooking = () => {
    if (email.trim() === '') {
      alert('Please enter your email before continuing.');
      return;
    }

    // Redirect to external booking link
    window.location.href = 'https://zota.zbook.us/element10665-booking-2/';
  };

  return (
    <>
      <AllHero title="BOOKING" current="booking" />

      <div className="main-booking-section bg-cl">
        <div className="booking-headings">
          <h4><FaHandHoldingHeart /></h4>
          <h3>Book Your Appointment Now!</h3>
          <p>
            It is your place to easily book your nail care and spa appointment in Avondale 
            with Element Nail Bar. So, select your service and a suitable time slot 
            for a world-class mani pedi experience.
          </p>
        </div>

        <div className="google-verify">
         <img src="https://img.icons8.com/?size=100&id=17949&format=png&color=000000" alt="" />
          <h6>Verified By Google <span><FaCheckCircle /></span></h6>
          <p>"The best nail salon in Avondale, hands down!"</p>
        </div>

        <div className="booking-input">
          <input
            type="email"
            placeholder="Enter Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <h5>We're so glad you found us Can't wait to welcome you in!</h5>
          <button onClick={handleBooking}>Reserve My Experience</button>
        </div>
      </div>
      <Review />
    </>
  );
};

export default Booking;

