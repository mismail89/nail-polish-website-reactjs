import React from 'react'
import assets from '../../assets/assets'
import AllHero from '../../components/AllHero'
import Review from '../../components/review'

import './cities.css'
const Maryvale = () => {
  return (
    <>
    <AllHero title={"Maryvale"} current={"Maryvale"} />
      <div className='main-city-section bg-cl'>
    {/* ///// first section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Achieve Perfect, Long-Lasting Acrylic Nails in Maryvale</h3>
            <p>If you’re in Maryvale and looking for gorgeous, durable acrylic nails, Element Nail Bar is your destination for style and precision. Our expert nail technicians create beautiful acrylic sets that balance strength, comfort, and elegance—so you can show off your nails with confidence every day.</p>
            <p>Whether you love clean, classic looks or trendy nail art that pops, we offer a full range of designs to match your personal style. Each set is carefully sculpted and finished using high-quality acrylic products for a flawless, long-lasting result.</p>
            <p>Some of the most popular acrylic nail styles among our Maryvale clients include:</p>
            <div className='list'>
                <li>French elegance – timeless and sophisticated for any occasion.</li>
                <li>Modern minimalism – sleek, neutral tones for a professional touch.</li>
                <li>Bold color designs – bright, statement-making looks full of personality.</li>
                <li>Custom art – unique hand-painted nails crafted just for you.</li>
            </div>
            <p>At Element Nail Bar, we focus on detail and quality, ensuring your acrylic nails stay stunning and chip-free. Stop by our Maryvale salon and let us bring your dream nails to life.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct5} alt="Acrylic Nails in Maryvale" />
        </div>
    </div>

    {/* ///// second section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct5} alt="Maryvale Nail Salon" />
        </div>
        <div className="city-first-section">
            <h3>Discover Creative and Durable Acrylic Nail Designs in Maryvale</h3>
            <p>At Element Nail Bar in Maryvale, we believe your nails should express who you are. Our acrylic nail services combine artistic creativity with professional technique, giving you nails that look beautiful and last longer.</p>
            <p>From subtle shades and soft ombrés to detailed designs with rhinestones or glitter, our skilled technicians customize every set to match your mood and preferences. With careful application and top-tier materials, your acrylics will stay strong and flawless for weeks.</p>
            <p>Whether you’re preparing for a big event, a night out, or simply want to treat yourself, our Maryvale salon provides a relaxing atmosphere and unmatched expertise. Your satisfaction and comfort are always our priority.</p>
            <p>Visit Element Nail Bar today and see why we’re Maryvale’s go-to spot for acrylic nail perfection.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>

    {/* ///// third section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Strong, Stylish, and Stunning – Acrylic Nails Perfected in Maryvale</h3>
            <p>Looking for the ideal balance between durability and beauty? At Element Nail Bar in Maryvale, we specialize in acrylic nails that are built to last while maintaining their brilliant shine and smooth finish. Our trained professionals pay attention to every detail, ensuring your nails are sculpted perfectly to suit your hand shape and lifestyle.</p>
            <p>We stay up to date with the latest nail trends, offering endless design possibilities—from soft neutrals and marbled art to sparkling chrome and 3D embellishments. Whatever your taste, we’ll make sure your nails reflect your unique style.</p>
            <p>Popular Maryvale-inspired acrylic looks include:</p>
            <div className='list'>
                <li>Everyday elegance – simple designs that elevate your daily style.</li>
                <li>Artistic statement nails – creative patterns and colors that stand out.</li>
                <li>Subtle glam – soft shimmer or matte finishes for understated luxury.</li>
                <li>Full custom sets – tailor-made designs for special occasions.</li>
            </div>
            <p>Experience personalized nail artistry at Element Nail Bar Maryvale—where every set is a masterpiece.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct5} alt="Acrylic Nail Designs in Maryvale" />
        </div>
    </div>

    {/* ///// fourth section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct5} alt="Element Nail Bar Maryvale" />
        </div>
        <div className="city-first-section">
            <h3>Maryvale’s Favorite Spot for Beautiful Acrylic Nails</h3>
            <p>Element Nail Bar is proud to bring high-quality acrylic nail services to Maryvale residents who appreciate artistry, precision, and care. Our salon combines a relaxing environment with skilled craftsmanship, giving you nails that look and feel incredible.</p>
            <p>We use top-rated products to ensure your nails remain durable, smooth, and chip-free. Whether you prefer a clean, natural finish or bold, trendy designs, our team will deliver results that exceed your expectations.</p>
            <p>Each appointment is customized to your preferences, from nail shape to color palette, so you always leave feeling polished and confident. Our commitment to quality and client satisfaction has made us a trusted name in the Maryvale area.</p>
            <p>Book your appointment with Element Nail Bar in Maryvale today and discover the perfect blend of luxury, beauty, and strength in every acrylic nail set.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>
</div>
<Review />
<div className="map-container" id="map">
<iframe
        title="El Mirage Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d214029.50493788212!2d-112.2635847!3d33.4749063!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b11a0f1e8a63b%3A0x1cb87d3092b19625!2sMaryvale%2C%20Phoenix%2C%20AZ!5e1!3m2!1sen!2sus!4v1731400000006!5m2!1sen!2sus"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
</div>
    </>
  )
}

export default Maryvale