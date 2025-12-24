import React from 'react'
import assets from '../../assets/assets'
import AllHero from '../../components/AllHero'
import Review from '../../components/review'

import './cities.css'
const Village = () => {
  return (
    <>
    <AllHero title={"Village"} current={"Village"} />
      <div className='main-city-section bg-cl'>
    {/* ///// first section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Elevate Your Look with Elegant Acrylic Nails in Village</h3>
            <p>Searching for the perfect spot in Village to upgrade your nails? Element Nail Bar is here to help you achieve flawless, durable acrylic nails that radiate confidence and style. Our skilled technicians create customized designs that reflect your personality, whether you prefer something soft and natural or bold and trend-forward.</p>
            <p>We take pride in using premium acrylic products that deliver both beauty and strength. Each set is carefully shaped and styled for a polished finish that lasts. From everyday simplicity to detailed nail art, our services are tailored to fit every mood and occasion.</p>
            <p>Our most-loved acrylic styles in Village include:</p>
            <div className='list'>
                <li>Classic French tips – timeless and graceful designs.</li>
                <li>Colorful trends – bright, eye-catching looks that make a statement.</li>
                <li>Subtle naturals – perfect for a professional, minimalist appearance.</li>
                <li>Custom art sets – personalized designs made just for you.</li>
            </div>
            <p>Experience the best in beauty and precision at Element Nail Bar in Village. Step in and let us craft acrylic nails that are as stunning as they are strong.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct11} alt="Acrylic Nails in Village" />
        </div>
    </div>

    {/* ///// second section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct11} alt="Village Nail Salon" />
        </div>
        <div className="city-first-section">
            <h3>Discover Custom Acrylic Nail Creations in Village</h3>
            <p>At Element Nail Bar in Village, we specialize in designing acrylic nails that are both fashionable and long-lasting. Whether you want a sleek, simple finish or something bold and creative, our team ensures every set looks and feels perfect.</p>
            <p>Each client receives personalized attention—from nail shape consultation to design selection—so your final look complements your style. We use advanced application methods to guarantee a smooth, chip-resistant finish that stays flawless for weeks.</p>
            <p>Our mission is to bring beauty and confidence to every client who visits. With exceptional service, artistic skill, and a relaxing salon atmosphere, we’ve become the preferred destination for acrylic nails in Village.</p>
            <p>Visit us at Element Nail Bar and experience nail artistry that combines creativity, precision, and care.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>

    {/* ///// third section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Stylish and Strong – The Best Acrylic Nails in Village</h3>
            <p>Looking for acrylic nails that truly stand out? At Element Nail Bar in Village, we blend modern trends with classic elegance to deliver nail designs that suit every taste. Our team pays attention to every detail, ensuring each nail is sculpted to perfection.</p>
            <p>We offer a wide variety of styles—from soft pastel finishes to high-gloss, artistic patterns—so you can find your signature look. Whether you’re getting ready for a special event or simply treating yourself, our salon ensures a flawless result every time.</p>
            <p>Favorite looks among our Village clients include:</p>
            <div className='list'>
                <li>Ombre fades – smooth, gradient tones that exude sophistication.</li>
                <li>Glitter art – a touch of sparkle for festive occasions.</li>
                <li>Matte elegance – a modern twist on timeless beauty.</li>
                <li>Delicate details – subtle patterns for understated charm.</li>
            </div>
            <p>At Element Nail Bar, your nails are more than just a look—they’re an expression of you. Visit our Village location and see how artistry and technique come together for stunning results.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct11} alt="Acrylic Nail Designs in Village" />
        </div>
    </div>

    {/* ///// fourth section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct11} alt="Element Nail Bar Village" />
        </div>
        <div className="city-first-section">
            <h3>Village’s Trusted Destination for Premium Acrylic Nail Services</h3>
            <p>Element Nail Bar proudly serves the Village community with exceptional acrylic nail services that combine creativity, durability, and care. We aim to give each client a luxurious experience that leaves their nails beautiful and strong.</p>
            <p>Our professional nail artists stay ahead of the latest trends and techniques, ensuring every design we create is stylish, unique, and flawlessly executed. From sculpted shapes to detailed designs, we make sure your nails look perfect from every angle.</p>
            <p>We’re known in Village for our attention to detail, relaxing atmosphere, and long-lasting acrylic finishes. Whether you’re new to acrylics or a longtime nail lover, we’ll make your visit an unforgettable one.</p>
            <p>Book your next appointment at Element Nail Bar in Village and discover how premium acrylic nails can transform your style and confidence.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>
</div>
<Review />
<div className="map-container" id="map">
<iframe
        title="El Mirage Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d214023.6465848855!2d-112.2799345!3d33.4729816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b1316a87dbe35%3A0xf2c8c528f3d6b182!2sEstrella%20Village%2C%20Phoenix%2C%20AZ!5e1!3m2!1sen!2sus!4v1731400000007!5m2!1sen!2sus"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
</div>
    </>
  )
}

export default Village