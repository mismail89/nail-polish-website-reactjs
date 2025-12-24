import React from 'react'
import AllHero from '../../components/AllHero'
import assets from '../../assets/assets'
import './spa.css'
import Ans from '../../components/Ans'
import Review from '../../components/review'
import '../../components/green.css'
import '../cities/cities.css'
import { Link } from 'react-router-dom'
const Spa = () => {
  return (
    <>
            <AllHero title={"Spa Pedicure"} current={"Spa Pedicure"}/>
            <div className="main-padicure bg-cl">
            <h3>Premium CBD Rejuvenating Spa Pedicure in Phoenix</h3>
            <p>Searching for the best CBD pedicure in Phoenix? Element Nail Bar is the ideal destination for a highly relaxing and therapeutic CBD Rejuvenation Pedicure. Combining expert nail care with the calming benefits of premium CBD, this treatment offers deep relaxation and relief in Phoenix’s upscale 16th Street corridor.</p>
            <div className="each-pedicure">
              <div className="first-pedicure">
                <img src={assets.spa1} alt="" />
              </div>
              <div className="second-pedicure">
              <h5>75 Minutes of Pure CBD Bliss</h5>
                <h5>🌊 CBD Mineral Soak –
                  <span>Start your experience with a soothing soak in our therapeutic CBD mineral blend. This calming treatment helps reduce inflammation, ease soreness, and relax tired feet from the very first step.</span>
                </h5>
                <h5>✨ CBD Botanical Scrub –
                  <span>Gently buff away rough skin with our CBD-infused botanical scrub. Made with premium organic ingredients, it deeply exfoliates while calming your skin, leaving your feet soft, smooth, and refreshed.</span>
                </h5>
                <h5>🌿 CBD Recovery Mask –
                  <span>Soothe sore muscles and tired feet with our powerful CBD recovery mask. Packed with concentrated CBD, this treatment helps relieve pain and promotes deep tissue rejuvenation for lasting comfort.</span>
                </h5>
                <h5>🌟 Jade Stone Therapy –
                  <span>Feel tension melt away as warm jade stones glide across your feet and legs. Combined with CBD’s natural anti-inflammatory effects, this therapy boosts circulation and eases muscle tightness.</span>
                </h5>
                <h5>🌺 Signature CBD Massage –
                  <span>End your experience with our signature massage, featuring pure CBD and aromatic essential oils. This relaxing treatment helps reduce inflammation, release stress, and leave you feeling completely renewed.</span>
                </h5>
              </div>
            </div>


            {/* /// second part  */}


            <div className="each-pedicure">
              
              <div className="second-pedicure">
              <h5>Luxurious Add-Ons:</h5>
                <h5>♦ Soothing Aromatherapy Atmosphere:
                  <span> Relax in a calming space enhanced with custom-blended essential oils that ease stress and promote a peaceful experience.</span>
                </h5>
                <h5>♦ Heated Neck and Shoulder Wrap: 
                  <span> Enjoy a warm, comforting wrap designed to relieve tension and elevate your overall relaxation during the CBD pedicure treatment.</span>
                </h5>
                <h5>🌿
                  <span>The CBD Rejuvenation Pedicure at Element Nail Bar offers more than just relaxation—it’s a complete wellness experience. Using premium CBD products and expert techniques, this treatment soothes tired feet, reduces inflammation, and melts away stress.</span>
                </h5>
                <h5>🌟
                  <span>Perfect for those who enjoy luxurious self-care with real benefits, it’s no wonder this pedicure is a favorite in the area. Discover what makes us the go-to <a href=""> nail salon in Avondale </a>  for CBD pedicure..</span>
                </h5>
                <h5>🌺Limited Time Offer |
                  <span><Link to={'/booking'}> Book Your CBD Experience Today</Link></span>
                </h5>
              </div>
              <div className="first-pedicure">
                <img src={assets.spa2} alt="" />
              </div>
            </div>

            {/* /// third part /// */}
            

            {/* //// buttons pedivure //// */}
            <div className="padicure-buttons">
              <h1> Call <a href="tel:+16237726276">623-772-6276</a> for Priority Booking</h1>
              <Link to={'/booking'} className='btn'>BOOK AN APPOINtMENT</Link>
            </div>
            </div>
            <Review />

            <div className="secod-pedicure-main-section">
              <div className="each-pedicure">
              <div className="second-pedicure">
              <h3>Organic Spa Pedicure at Avondale</h3>
                <h5>Experience🌸 Himalayan Salt Luxury Soak:
                  <span>Start your spa experience with a soothing foot soak using BCL Spa’s unique blend of Himalayan salt and rose petals. This warm, mineral-rich bath softens rough skin and helps relieve stress, setting the perfect tone for your relaxing organic pedicure in Avondale.</span>
                </h5>
                <h5>🌊 Dead Sea Salt Renewal:
                  <span>Let stress melt away as your feet are gently exfoliated with BCL Spa’s Dead Sea salt scrub. The fine salt crystals remove dry, dull skin, leaving your feet feeling incredibly soft, smooth, and refreshed.</span>
                </h5>
                <h5>🍊 Organic Citrus Restoration:
                  <span>Soothe sore muscles and tired feet with our powerful CBD recovery mask. Packed with concentrated CBD, this treatment helps relieve pain and promotes deep tissue rejuvenation for lasting comfort.</span>
                </h5>
                <h5>🌟 Jade Stone Therapy –
                  <span>Refresh and renew your feet with BCL Spa’s citrus-infused mask, made with natural orange extract. This nourishing treatment revitalizes tired skin, adds hydration, and brings a healthy glow, perfect for a relaxing organic spa pedicure in Avondale.</span>
                </h5>
                <h5>💆‍ Soothing Jade Stone Massage:
                  <span>Enjoy deep relaxation with our warm jade stone therapy at Avondale Nail Bar. Our skilled nail technicians use gentle massage techniques and heated jade stones to ease tension, boost circulation, and enhance your overall spa pedicure experience in Avondale.</span>
                  
                </h5>
                <h5><span>We proudly use BCL Spa’s premium organic products, trusted by top salons across the country. Our trained nail technicians are dedicated to providing a consistent, high-quality experience that focuses on your comfort, care, and satisfaction. Enjoy a luxurious organic nail spa near Phoenix Country Club experience that nourishes your skin and relaxes your senses every time you visit.</span></h5>
                <a href="tel:6237726276" className='btn'>Call: 623-772-6276</a>
              </div>
                
            </div>
            </div>
            

            {/* /// green section part /// */}
            <div className='main-green-sec'>
        <div className="gree-sec-part">
        <h2>Pearl Spa Pedicure – Classic Radiance for Your Feet</h2>
        <p className="para">Searching for the most elegant pedicure in Avondale? Your search concludes at Avondale Nail Bar. We have elevated the classic pedicure into a glowing experience with our luxurious Pearl Spa Pedicure. Infused with real pearl essence and paired with professional nail care, this treatment delivers deep rejuvenation and radiant results. As a top-rated choice among those seeking the best nail salons near them, our nail salon is where timeless beauty meets expert attention in the heart of Avondale.</p>
        <div className="main-part-0f-green">
            <div className="each-green-part">
                <h3>Your 60-Minute Heavenly Experience:</h3>
                <h5 className="inline-heading">
                    ✨ Pearl Mineral Soak – 
                    <span className="inline-text">
                        Soak your feet in a luxurious pearl-infused blend designed to soften skin and revive tired, achy soles.
                    </span>
                </h5>
                <h5 className="inline-heading">
                    🌺 Warm Towel Therapy –
                    <span className="inline-text">
                         Unwind as steamed towels and pearl’s natural brightening benefits work together to calm and relax your feet.
                    </span>
                </h5>
                <h5 className="inline-heading">
                    🌟 Pearl Crystal Scrub –
                    <span className="inline-text">
                        Gently exfoliate with crushed pearl powder and rich ingredients that leave your feet smooth, soft, and renewed.
                    </span>
                </h5>
            </div>
            <div className="each-green-part">
                <h3>Try This to Keep the Shine Alive</h3>
                <h5 className="inline-heading">
                    
                    <span className="inline-text">
                        Treat your feet to deep hydration with a luminous pearl mask paired with fresh orange slices for a radiant glow.
                    </span>
                </h5>
                <h5 className="inline-heading">
                   
                    <span className="inline-text">
                         End with a soothing massage using pearl-infused oils and premium moisturizers for silky, glowing skin.
                    </span>
                </h5>
                <h5 className="inline-heading">
                    
                    <span className="inline-text">
                        Even the strongest SNS nails can lift or crack if handled roughly.
                    </span>
                </h5>
            </div>
        </div>
        </div>
    </div>


    {/* //// last part of this /// */}
     <div className="third-pedicure-main-section">
              <div className="each-pedicure">
              <div className="second-pedicure">
              <h3>Indulge in Pure Comfort and Hydration with Jelly Spa Pedicure</h3>
                <h5>
                  <span>Searching for the most refreshing pedicure experience in Avondale? Avondale Nail Bar is your answer. We have elevated the classic pedicure with our innovative Jelly Spa Pedicure, designed to deliver deep hydration and total relaxation. Using advanced jelly spa technology and expert nail care, this treatment soothes tired feet while softening the skin. Located in Avondale’s upscale shopping district, we’re proud to be the go-to destination for the best pedicure in Avondale.</span>
                </h5>
                <h5>
                  <span>🌊 Jelly Bath Soak – Sink into a soothing soak infused with aloe vera and mint jelly, designed to refresh and calm tired, achy feet.</span>
                </h5>
                <h5>🍊
                  <span>Sugar Crystal Scrub – Gently exfoliate with fine sugar crystals and nourishing ingredients that smooth skin and restore a healthy glow</span>
                </h5>
                <h5>
                  <span>💫 Hydrating Citrus Mask – Treat your feet to a moisture-rich mask featuring real orange slices that deeply hydrate and revitalize the skin.</span>
                </h5>
                <h5>
                  <span>🌺‍ Jade Stone Therapy – Unwind with cool jade stones paired with jelly’s hydrating effects to ease tension and boost circulation.</span>
                </h5>
                <h5>
                  <span>🌟‍ Signature Cooling Massage – Finish with a relaxing massage using cooling oils and luxe moisturizers for refreshed, soft, and nourished feet.</span>
                </h5>
                <a href="tel:6237726276" className='btn'>Call: 623-772-6276</a>
              </div>
                
            </div>
            </div>
            {/* ////lst /// */}
            <div className='main-city-section bg-cl'>
    <div className="each-city-section">
        <div className="city-first-section">
            <h3>Refresh Your Feet with the Best Deluxe Pedicure in Avondale</h3>
            <p>Looking for the top-rated pedicure in Phoenix? Visit Element Nail Bar for our popular Deluxe Pedicure—a perfect mix of relaxation and expert care. Start with a hydrating foot soak that cleanses and softens your skin, followed by a gentle exfoliating scrub to remove dead skin and reveal a smooth finish. We include effective callus removal to refresh tired soles, and a relaxing massage using premium lotions to ease tension and boost circulation. Our trained nail technicians then provide precise nail and cuticle care, finishing with your choice of vibrant gel polish or a natural buff. For a long-lasting, spa-quality pedicure near you, we are your go-to destination.</p>
            <Link to={'/booking'} className='btn'>BOOK AN APPOINTMENT</Link>
        </div>
        <div className="city-second-section">
            <img src={assets.spa3} alt="" />
        </div>
    </div>
    </div>
    </>
  )
}

export default Spa