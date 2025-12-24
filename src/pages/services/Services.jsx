import React from 'react'
import AllHero from '../../components/AllHero'
import { SlArrowLeft } from "react-icons/sl";
import { SlArrowRight } from "react-icons/sl";
import { IoStarSharp } from "react-icons/io5";
import { BsFillPatchCheckFill } from "react-icons/bs";
import { FaYoutube } from "react-icons/fa";
import { FaLongArrowAltRight } from "react-icons/fa";

import './service.css'
import assets from '../../assets/assets'
import Review from '../../components/review';
import Youtube from '../../components/youtube';
import Ans from '../../components/Ans';
import { Link, Links } from 'react-router-dom';
import { FaCircleCheck } from "react-icons/fa6";
import GreenSec from '../../components/GreenSec';

const Services = () => {
  return (

    <>
      <AllHero title={"Dip Nails"} current={"Dip Nails in Avondale"}/>
      <div className="services-main-pages">
  <h3>Your Go-To Spot for Long-Lasting SNS Nails in Avondale</h3>
  <p>Looking for the best Dip nails phoenix and Arcadia has to offer? Element Nail Bar knows your nails are more than just an accessory—they’re a statement of your style. That’s why we focus on SNS nails and dip powder manicures, giving you a long-lasting, strong, and gorgeous look that suits your life.</p>
  
  <p>Our SNS Manicure is designed to stay flawless for three to four weeks, with minimal risk of chipping. It’s not only more durable than traditional polish but also healthier for your natural nails, providing added strength and comfort. Whether you love soft, understated tones for everyday wear or bold, vibrant colors for a statement look, our extensive SNS color palette has something for everyone.</p>
  
  <p>Every service is delivered by skilled nail artists who prioritize precision and care. We maintain the highest standards of hygiene, using fully sanitized tools and medical-grade safety practices. Our trusted techniques ensure your nails look perfect and you feel completely relaxed at our SNS nail salon in Avondale.</p>
  
  <p>Curious why so many locals consider us the best SNS nail salon? Call us to Book your appointment today and enjoy an SNS manicure that combines style, strength, and long-lasting beauty—perfect for anyone searching for Dip Powder nails near me.</p>
</div>

    <Review/>
    <Youtube/>

    {/* /// why clients love section /// */}
    <div className="main-client-section">
  <h3>Why Clients Love Our Salon for SNS Nails in Avondale</h3>
  <p>When you’re looking for the best SNS nail salon has to offer, Element Nail Bar is the go-to spot for flawless, long-lasting nails. We believe your nails should look amazing and feel healthy at the same time. That’s why our SNS nail salon focuses on manicures that blend beauty, strength, and comfort in every step.</p>
  <div className="checked-section" id='check'>
    <div className="each-checked-section">
      <h4><FaCircleCheck /> Clean & Safe Products:</h4>
      <p>Your nail health matters to us. We use premium, toxin-free SNS powders that are gentle on your natural nails and completely free from harsh chemicals like formaldehyde or toluene.</p>
    </div>
    <div className="each-checked-section">
      <h4><FaCircleCheck />  Vitamin-Enriched Formula</h4>
      <p>Every SNS Manicure in Arcadia is packed with vitamins and calcium to promote stronger, healthier nails over time.</p>
    </div>
    <div className="each-checked-section">
      <h4 id='over-line'><FaCircleCheck />  Lightweight & Durable Finish</h4>
      <p>Our SNS nails give you the best of both worlds—lightweight comfort and long-lasting durability. The result? Nails that stay shiny and chip-free for weeks.</p>
    </div>
    <div className="each-checked-section">
      <h4><FaCircleCheck /> Endless Shades to Explore</h4>
      <p>From everyday neutrals to bold, bright tones, we offer a wide range of SNS colors to help you match your mood and personal style.</p>
    </div>
  </div>
  <p id='to-top'>You’ll always be treated with care and attention at Element Nail Bar. Our licensed nail artists take the time to understand what you want and tailor every service to you. It’s not just about getting your nails done—it’s about feeling pampered and walking out with a look you love.</p>
  <Link to={'/booking'} className='btn'>CONTACT US</Link>
</div>

    {/* /// second last services page section /// */}
    <div className="services-circle-img-section">
      <div className="section-details-img">
    <h3>What You Get When You Book With Us</h3>
    <p>We bring you the perfect balance of beauty and durability through our SNS nails. Our gentle prep, precise application, and safe removal process make every SNS Manicure feel light, smooth, and long-lasting. If you’re after nails that stay flawless and chip-free for weeks, our SNS nail salon is the place to be.</p>
    <p>Unlike regular polish, dip powder nails add strength and structure to your natural nails, giving them extra protection while still looking elegant. That’s why clients across Arcadia trust us as their go-to destination for beautiful, lasting results.</p>
    <p>Our team of trained nail technicians focuses on every detail, ensuring your nails not only look perfect but feel comfortable too. The process is quick, gentle, and leaves you with a clean, glossy finish that can last up to three to four weeks.</p>
    <Link to={'/booking'} className='btn'>BOOK AN APPOINTMENT</Link>
</div>

      <div className="service-img-image-section">
        <img src={assets.dip1} alt="" />
      </div>
    </div>

    {/* //last services page section //// */}
    <div className="services-circle-img-section-second-part">
    
    <div className="service-img-image-section-second-part">
        <img src={assets.bul5} alt="" />
      </div>
      <div className="section-details-img">
        <h3 id='secod-part-heading'>Get Natural-Looking SNS Nails in Avondale</h3>
<p>We create SNS nails that look elegant and feel light. Our dip powder technique gives a smooth, breathable finish that lasts for weeks without chipping. Unlike thick extensions, SNS manicures stay comfortable and natural while adding extra strength to your nails.</p>
<p>Choose from a wide range of stunning SNS nail colors to match your mood or outfit. Perfect for daily wear or special occasions, our SNS nails are beautiful, durable, and easy to maintain. Book your appointment today for effortlessly polished nails.</p>

        <a href='https://maps.app.goo.gl/d1a5vEDXMxcEuwsv5' className='btn'>GET DIRECTION</a>
      </div>
      </div>

    <div className="ans-question-services-section bg-cl">
    <div>
    </div>
    </div>
    <GreenSec/>
      <Ans/>
    </>
  )
}


export default Services