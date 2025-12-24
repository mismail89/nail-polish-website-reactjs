import React from 'react'
import assets from '../../assets/assets'
import AllHero from '../../components/AllHero'
import Review from '../../components/review'
import './cities.css'
const Elmirage = () => {
    return (
        <>
    <AllHero title={"Elmirage"} current={"Glendale"} />
      <div className='main-city-section bg-cl'>
    {/* ///// first section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Get Gorgeous, Long-Lasting Acrylic Nails in El Mirage</h3>
            <p>Looking to upgrade your nail game in El Mirage? At Element Nail Bar, we specialize in creating acrylic nails that blend durability, comfort, and flawless design. Our experienced nail artists know how to craft beautiful sets that reflect your personality—whether you prefer elegant simplicity or eye-catching creativity.</p>
            <p>Using only the highest-quality products and precise application techniques, we ensure your acrylic nails stay strong, glossy, and chip-free for weeks. From delicate nudes and minimalist French styles to bold, artistic designs, our goal is to make your nails stand out beautifully.</p>
            <p>Our clients in El Mirage love these popular acrylic nail styles:</p>
            <div className='list'>
                <li>Classic sophistication – timeless designs that never go out of style.</li>
                <li>Color pop creations – vibrant tones that express confidence and fun.</li>
                <li>Subtle professional looks – perfect for work or everyday wear.</li>
                <li>Seasonal inspirations – fresh designs inspired by the latest trends.</li>
            </div>
            <p>At Element Nail Bar, every detail matters—from shaping and blending to finish and protection. Step into our El Mirage salon and let us give your nails the perfect combination of beauty, balance, and strength.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct1} alt="Acrylic Nails in El Mirage" />
        </div>
    </div>

    {/* ///// second section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct1} alt="El Mirage Nail Salon" />
        </div>
        <div className="city-first-section">
            <h3>Discover the Beauty of Acrylic Nail Art in El Mirage</h3>
            <p>At Element Nail Bar in El Mirage, we turn simple nails into stunning works of art. Our acrylic nail services are ideal for anyone seeking a personalized, long-lasting manicure that fits every occasion. With expert techniques and a love for creativity, our technicians design nails that are as unique as you are.</p>
            <p>Whether you’re after soft pastel tones, trendy ombré fades, or intricate nail art, our salon provides endless design options to match your mood and personality. Each set is crafted with precision and care to ensure a seamless, comfortable finish.</p>
            <p>We don’t just focus on style—we prioritize quality and health, too. Our acrylic products are carefully chosen to protect your natural nails while offering strength and durability.</p>
            <p>Visit Element Nail Bar in El Mirage and experience the perfect fusion of artistry, innovation, and relaxation.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>

    {/* ///// third section ///// */}
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Stylish, Strong, and Custom Acrylic Nails for Every Occasion in El Mirage</h3>
            <p>When it comes to premium nail services in El Mirage, Element Nail Bar stands out for its quality craftsmanship and personalized care. Our team specializes in acrylic nails that not only look incredible but also maintain their strength and shine long after your appointment.</p>
            <p>From special events to casual everyday wear, our acrylic nails are designed to complement your lifestyle. Choose from elegant neutrals, dramatic colors, or detailed nail art—whatever makes you feel your best.</p>
            <p>Our El Mirage clients love options like:</p>
            <div className='list'>
                <li>Modern minimalism – clean lines and soft hues for a refined finish.</li>
                <li>Glamorous sparkle – glitters and gems that light up any look.</li>
                <li>Creative custom sets – one-of-a-kind designs tailored to you.</li>
                <li>Classic French perfection – the timeless manicure with a modern twist.</li>
            </div>
            <p>Every appointment at Element Nail Bar is more than just a beauty service—it’s an experience. Come visit us in El Mirage and enjoy acrylic nails that are made to impress and built to last.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
        <div className="city-second-section">
            <img src={assets.ct1} alt="Acrylic Nail Designs in El Mirage" />
        </div>
    </div>

    {/* ///// fourth section ///// */}
    <div className="each-city-section">
        <div className="city-second-section">
            <img src={assets.ct1} alt="Element Nail Bar El Mirage" />
        </div>
        <div className="city-first-section">
            <h3>El Mirage’s Favorite Destination for Elegant Acrylic Nails</h3>
            <p>At Element Nail Bar, we take pride in being one of El Mirage’s top choices for acrylic nail services. Our passion for nail artistry and attention to detail shine through every design we create. Whether you’re preparing for a celebration or just want to refresh your look, our skilled team will help you achieve the perfect set.</p>
            <p>We use premium acrylic systems that guarantee smooth, flawless finishes and unmatched durability. Our salon is a relaxing space where you can unwind, recharge, and leave feeling confident and beautiful.</p>
            <p>From simple elegance to daring designs, every client leaves with nails that reflect their unique personality. No matter your style, our El Mirage nail experts will make sure your hands look stunning and feel amazing.</p>
            <p>Book your appointment today and see why clients across El Mirage trust Element Nail Bar for acrylic nails that combine strength, beauty, and luxury.</p>
            <a href="" className='btn'>CONTACT US</a>
        </div>
    </div>
</div>
<Review />
<div className="map-container" id="map">
<iframe
        title="El Mirage Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d41059.788076063815!2d-112.3267565!3d33.59082655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b438c646f3aef%3A0x3abfd11866895969!2sEl%20Mirage%2C%20AZ%2C%20USA!5e1!3m2!1sen!2s!4v1762941083541!5m2!1sen!2s"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
</div>
    </>
  )
}

export default Elmirage