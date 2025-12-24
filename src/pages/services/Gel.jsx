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


const Gel = () => {
  return (
    <>
      <AllHero title={"Gel x Nails"} current={"Gel x Nails in Avondale"}/>
      <div className="services-main-pages">
  <h3>Why Gel-X Nails in Avondale Are a Must-Try</h3>
  <p>If you’re looking for nails that are strong, stylish, and gentle on your natural nails, our best Gel X nails Phoenix and Scottsdale services are the ideal choice. Element Nail Bar offers lightweight, durable extensions that give your nails a polished, elegant look while keeping them healthy in Arcadia. Perfect for anyone who wants long-lasting beauty without sacrificing comfort, Gel-X nails have quickly become a favorite for clients in the area.</p>
  
  <p>Lightweight and Natural One of the biggest benefits of Gel-X nail is how natural and light they feel. Unlike traditional acrylics, these gel tips sit comfortably on your nails, letting you enjoy beautiful extensions without any heaviness or restriction.</p>
  
  <p>Strong and Long-Lasting Gel-X nails are designed to last. With proper care, your nails maintain their shape, shine, and smooth finish for weeks. From simple, elegant designs to bold, creative styles, your nails stay flawless longer than standard options.</p>
  
  <p>Custom Designs for Every Style Every set is customized to suit your taste at our Gel-X nail salon in Arcadia. Choose from a wide range of colors, shapes, and designs to reflect your personality. Whether you want understated elegance or eye-catching nails, we create a look that’s uniquely yours.</p>
  <p>Gentle on Your Natural Nails Our Gel-X nails are not only stylish—they’re gentle. They reduce stress on your natural nails, giving them support while keeping them healthy. You get the perfect balance of strength, care, and beauty in every set.</p>
  <p>Fast and Flawless Application Our skilled technicians ensure every set is applied smoothly and evenly. Bubble-free finishes and quick application mean you can leave the nail salon with stunning nails in no time.</p>
  <p>Experience the difference with Gel-X nails —beautiful, durable, and personalized to suit your style. Book online now and enjoy nails that look amazing and feel effortless.</p>
</div>

    <Review/>
    <Youtube/>

    {/* /// why clients love section /// */}
    <div className="main-client-section">
  <h3>Stunning Gel-X Nail Designs at
Our Avondale Gel Nail Salon</h3>
  <p>Ready to give your nails a fresh, stylish upgrade? Element Nail Salon creates custom Gel-X nail designs that are long-lasting, elegant, and made just for you. Whether you love soft and natural tones or bold and trendy looks, our team crafts every detail with care using premium products and expert techniques.</p>
  <div className="checked-section" id='check'>
    <div className="each-checked-section">
      <h4><FaCircleCheck />  French Elegance</h4>
      <p>A timeless favorite, our Gel-X nails with French designs add a clean, classic touch. Perfect for everyday wear or special occasions, this look pairs simplicity with sophistication.</p>
    </div>
    <div className="each-checked-section">
      <h4><FaCircleCheck /> Ombré Perfection</h4>
      <p>Blend soft colors seamlessly with our ombré designs. This elegant fade effect adds dimension and creativity to your custom Gel-X nail designs.</p>
    </div>
    <div className="each-checked-section">
      <h4><FaCircleCheck /> Chrome Shine</h4>
      <p>For those who love a bold, modern vibe, our Gel-X nail extensions’ chrome finish delivers high-shine glamour that catches every bit of light.</p>
    </div>
    <div className="each-checked-section">
      <h4><FaCircleCheck /> Minimal Chic</h4>
      <p>Prefer something subtle? Our minimal styles use gentle shades and simple accents for a natural, effortless look that lasts beautifully.</p>
    </div>
  </div>
  <p id='to-top'>Experience the best of Gel X nails Scottsdale—where every design is made to enhance your personality. Contact us or visit our nail salon today and let our experts create nails that look stunning and feel amazing.</p>
  <a href="tel:+16237726276" className='btn'>CONTACT US</a>
</div>

    {/* /// second last services page section /// */}
    <div className="services-circle-img-section">
      <div className="section-details-img">
    <h3>How to Refill & Refresh Your Gel-X Nails</h3>
    <p>Wondering how long your Gel-X nail extensions in Avondale can last? With the right care and regular upkeep, your nails can stay flawless for weeks. At our salon, we offer easy maintenance and refill services designed to keep your gel-X nails strong, shiny, and beautiful. Whether you’re wearing soft neutrals or custom Gel-X nail designs, our technicians carefully reshape, polish, and restore every set to perfection. Each refill keeps your nails looking like new while protecting your natural nails underneath.</p>
    <p>Our work reflects the care and precision we put into every refill. Our skilled team refreshes your Gel-X nail extensions using gentle, professional techniques that ensure a smooth, even finish without damage. Book your refill appointment today and keep your gel-X nails looking stunning, stylish, and ready to shine every day.</p>
    
    <Link to={'/booking'} className='btn'>BOOK AN APPOINTMENT</Link>
</div>

      <div className="service-img-image-section">
        <img src={assets.dip1} alt="" />
      </div>
    </div>

    {/* //last services page section //// */}
    <div className="services-circle-img-section-second-part">
    
    <div className="service-img-image-section-second-part">
        <img src={assets.bul4} alt="" />
      </div>
      <div className="section-details-img">
        <h3 id='secod-part-heading'>Easy Removal Process at Our Nail Salon in Avondale</h3>
<p>Proper removal is key to keeping your nails healthy. At our salon, we use safe, gentle methods to remove your long-lasting Gel-X nails in Arcadia without harming your natural nails. Our trained technicians carefully soak and lift the gel to protect nail strength and smoothness. Thinking about doing it yourself? It’s best not to. DIY removal can cause breakage or thinning. Visit us instead for a safe, professional process that prepares your nails perfectly for your next set of designer Gel-X nails.

</p>


        <Link to={'/booking'} className='btn'>BOOK AN APPOINTMENT</Link>
      </div>
      </div>
    <Ans/>
    <GreenSec />
    </>
  )
}


export default Gel