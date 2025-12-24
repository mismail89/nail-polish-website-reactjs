import React from 'react'
import assets from '../../assets/assets'
import AllHero from '../../components/AllHero'
import Review from '../../components/review'

import './cities.css'
const Suncity = () => {
  return (
    <>
    <AllHero title={"Sun City"} current={"Sun City"} />
      <div className='main-city-section bg-cl'>
    {/* ///// first section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Turn Heads with Beautiful and Durable Acrylic Nails in Sun City</h3>
            <p>Looking for the best place in Sun City to get flawless acrylic nails? At Element Nail Bar, we specialize in crafting elegant, long-lasting acrylic sets that enhance your natural beauty. Our skilled technicians combine artistry and precision to create nails that suit your unique personality and style.</p>
            <p>From timeless French manicures to trendy color blends and sparkling designs, our acrylic services are tailored to meet your preferences. Each application uses premium-quality products that ensure durability, comfort, and a perfect finish every time.</p>
            <p>Our most popular acrylic nail designs in Sun City include:</p>
            <div className='list'>
                <li>Elegant everyday sets – simple, stylish nails for any occasion.</li>
                <li>Glamorous party looks – bold, colorful designs that shine bright.</li>
                <li>Professional finishes – subtle tones ideal for a polished appearance.</li>
                <li>Seasonal art – festive, trend-inspired designs that express your mood.</li>
            </div>
            <p>At Element Nail Bar, your satisfaction is our top priority. Visit our Sun City salon and enjoy acrylic nails that are as strong as they are stunning.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct8} alt="Acrylic Nails in Sun City" />
        </div>
    </div>

    {/* ///// second section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct8} alt="Sun City Nail Salon" />
        </div>
        <div className="city-first-section">
            <h3>Experience Top-Tier Acrylic Nail Services in Sun City</h3>
            <p>At Element Nail Bar in Sun City, we bring creativity and craftsmanship together to deliver stunning acrylic nails that last. Our salon offers a luxurious experience where style meets precision. Whether you want a soft neutral look or bold nail art, our experts can make your vision come to life.</p>
            <p>We use only the highest-grade acrylic products to ensure a smooth, chip-resistant finish. Each nail is shaped to perfection and polished with care, giving you long-lasting results you’ll love showing off.</p>
            <p>Our technicians take pride in staying up to date with the latest styles and techniques, so you always leave with nails that are trendy, strong, and gorgeous. From classic shapes to creative custom work, every detail is handled with expert attention.</p>
            <p>Discover why Sun City residents choose Element Nail Bar for acrylic nail services that combine comfort, quality, and style.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>

    {/* ///// third section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Personalized Acrylic Nail Designs for Every Style in Sun City</h3>
            <p>At Element Nail Bar, we know that great nails are more than just a beauty trend—they’re a form of self-expression. Our acrylic nail services in Sun City are designed to help you stand out while keeping your nails strong, sleek, and stunning.</p>
            <p>Each appointment begins with a personalized consultation, ensuring we understand your desired shape, color, and finish. Whether you love minimalist looks or vibrant, show-stopping designs, our talented artists will bring your ideas to life.</p>
            <p>Some of our most-loved styles among Sun City clients include:</p>
            <div className='list'>
                <li>Ombré perfection – smooth blends that add a modern touch.</li>
                <li>Glitter and glam – sparkle-filled designs for special occasions.</li>
                <li>Natural elegance – polished looks with subtle tones and shine.</li>
                <li>Custom artistry – hand-painted nails tailored to your vision.</li>
            </div>
            <p>Our acrylic nails not only look incredible but are built to last. Visit Element Nail Bar in Sun City to enjoy the perfect balance of strength, beauty, and creativity.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct8} alt="Acrylic Nail Designs in Sun City" />
        </div>
    </div>

    {/* ///// fourth section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct8} alt="Element Nail Bar Sun City" />
        </div>
        <div className="city-first-section">
            <h3>Sun City’s Trusted Destination for Stunning Acrylic Nails</h3>
            <p>Element Nail Bar proudly serves Sun City with expert acrylic nail services that combine elegance, precision, and care. Our goal is to give every client nails that not only look beautiful but also feel comfortable and last for weeks without chipping.</p>
            <p>Whether you’re preparing for a big event or simply treating yourself to a well-deserved beauty session, our friendly and professional staff will make sure you leave feeling pampered and confident.</p>
            <p>We offer a wide range of acrylic styles—from timeless French tips to intricate nail art—crafted with premium products and expert techniques. Each visit to our salon is a chance to relax, refresh, and reveal your best self.</p>
            <p>Book your appointment today and find out why Sun City locals love Element Nail Bar for top-quality acrylic nail designs that inspire confidence and style.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>
</div>
<Review />
<div className="map-container" id="map">
<iframe
        title="El Mirage Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d214427.92052820463!2d-112.328006!3d33.597832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b47644735e4b7%3A0x6a13ad78145e4404!2sSun%20City%2C%20AZ!5e1!3m2!1sen!2sus!4v1731400000004!5m2!1sen!2sus"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
</div>
    </>
  )
}

export default Suncity