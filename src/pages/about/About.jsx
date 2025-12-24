import React from 'react'
import AllHero from '../../components/AllHero'
import { SlArrowLeft } from "react-icons/sl";
import { SlArrowRight } from "react-icons/sl";
import { IoStarSharp } from "react-icons/io5";
import { BsFillPatchCheckFill } from "react-icons/bs";
import { FaYoutube } from "react-icons/fa";
import '../services/service.css'
import assets from '../../assets/assets'
import Review from '../../components/review';
import Youtube from '../../components/youtube';
import Ans from '../../components/Ans';
import { Link } from 'react-router-dom';
import { FaLongArrowAltRight } from "react-icons/fa";

const About = () => {
  return (
    <>
  <AllHero title={"About Us"} current={"About Us"} />

  <div className="services-main-pages">
    <h3>Most Trusted Nail Salon in Avondale, Arizona, to Makeover Your Look
</h3>
    <p>
      Looking for a reliable place where world-class nail artistry meets pure relaxation in the heart of Avondale, AZ? Then come to Element Nail Bar. We are one of the most loved nail salons in this area. At our friendly, non-toxic, and organic spa, you can relax, refresh, and feel confident with nails that look and feel amazing.
    </p>
    <p>
      Our goal is simple. We want every guest to enjoy a clean, calm, hygienic, and caring experience. From soft spa lighting to warm greetings and gentle service, everything here is to make you feel at ease the moment you walk in.
    </p>
    <p>
      We specialize in SNS nails, Gel X, acrylic nail designs, luxury manicures, and spa pedicures. Every service is handled with skill and attention to detail so your nails stay healthy and beautiful.
    </p>
    <p>
     Whether you come for a quick mani pedi or a full set of creative designs, our nail artists make sure you enjoy every minute. That is why so many locals call us the best nail salon in Avondale.
    </p>
  </div>

  <Review />
  <Youtube />

  {/* /// Why clients love section /// */}
  <div className="main-client-section">
    <h3>Why We Are Different
What Sets Us Apart from Other Luxury Nail Salons in Avondale</h3>
    <p>
      We believe that every visit here should feel calm, personal, and refreshing. That is why we have designed the space to make you feel cared for from the moment you walk in. If you wonder why people choose us as their trusted spot for artistic nail extensions and a rejuvenating spa experience in Avondale.
    </p>
    <div className="checked-section" id='check'>
      <div className="each-checked-section">
        <h4> Personal Touch in Every Service:</h4>
        <p>
           Each treatment is adjusted to your mood, nail type, and comfort to create a relaxed and friendly experience every time.
        </p>
      </div>
      <div className="each-checked-section">
        <h4> Clean and Comfortable Environment:</h4>
        <p>
         We keep the salon spotless and peaceful, using high-quality tools and products for your safety and relaxation.
        </p>
      </div>
      <div className="each-checked-section">
        <h4> Skilled Artists Who Truly Care:</h4>
        <p>
          LOur nail artists are gentle, creative, and careful, and they focus on giving you beautiful results that last and feel natural.
        </p>
      </div>
      <div className="each-checked-section">
        <h4> Premium Products for Healthy Nails</h4>
        <p>
         Only trusted brands and gentle formulas are used to protect your nails and keep them strong, glossy, and healthy.
        </p>
      </div>
    </div>
    <p id='to-top'>
      We treat every guest like a friend, not a quick appointment. The goal is to help you leave feeling lighter, relaxed, and refreshed.
    </p>
    
    <a href="tel:+16237726276" className='btn'>CONTACT US</a>
  </div>

  {/* /// Second last services page section /// */}
  <div className="services-circle-img-section">
    <div className="section-details-img">
      <h3>Our Story</h3>
      <p>
        Nestled in the heart of Avondale, AZ, our salon began as a small, three-station studio with a dream to create beautiful nails and a warm, welcoming space for every guest. Over the years, it has grown into a 5-star nail salon with twenty talented artists, but the focus has never changed. Every service still values the small touches that make a visit special. From hospital-grade hygiene to custom nail artistry, and from careful attention to detail to genuine connection with each guest, every visit will make you feel personal, relaxing, and enjoyable. It is a place where nail care brings beauty and the sense of pampering to take your experience to the next level.
      </p>
      <Link to={'/booking'} className='btn'>BOOK AN APPOINTMENT</Link>
    </div>

    <div className="service-img-image-section">
      <img src={assets.dip1} alt="" />
    </div>
  </div>

  {/* // Last services page section //// */}
  <div className="services-circle-img-section-second-part">
    
      <div className="service-img-image-section-second-part">
        <img src={assets.png} alt="" />
      </div>
      <div className="section-details-img">
        <h3 id='secod-part-heading'>How to Book Our Mani Pedi Services</h3>
        <p>
         Getting our nail spa services is easy and stress-free. We are located in the heart of Avondale, with plenty of parking right next to the salon. You can drive in from nearby neighborhoods like Biltmore, Camelback East, and Paradise Valley in just a few minutes. Booking a visit is simple, too. You can reserve your spot online or call us directly. Walk-ins are welcome when a nail artist is available, but we recommend booking ahead to make sure you get your preferred time. Come to enjoy a calm and clean space where you can relax while getting a luxurious spa pedicure, manicure, or your favorite SNS nails.
        </p>
        
        <Link to={'/booking'} className='btn'>BOOK AN APPOINTMENT</Link>
      </div>
    </div>

  <Ans minId={1} maxId={30} />
</>

  )
}

export default About