import React from 'react'
import AllHero from '../../components/AllHero'
import { SlArrowLeft } from "react-icons/sl";
import { SlArrowRight } from "react-icons/sl";
import { IoStarSharp } from "react-icons/io5";
import { BsFillPatchCheckFill } from "react-icons/bs";
import { FaYoutube } from "react-icons/fa";
import './service.css'
import assets from '../../assets/assets'
import Review from '../../components/review';
import Youtube from '../../components/youtube';
import Ans from '../../components/Ans';
import { Link } from 'react-router-dom';
import { FaLongArrowAltRight } from "react-icons/fa";
import { FaCircleCheck } from "react-icons/fa6";
import GreenSec from '../../components/GreenSec';

const Acrylic = () => {
  return (
    <>
      <AllHero title={"Acrylic Nails"} current={"Acrylic Nails in Avondale"}/>
      <div className="services-main-pages">
  <h3>Give Your Nails a Fresh New Look with Beautiful Acrylic Designs
</h3>
  <p>Tired of the same old look? It might be time to treat yourself to something fresh and stylish. Element Nail Bar offers a full acrylic nail service in phoenix that turns simple nails into elegant, eye-catching works of art. From classy acrylic overlays to creative acrylic nail designs, our professional nail artists meticulously take care of every detail to ensure your nails look flawless and feel strong.</p>
  
  <p>If you’re wondering how often to maintain them, a refill every 2–3 weeks keeps your acrylics looking neat and lasting longer.</p>
  
  <p>Our salon isn’t just about nails — it’s about personal style and confidence. Whether you’re trying a new shape, adding color, or exploring a bold new acrylic nail design, we’ll help you find a look that fits your personality. Our team uses safe, quality products and precise techniques to protect your natural nails while giving them the perfect finish.</p>
  
  <p>Clients also ask how long to rest natural nails between sets. We usually suggest giving them a short break of about one to two weeks to keep them healthy and strong. We keep everything simple — clear pricing, friendly service, and results that speak for themselves. When you’re ready for long-lasting, beautiful acrylic nails, book your appointment with our professional nail artists today and see how a little change can make a big difference.</p>
</div>

    <Review/>
    <Youtube/>

    {/* /// why clients love section /// */}
    <div className="main-client-section">
  <h3>Why Choose Our Avondale
Acrylic Nail Salon</h3>
  <p>Wondering why our acrylic nail salon is the go-to destination for flawless nails? It’s simple — we combine creativity, skill, and a commitment to giving every client a look they love. Our professional acrylic nails are designed to be long-lasting, stylish, and perfectly tailored to your personality.</p>
  <div className="checked-section" id='check'>
    <div className="each-checked-section">
      <h4><FaCircleCheck />  Personalized Acrylic Nail Designs –</h4>
      <p>From elegant, understated styles to bold and trendy looks, our skilled team crafts acrylic nail designs that reflect your unique taste.</p>
    </div>
    <div className="each-checked-section">
      <h4><FaCircleCheck />  Versatile Styles for Every Preference –</h4>
      <p>Whether you like short, classic nails or long, dramatic acrylics, we provide options in every shape and length.</p>
    </div>
    <div className="each-checked-section">
      <h4><FaCircleCheck />  Durable, Long-Lasting Nails –</h4>
      <p>Enjoy strong, chip-resistant nails that maintain a flawless finish for weeks.</p>
    </div>
    <div className="each-checked-section">
      <h4><FaCircleCheck /> Safe and Hygienic Environment –</h4>
      <p>We prioritize cleanliness and safety, so you can relax while we create your perfect nails.</p>
    </div>
  </div>
  <p id='to-top'>Experience the difference of truly personalized professional acrylic nails. Booking your appointment is easy — simply visit our website, choose the service you want, and select a time that works best for you. You can also call us directly to reserve your spot.</p>
  <a href="tel:+16237726276" className='btn'>CONTACT US</a>
</div>

    {/* /// second last services page section /// */}
    <div className="services-circle-img-section">
      <div className="section-details-img">
    <h3>Expertly Crafted Acrylic Nails in Avondale</h3>
    <p>Every set of nails created in our Acrylic Nail Salon Scottsdale showcases the skill and creativity of our team. From delicate, elegant touches to bold nail art, each design is carefully crafted to reflect your personality. Whether it’s a flawless acrylic fill or a full set of custom acrylics, the results highlight durability, beauty, and attention to detail.</p>
    <p>The results speak for themselves — nails that feel strong, look polished, and truly express your individual style. Our work reflects the dedication and precision we put into every manicure, leaving clients confident and ready to make a statement wherever they go.</p>
    <Link to={'/booking'} className='btn'>BOOK AN APPOINTMENT</Link>
</div>

      <div className="service-img-image-section">
        <img src={assets.dip1} alt="" />
      </div>
    </div>

    {/* //last services page section //// */}
    <div className="services-circle-img-section-second-part">
   
        
    <div className="service-img-image-section-second-part">
        <img src={assets.png} alt="" />
      </div>
      <div className="section-details-img">
        <h3 id='secod-part-heading'>Your Safety, Our Priority</h3>
<p>Cleanliness and safety are at the heart of every acrylic nail service in Arcadia. Our nail salon follows strict hygiene protocols to ensure every client feels comfortable and protected. From sterilized tools to safe application techniques, we take every measure to maintain a healthy environment. Whether you’re getting a full set or acrylic nail extensions, you can relax knowing your nails are crafted with care, precision, and the highest health standards.</p>

        <Link to={'/booking'} className='btn'>BOOK AN APPOINTMENT</Link>
      </div>
      </div>
    <GreenSec />
    <Ans minId={1} maxId={12} />
    </>
  )
}


export default Acrylic