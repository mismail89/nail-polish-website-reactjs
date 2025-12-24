import React from 'react'
import assets from '../../assets/assets'
import AllHero from '../../components/AllHero'
import Review from '../../components/review'

import './cities.css'
const Goodyear = () => {
  return (
    <>
    <AllHero title={"GoodYear"} current={"GoodYear"} />
        <div className='main-city-section bg-cl'>
    {/* ///// first section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Transform Your Look with Stunning and Long-Lasting Acrylic Nails in Goodyear</h3>
            <p>Looking for a reliable nail salon in Goodyear that delivers flawless acrylic nail extensions? At Element Nail Bar, we bring your nail dreams to life with precision and style. Our acrylic nail services are perfect for anyone wanting durable, elegant nails that elevate their everyday look. Whether you prefer soft neutrals or eye-catching designs, our technicians can create the perfect set to match your vibe.</p>
            <p>Our talented nail artists specialize in high-quality acrylic applications that maintain their beauty and strength for weeks. From classic French tips to bold, creative designs, each set is tailored to enhance your personality and confidence. Experience the art of acrylic nails that blend creativity, durability, and luxury.</p>
            <p>Here are some of our most popular acrylic nail ideas in Goodyear:</p>
            <div className='list'>
                <li>Bridal and event nails – elegant, timeless styles for your special day.</li>
                <li>Party-ready looks – bold colors and unique patterns that stand out.</li>
                <li>Office-appropriate styles – polished and subtle nails for a professional touch.</li>
                <li>Everyday chic – versatile, minimalistic designs that go with any outfit.</li>
            </div>
            <p>With expert application and premium products, your acrylic nails will resist chipping and maintain their shine. Our team is passionate about creating wearable art that makes you feel confident and glamorous. Visit Element Nail Bar in Goodyear today for nails that are as strong as they are beautiful.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct3} alt="Acrylic Nails in Goodyear" />
        </div>
    </div>

    {/* ///// second section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct3} alt="Goodyear Nail Salon" />
        </div>
        <div className="city-first-section">
            <h3>Discover Trendy and Durable Acrylic Nail Designs in Goodyear</h3>
            <p>At Element Nail Bar in Goodyear, we take pride in creating acrylic nails that blend fashion, durability, and comfort. Whether you want a natural look or a bold, artistic finish, our experienced technicians use top-quality products to achieve a perfect set every time.</p>
            <p>We stay ahead of trends to offer designs that range from timeless classics to modern statements. From subtle ombré styles to glitter accents and hand-painted art, every detail is crafted to perfection. Your nails will not only look stunning but also feel strong and long-lasting.</p>
            <p>Our acrylic nail services are perfect for all occasions – from weddings and holidays to everyday wear. With our focus on precision and care, you’ll leave our Goodyear salon feeling refreshed and stylish.</p>
            <p>Let us elevate your nail game – because at Element Nail Bar, your hands deserve the best.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>

    {/* ///// third section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Premium Acrylic Nail Services for Every Style in Goodyear</h3>
            <p>Searching for the perfect place in Goodyear to get flawless acrylic nails? Look no further than Element Nail Bar. Our expert team focuses on precision, creativity, and care, ensuring each client leaves with nails they absolutely love.</p>
            <p>From minimalist nude tones to vibrant color blends and custom nail art, our acrylic designs are built to last while keeping your hands elegant and stylish. We use only professional-grade products that ensure durability and comfort for weeks.</p>
            <p>Our Goodyear clients love our range of acrylic nail options:</p>
            <div className='list'>
                <li>Special event nails – perfect for weddings, graduations, or parties.</li>
                <li>Seasonal designs – inspired by current trends and color palettes.</li>
                <li>Subtle everyday nails – elegant looks ideal for daily wear.</li>
                <li>Custom nail art – unique creations that showcase your personality.</li>
            </div>
            <p>At Element Nail Bar, we believe your nails should make a statement. Visit us in Goodyear and let our professionals create acrylic nails that truly define your style.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct3} alt="Acrylic Nail Designs in Goodyear" />
        </div>
    </div>

    {/* ///// fourth section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct3} alt="Element Nail Bar Goodyear" />
        </div>
        <div className="city-first-section">
            <h3>Goodyear’s Favorite Destination for Elegant Acrylic Nails</h3>
            <p>At Element Nail Bar, we believe every client deserves nails that inspire confidence. Our acrylic nail services in Goodyear are crafted with attention to detail, using high-quality materials for long-lasting beauty.</p>
            <p>From classic designs to bold, artistic creations, our technicians bring passion and precision to every set. Whether you’re preparing for a big event or simply want to pamper yourself, our salon offers a relaxing experience and results that impress.</p>
            <p>Each session is personalized to suit your taste, ensuring your nails reflect your personality and style. Our team stays updated on the latest techniques to deliver flawless finishes every time.</p>
            <p>Book your appointment today and experience why Goodyear trusts Element Nail Bar for the most beautiful and durable acrylic nails.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>
</div>
<Review />
<div className="map-container" id="map">
<iframe
        title="El Mirage Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d213975.39283897758!2d-112.4339406!3d33.441743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b465e1f07d2f9%3A0xe1872b2cbbd3a9af!2sGoodyear%2C%20AZ!5e1!3m2!1sen!2sus!4v1731400000001!5m2!1sen!2sus"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
</div>
    </>
  )
}

export default Goodyear