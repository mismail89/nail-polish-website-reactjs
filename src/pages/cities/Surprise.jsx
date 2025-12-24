import React from 'react'
import assets from '../../assets/assets'
import AllHero from '../../components/AllHero'
import Review from '../../components/review'

import './cities.css'
const Surprise = () => {
  return (
    <>
    <AllHero title={"Surprise"} current={"Surprise"} />
        <div className='main-city-section bg-cl'>
    {/* ///// first section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Show Off Stunning Acrylic Nails in Surprise – Crafted Just for You</h3>
            <p>If you’re in Surprise and looking for the perfect place to get elegant, long-lasting acrylic nails, Element Nail Bar is your go-to destination. Our salon blends creativity, precision, and top-quality products to deliver flawless results every time. Acrylic nails are the ultimate choice for anyone wanting durable, beautiful nails that highlight their individuality.</p>
            <p>Whether you prefer a natural and polished finish or bold, artistic designs, our skilled technicians customize every set to fit your personality and lifestyle. From subtle shades to trendy textures and glittery glam, your nails will look stunning for weeks on end.</p>
            <p>Popular acrylic nail ideas at our Surprise salon include:</p>
            <div className='list'>
                <li>Classic elegance – neutral tones and French tips for timeless beauty.</li>
                <li>Party glam – bold, colorful styles that turn heads instantly.</li>
                <li>Professional polish – soft hues for a refined, work-ready look.</li>
                <li>Seasonal trends – designs inspired by current colors and fashion.</li>
            </div>
            <p>At Element Nail Bar, we take pride in offering strong, chip-resistant acrylic nails that stay flawless with proper care. Visit our salon in Surprise today and experience a perfect balance of luxury, style, and comfort.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct9} alt="Acrylic Nails in Surprise" />
        </div>
    </div>

    {/* ///// second section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct9} alt="Surprise Nail Salon" />
        </div>
        <div className="city-first-section">
            <h3>Experience Expert Acrylic Nail Services in Surprise at Element Nail Bar</h3>
            <p>At Element Nail Bar in Surprise, we believe every client deserves nails that are both durable and dazzling. Our acrylic nail services are designed to help you express your personal style with confidence. From natural tones to vibrant patterns, our nail artists bring creativity and craftsmanship to every set.</p>
            <p>We use only professional-grade products to ensure a smooth, glossy finish that lasts. Each appointment begins with a detailed consultation so we can tailor your design, shape, and color exactly how you want it.</p>
            <p>Whether you’re getting ready for a special event, vacation, or just want to treat yourself, our acrylic nail services in Surprise are the perfect way to upgrade your look. Relax, unwind, and let us transform your nails into true works of art.</p>
            <p>Visit Element Nail Bar today and discover why our clients in Surprise keep coming back for our exceptional service and creative flair.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>

    {/* ///// third section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Strong, Stylish, and Stunning – Acrylic Nails Perfected in Surprise</h3>
            <p>Looking for acrylic nails that last and look amazing? Element Nail Bar in Surprise specializes in high-quality acrylics that combine beauty with durability. Our expert nail technicians are passionate about creating custom designs that suit your personal style, whether you prefer something subtle or full of sparkle.</p>
            <p>Every service is performed with care, precision, and top-of-the-line products to ensure your nails remain strong and beautiful for weeks. With endless design options, we can bring your dream nails to life — from soft ombrés to bold geometric patterns.</p>
            <p>Client favorites in Surprise include:</p>
            <div className='list'>
                <li>Minimalist styles – clean and classy nails for any outfit.</li>
                <li>Festival designs – colorful, expressive nails for fun occasions.</li>
                <li>Luxury looks – metallics, rhinestones, and creative finishes.</li>
                <li>Everyday glam – simple designs that add effortless beauty.</li>
            </div>
            <p>At Element Nail Bar, we don’t just create nails — we create confidence. Stop by our salon in Surprise to experience acrylic nail artistry that truly stands out.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct9} alt="Acrylic Nail Designs in Surprise" />
        </div>
    </div>

    {/* ///// fourth section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct9} alt="Element Nail Bar Surprise" />
        </div>
        <div className="city-first-section">
            <h3>Surprise’s Top Choice for Flawless and Fashionable Acrylic Nails</h3>
            <p>At Element Nail Bar, we’re proud to be one of Surprise’s most trusted destinations for premium acrylic nail services. Our team of talented artists is dedicated to delivering stunning, durable nails that make a lasting impression.</p>
            <p>Each visit to our salon is designed to be relaxing and rejuvenating. From shaping and sculpting to polishing and detailing, we handle every step with precision and care. The result? Nails that are perfectly tailored to your preferences — strong, stylish, and beautiful.</p>
            <p>We’re passionate about helping you express yourself through creative nail art that reflects your mood and personality. With our advanced techniques and wide selection of colors, you’ll always find a look you love.</p>
            <p>Book your appointment today and see why residents of Surprise choose Element Nail Bar for the best in acrylic nail care and design.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>
</div>
<Review />
<div className="map-container" id="map">
<iframe
        title="El Mirage Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d214317.16596231858!2d-112.4624097!3d33.6292337!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b484f7eaf15b7%3A0x40475aa1c4f6a8a1!2sSurprise%2C%20AZ!5e1!3m2!1sen!2sus!4v1731400000003!5m2!1sen!2sus"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
</div>
    </>
  )
}

export default Surprise