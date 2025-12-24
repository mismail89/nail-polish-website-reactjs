import React from 'react'
import assets from '../../assets/assets'
import AllHero from '../../components/AllHero'
import Review from '../../components/review'

import './cities.css'
const Peoria = () => {
  return (
    <>
    <AllHero title={"Peoria"} current={"Peoria"} />
      <div className='main-city-section bg-cl'>
    {/* ///// first section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Transform Your Style with Elegant Acrylic Nails in Peoria</h3>
            <p>Looking for a premier nail salon in Peoria that combines style, durability, and creativity? Element Nail Bar is your go-to destination for acrylic nails that are both strong and stunning. Our experienced technicians craft designs to reflect your personality, from subtle elegance to bold statements.</p>
            <p>Using top-quality acrylics, we ensure every nail set is smooth, durable, and polished to perfection. Whether you desire soft tones, vibrant colors, or intricate custom designs, our team will help you achieve nails that turn heads and boost your confidence.</p>
            <p>Our most popular acrylic styles in Peoria include:</p>
            <div className='list'>
                <li>Classic French tips – timeless and sophisticated for any occasion.</li>
                <li>Bright, bold colors – perfect for making a statement.</li>
                <li>Natural, professional looks – chic and understated for work or everyday wear.</li>
                <li>Custom art – hand-crafted designs that express your individuality.</li>
            </div>
            <p>Visit Element Nail Bar in Peoria to experience acrylic nails that combine beauty, strength, and style in every set.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct7} alt="Acrylic Nails in Peoria" />
        </div>
    </div>

    {/* ///// second section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct7} alt="Peoria Nail Salon" />
        </div>
        <div className="city-first-section">
            <h3>Custom Acrylic Nail Designs Tailored for Peoria Clients</h3>
            <p>At Element Nail Bar Peoria, we specialize in designing acrylic nails that reflect your unique style while staying strong and long-lasting. Whether you want simple elegance or detailed, artistic designs, our experts ensure every nail set is flawlessly applied and personalized to your preference.</p>
            <p>We provide consultations to help you choose the perfect shape, color, and design to suit your lifestyle. With our high-quality materials and precision techniques, your nails will remain stunning and chip-free for weeks.</p>
            <p>Our Peoria clients love the variety of options we offer, from everyday chic to glamorous statement nails.</p>
            <p>Experience why Element Nail Bar is the trusted destination for acrylic nails in Peoria.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>

    {/* ///// third section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Strong, Stylish, and Trendy Acrylic Nails in Peoria</h3>
            <p>Looking for acrylic nails that perfectly blend style and durability? At Element Nail Bar in Peoria, we craft nails that enhance your natural beauty while staying strong and long-lasting. Every nail is meticulously shaped, polished, and finished for a flawless look.</p>
            <p>We offer a wide range of design options—from soft, neutral tones to bold, creative patterns. Whether you’re preparing for a special event or want everyday elegance, we deliver professional results that reflect your personal style.</p>
            <p>Some favorite acrylic looks among our Peoria clients include:</p>
            <div className='list'>
                <li>Ombre gradients – smooth transitions for a modern, chic appearance.</li>
                <li>Glitter accents – subtle sparkle for festive occasions or nights out.</li>
                <li>Matte finishes – contemporary elegance with a soft touch.</li>
                <li>Hand-painted nail art – unique, personalized designs for every client.</li>
            </div>
            <p>Step into Element Nail Bar Peoria and discover acrylic nails that are as artistic as they are durable.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct7} alt="Acrylic Nail Designs in Peoria" />
        </div>
    </div>

    {/* ///// fourth section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct7} alt="Element Nail Bar Peoria" />
        </div>
        <div className="city-first-section">
            <h3>Peoria’s Top Choice for Premium Acrylic Nail Services</h3>
            <p>Element Nail Bar proudly serves Peoria with expert acrylic nail services that combine creativity, precision, and durability. Our focus is on delivering beautiful, long-lasting nails while ensuring a relaxing and professional experience for every client.</p>
            <p>Our nail artists stay ahead of the latest trends and techniques, creating personalized designs that are both stylish and practical. From sculpted shapes to intricate details, every nail is crafted to perfection.</p>
            <p>Known for our attention to detail, warm atmosphere, and high-quality results, Element Nail Bar is the preferred destination for acrylic nails in Peoria.</p>
            <p>Book your appointment today and see how our premium acrylic nail services can transform your style and confidence.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>
</div>
<Review />
<div className="map-container" id="map">
<iframe
        title="El Mirage Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d163927.95864766155!2d-112.32483054999999!3d33.753932500000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b5ae6de3cc901%3A0xd3dfa520c130189d!2sPeoria%2C%20AZ%2C%20USA!5e1!3m2!1sen!2s!4v1762947008605!5m2!1sen!2s"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
</div>
    </>
  )
}

export default Peoria