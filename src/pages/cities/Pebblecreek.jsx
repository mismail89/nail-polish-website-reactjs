import React from 'react'
import assets from '../../assets/assets'
import './cities.css'
import AllHero from '../../components/AllHero'
import Review from '../../components/review'

const Pebblecreek = () => {
  return (
    <>
    <AllHero title={"Pebblecreek"} current={"Pebblecreek"} />
      <div className='main-city-section bg-cl'>
    {/* ///// first section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Get Stunning, Long-Lasting Acrylic Nails in Pebblecreek</h3>
            <p>Looking for a trusted nail salon in Pebblecreek that delivers elegance and durability? Element Nail Bar is your go-to destination for acrylic nails that are both beautiful and resilient. Our talented nail technicians craft designs that match your personality, from subtle sophistication to bold statement styles.</p>
            <p>We use premium acrylic products to ensure every nail set is strong, smooth, and polished to perfection. Whether you want soft neutrals, vibrant colors, or custom nail art, we create looks that elevate your style and confidence.</p>
            <p>Popular acrylic styles among our Pebblecreek clients include:</p>
            <div className='list'>
                <li>French tips – timeless and classy for any occasion.</li>
                <li>Bold color pops – trendy, eye-catching designs.</li>
                <li>Natural elegance – minimalistic, professional finishes.</li>
                <li>Custom art – hand-crafted designs tailored to you.</li>
            </div>
            <p>Visit Element Nail Bar in Pebblecreek to experience precision, creativity, and luxury in every acrylic nail set.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct6} alt="Acrylic Nails in Pebblecreek" />
        </div>
    </div>

    {/* ///// second section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct6} alt="Pebblecreek Nail Salon" />
        </div>
        <div className="city-first-section">
            <h3>Custom Acrylic Nail Designs in Pebblecreek</h3>
            <p>At Element Nail Bar Pebblecreek, we specialize in creating acrylic nails that reflect your individual style while maintaining strength and longevity. From classic elegance to artistic flair, our team ensures each set is flawlessly applied and tailored to your preferences.</p>
            <p>We offer personalized consultations, helping you select shapes, colors, and designs that complement your lifestyle. With high-quality materials and expert techniques, your nails will stay stunning and chip-free for weeks.</p>
            <p>Whether preparing for a special event or just wanting everyday elegance, our Pebblecreek salon delivers professional results in a relaxing, welcoming environment.</p>
            <p>Discover why Element Nail Bar is the trusted choice for acrylic nails in Pebblecreek.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>

    {/* ///// third section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Strong, Stylish, and Beautiful Acrylic Nails in Pebblecreek</h3>
            <p>Looking for acrylic nails that combine beauty and durability? Element Nail Bar in Pebblecreek provides expertly sculpted nails that enhance your natural elegance and keep up with your lifestyle. Each nail is carefully shaped, polished, and finished to perfection.</p>
            <p>We offer a wide variety of design options—from soft, neutral tones to bold, creative nail art. Whatever your preference, our team will make your nails a true reflection of your personal style.</p>
            <p>Some favorite Pebblecreek acrylic looks include:</p>
            <div className='list'>
                <li>Ombre gradients – smooth transitions for a chic, modern look.</li>
                <li>Glitter accents – add sparkle for special occasions or fun nights out.</li>
                <li>Matte finishes – sleek and contemporary elegance.</li>
                <li>Hand-painted art – personalized designs for a unique touch.</li>
            </div>
            <p>At Element Nail Bar, every set of acrylics is a work of art. Visit our Pebblecreek salon to experience creative, professional, and long-lasting nails.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct6} alt="Acrylic Nail Designs in Pebblecreek" />
        </div>
    </div>

    {/* ///// fourth section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct6} alt="Element Nail Bar Pebblecreek" />
        </div>
        <div className="city-first-section">
            <h3>Pebblecreek’s Premier Acrylic Nail Salon</h3>
            <p>Element Nail Bar proudly serves Pebblecreek with professional, high-quality acrylic nail services. We focus on precision, creativity, and customer satisfaction to ensure every visit leaves your nails flawless and beautiful.</p>
            <p>Our experienced nail artists keep up with the latest trends and techniques to deliver unique, personalized nail designs. From sculpted shapes to intricate art, every set is crafted with care for long-lasting elegance.</p>
            <p>Known for our attention to detail, relaxing atmosphere, and premium results, Element Nail Bar is Pebblecreek’s trusted choice for acrylic nails.</p>
            <p>Book your appointment today and experience the perfect combination of style, strength, and beauty at our Pebblecreek location.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>
</div>
<Review />
<div className="map-container" id="map">
<iframe
        title="El Mirage Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d214007.49069301407!2d-112.4424294!3d33.4668679!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b47644735e4b7%3A0x6a13ad78145e4404!2sPebbleCreek%2C%20Goodyear%2C%20AZ!5e1!3m2!1sen!2sus!4v1731400000008!5m2!1sen!2sus"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
</div>
    </>
  )
}

export default Pebblecreek