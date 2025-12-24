import React from 'react'
import assets from '../../assets/assets'
import AllHero from '../../components/AllHero'
import Review from '../../components/review'

import './cities.css'
const Tolleson = () => {
  return (
    <>
    <AllHero title={"Tolleson"} current={"Tolleson"} />
        <div className='main-city-section bg-cl'>
    {/* ///// first section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Enhance Your Beauty with Elegant and Long-Lasting Acrylic Nails in Tolleson</h3>
            <p>Searching for a trusted nail salon in Tolleson that creates stunning, durable acrylic nails? Element Nail Bar is your go-to destination for custom designs and expert craftsmanship. Our talented nail artists are dedicated to helping you achieve nails that match your personality, whether you want something classic or bold and modern.</p>
            <p>We use premium acrylic products that deliver strength, shine, and comfort. From timeless French tips to detailed hand-painted art, our acrylic nail services are tailored to your style and occasion. You’ll leave our salon with nails that look flawless and feel fantastic.</p>
            <p>Our Tolleson clients love these acrylic nail trends:</p>
            <div className='list'>
                <li>Soft glam – elegant nudes and blush tones that exude sophistication.</li>
                <li>Bold designs – vibrant colors and patterns that make a statement.</li>
                <li>Professional chic – simple, clean nails perfect for daily wear.</li>
                <li>Custom art – unique, creative looks designed exclusively for you.</li>
            </div>
            <p>At Element Nail Bar, we believe every client deserves nails that are as unique as they are. Visit our Tolleson salon and enjoy acrylic nails that are strong, beautiful, and built to last.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct10} alt="Acrylic Nails in Tolleson" />
        </div>
    </div>

    {/* ///// second section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct10} alt="Tolleson Nail Salon" />
        </div>
        <div className="city-first-section">
            <h3>Discover the Perfect Acrylic Nails for Your Style in Tolleson</h3>
            <p>At Element Nail Bar in Tolleson, we’re passionate about making every client feel confident and beautiful. Our acrylic nail services combine creativity, technique, and top-quality materials to give you the perfect set—every time.</p>
            <p>Whether you prefer a natural, polished look or something that pops with color, our experienced technicians will help you find your signature style. Each design is carefully sculpted to enhance the shape of your hands and deliver a comfortable, long-lasting finish.</p>
            <p>We specialize in both classic and trend-forward looks, using products that promote durability and minimize lifting. Our goal is to make sure your nails stay stunning long after your visit.</p>
            <p>Stop by Element Nail Bar in Tolleson today and experience why clients love our commitment to beauty, precision, and care.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>

    {/* ///// third section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Custom Acrylic Nail Designs That Reflect Your Personality in Tolleson</h3>
            <p>Your nails are a reflection of your personality—and at Element Nail Bar Tolleson, we make sure they speak volumes. Our acrylic nail services are completely customizable, from shape and color to finish and design details. Whether you’re into minimalist looks or artistic flair, we’ll craft nails that match your style perfectly.</p>
            <p>Each appointment begins with a personalized consultation, allowing us to understand your preferences and recommend styles that complement your look. Our salon uses advanced techniques to ensure your acrylics remain strong, glossy, and chip-free.</p>
            <p>Here are some popular styles our Tolleson clients adore:</p>
            <div className='list'>
                <li>Ombre elegance – smooth, gradient tones for a refined look.</li>
                <li>Marble magic – artistic swirls that add depth and sophistication.</li>
                <li>Glitter & glam – sparkling designs that shine day and night.</li>
                <li>Custom creations – detailed, hand-painted art that’s uniquely yours.</li>
            </div>
            <p>At Element Nail Bar, we don’t just do nails—we create confidence. Visit our Tolleson location for a one-of-a-kind acrylic nail experience you’ll love showing off.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct10} alt="Acrylic Nail Designs in Tolleson" />
        </div>
    </div>

    {/* ///// fourth section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct10} alt="Element Nail Bar Tolleson" />
        </div>
        <div className="city-first-section">
            <h3>Tolleson’s Trusted Destination for Premium Acrylic Nail Services</h3>
            <p>Element Nail Bar is proud to serve the Tolleson community with exceptional acrylic nail artistry and top-notch customer care. Our mission is to help you feel beautiful, confident, and completely pampered every time you visit.</p>
            <p>We focus on quality, hygiene, and precision, ensuring each client receives the best results possible. Whether you want a bold new look or a classic manicure refresh, our talented team will make your nails truly stand out.</p>
            <p>From shaping and sculpting to coloring and finishing, every step is handled with expert attention to detail. The result? Long-lasting acrylic nails that are as comfortable as they are stunning.</p>
            <p>Book your appointment today at Element Nail Bar in Tolleson and experience acrylic nail perfection—crafted just for you.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>
</div>
<Review />
<div className="map-container" id="map">
<iframe
        title="El Mirage Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d214007.49069301407!2d-112.3424294!3d33.4668679!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b48e8e7b4b115%3A0xe0a8f7e2b456a13b!2sTolleson%2C%20AZ!5e1!3m2!1sen!2sus!4v1731400000005!5m2!1sen!2sus"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
</div>
    </>
  )
}

export default Tolleson