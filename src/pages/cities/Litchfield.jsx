import React from 'react'
import assets from '../../assets/assets'
import AllHero from '../../components/AllHero'
import Review from '../../components/review'

import './cities.css'
const Litchfield = () => {
  return (
    <>
    <AllHero title={"Litchfield"} current={"Litchfield"} />
        <div className='main-city-section bg-cl'>
    {/* ///// first section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Elevate Your Look with Beautiful and Long-Lasting Acrylic Nails in Litchfield</h3>
            <p>Searching for a trusted nail salon in Litchfield that specializes in flawless acrylic nail designs? At Element Nail Bar, we turn your nail goals into reality. Our acrylic nail services are ideal for anyone wanting a perfect mix of durability, elegance, and creativity. Whether you love minimalist nails or bold, detailed artwork, we’ll help you achieve a look that complements your personal style.</p>
            <p>Our highly trained nail artists use premium-quality acrylics to ensure your nails remain strong, chip-resistant, and absolutely gorgeous for weeks. From soft pastel tones to glittering, eye-catching designs, we customize every set to match your preferences and lifestyle.</p>
            <p>Here are some of our most popular acrylic nail styles in Litchfield:</p>
            <div className='list'>
                <li>Elegant bridal nails – timeless styles that add grace to your special day.</li>
                <li>Party-ready designs – bold, creative looks that stand out in any crowd.</li>
                <li>Professional office nails – neat and subtle tones for a polished everyday look.</li>
                <li>Everyday glam – stylish yet versatile designs perfect for daily wear.</li>
            </div>
            <p>At Element Nail Bar, your satisfaction comes first. Our technicians combine artistry with precision to craft acrylic nails that are as strong as they are stunning. Visit our Litchfield salon and let us enhance your beauty, one nail at a time.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct4} alt="Acrylic Nails in Litchfield" />
        </div>
    </div>

    {/* ///// second section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct4} alt="Litchfield Nail Salon" />
        </div>
        <div className="city-first-section">
            <h3>Discover the Art of Acrylic Nails at Element Nail Bar in Litchfield</h3>
            <p>At Element Nail Bar in Litchfield, we believe your nails should make a statement. Our acrylic nail services combine modern trends with classic beauty to create the perfect set for every client. Whether you want a natural, understated look or something that turns heads, our skilled team is here to deliver exceptional results.</p>
            <p>We specialize in creating strong, long-lasting acrylics that resist chips and maintain their shine. Using only top-tier products and the latest techniques, our technicians ensure that each set of nails looks and feels amazing.</p>
            <p>From weddings and holidays to casual everyday styles, our designs are tailored to fit your needs and personality. Let us help you express your creativity through stunning acrylic nail designs that last.</p>
            <p>Experience comfort, quality, and care at Litchfield’s favorite nail destination – Element Nail Bar.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>

    {/* ///// third section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Premium Acrylic Nail Services in Litchfield – Where Style Meets Strength</h3>
            <p>When it comes to acrylic nails in Litchfield, Element Nail Bar stands out for creativity and craftsmanship. Our team focuses on designing nails that not only look elegant but also last through your busiest days. Whether you prefer soft neutral shades or daring color blends, our artists create designs that suit your mood and lifestyle.</p>
            <p>Each service begins with a detailed consultation to ensure your nails are shaped, styled, and finished to perfection. With our expert techniques, you can enjoy acrylic nails that stay flawless for weeks without lifting or breaking.</p>
            <p>Our Litchfield clients love these signature acrylic styles:</p>
            <div className='list'>
                <li>Seasonal designs – inspired by trending colors and textures.</li>
                <li>Statement nails – creative, artistic looks for fashion-forward clients.</li>
                <li>Classic elegance – simple, timeless nails that never go out of style.</li>
                <li>Customized art – one-of-a-kind designs made just for you.</li>
            </div>
            <p>At Element Nail Bar, we treat every set of nails as a masterpiece. Step into our Litchfield salon and experience acrylic nails that are strong, stunning, and completely you.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct4} alt="Acrylic Nail Designs in Litchfield" />
        </div>
    </div>

    {/* ///// fourth section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct4} alt="Element Nail Bar Litchfield" />
        </div>
        <div className="city-first-section">
            <h3>Litchfield’s Go-To Destination for Flawless Acrylic Nails</h3>
            <p>At Element Nail Bar, our passion for nail art and client satisfaction shines through every service. We’re proud to be Litchfield’s trusted salon for beautiful, durable acrylic nails that fit every lifestyle. Whether you want a trendy design or something simple and classic, our technicians ensure each detail exceeds expectations.</p>
            <p>We use professional-grade acrylic systems that offer superior strength, comfort, and shine. With our clean, relaxing salon atmosphere and personalized care, you’ll enjoy more than just great nails – you’ll enjoy the full Element experience.</p>
            <p>Our goal is to make your nails a true reflection of your personality. From natural finishes to artistic, Instagram-worthy designs, we’ll help you achieve the perfect set every time.</p>
            <p>Book your appointment today and find out why Litchfield loves Element Nail Bar for all things acrylic nails.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>
</div>
<Review />
<div className="map-container" id="map">
<iframe
        title="El Mirage Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d214091.5373895841!2d-112.4367462!3d33.4950045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b45464eac2e87%3A0x7c3d8e145a7d414f!2sLitchfield%20Park%2C%20AZ!5e1!3m2!1sen!2sus!4v1731400000002!5m2!1sen!2sus"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
</div>
    </>
  )
}

export default Litchfield