import React from 'react'
import AllHero from '../../components/AllHero'
import assets from '../../assets/assets'
import './menu.css'
import Ans from '../../components/Ans'
import Review from '../../components/review'
import { TiTick } from "react-icons/ti";

const Menu = () => {
  return (
    <>
            <AllHero title={"MENU"} current={"menu"}/>
            <div className="video-facebook-section bg-cl">
              <iframe
        src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fweb.facebook.com%2Freel%2F1538364404251375%2F&show_text=false&width=476&t=0"
        width="476"
        height="476"
        style={{ border: 'none', overflow: 'hidden' }}
        scrolling="no"
        frameBorder="0"
        allowFullScreen={true}
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
      ></iframe>

            </div>
            <Review/>
            <div className="main-menu-section-page bg-cl">
              <div className="menu-right-section">
                <h1>Pedicures</h1>
                <hr />
                <h3>Signature Series</h3>
                <h6>Gold Enchantment Pedicure (85 mins) – $120 (30 mins massage)</h6>
                <img src={assets.menu1} alt="" />
                <h5>What Makes the Golden Luxe Pedicure So Special?</h5>
                <p>🌿If you’re after a pedicure that feels more like a spa retreat than a regular foot treatment, the Golden Luxe Pedicure is the one. This is our most indulgent service—made for those moments when your feet deserve extra love and care. From warm soaks and gentle exfoliation to rich masks and a perfect polish, every step is crafted to relax, refresh, and leave your skin glowing.</p>
                <p>Whether you’re celebrating something special or just need a little “me time,” this pedicure delivers pure comfort and beauty in one sitting. No wonder clients from all over Phoenix come back for it—it’s not just a treatment, it’s an experience that makes you feel pampered from the inside out.</p>
                <h5>An 85-Minute Journey of Pure Luxury</h5>
                <p>🌺Gold Mineral Soak – Slip your feet into pure comfort with our 24K gold–infused soak, blended with calming botanicals. It gently refreshes, soothes, and revives tired feet, melting away the day’s stress.</p>
                <p>🌟 Gold Crystal Scrub – Buff away dullness with our gold-dusted crystal scrub. The fine exfoliation smooths rough skin while the nourishing minerals leave your feet feeling silky and radiant.</p>
                <p>💫 24K Gold Leaf Mask – Wrapped in luxury, your feet are treated to a golden mask that hydrates deeply, helps brighten skin tone, and adds a soft, youthful glow.</p>
                <p>🌺 Jade Stone Therapy – Feel tension fade as warm jade stones glide across your feet and legs. The gentle heat works with gold’s natural energy to relax muscles and boost circulation.</p>
                <p>✨ Signature Gold Massage – Finish your experience with a slow, soothing massage using gold-infused oils and rich creams. Your skin is left soft, hydrated, and glowing with a touch of pure indulgence.</p>
                <h5>Additional Indulgences</h5>
                <p>🌟Aromatherapy Escape – Take a deep breath and let soothing aromas calm your senses. The gentle scents fill the air, helping your mind slow down and settle into total relaxation.</p>
                <p>🌟Comforting Warm Wrap – Ease into comfort with a warm wrap draped around your neck and shoulders. The gentle heat melts away tension, leaving you feeling light and peaceful.</p>
                <p>🌟The Golden Luxe Pedicure at our nail bar is not just another beauty treatment. It’s a calm, high-end escape created for those who truly value self-care, comfort, and a little golden touch of luxury</p>
                <h6>CBD Rejuvenating Pedicure (75 mins) – $99 (25 mins massage)</h6>
                <img src={assets.menu2} alt="" />
                <h5>What Makes This Pedicure Stand Out</h5>
                <p>🌟Need real relief for tired, aching feet? This therapeutic pedicure is built for comfort and recovery. It pairs skilled hands with proven treatments so feet feel better fast. Loved by athletes and featured in local press, the treatment uses a fresh, custom formula that gets straight to the sore spots. Booking ahead is recommended to grab a spot for this restorative escape.</p>
                <p>🌊 Mineral Soak | Sink into a mineral-rich bath boosted with CBD to calm inflammation and soothe overworked feet. It warms, loosens, and gets the recovery started.</p>
                <p>🌿Botanical Scrub | A gentle, organic exfoliation that buffs away rough patches and reveals softer, smoother skin without harshness.</p>
                <p>🌿 Recovery Mask | A concentrated mask that targets deep tissue, easing discomfort and helping muscles recover more quickly.</p>
                <p>🌟 Jade Stone Therapy | Warm jade stones glide across tired muscles, easing tension and encouraging circulation for real relief.</p>
                <p>🌺 Signature Massage | The session ends with a slow, calming massage using pure oils and aromatic blends to lock in relaxation and restore balance.</p>
                <p>This pedicure is more than pampering. It is a focused treatment for feet that need attention, recovery, and a proper dose of care. Book ahead to secure a time and walk out feeling lighter and genuinely healed.</p>
                <h5>Additional Indulgences</h5>
                <p>Let gentle, calming aromas fill the air as you unwind. The soothing scents help quiet the mind and deepen the sense of relaxation throughout your treatment.</p>
                <p>Comforting Warm Wrap – Feel tension fade away as a warm wrap rests softly around your neck and shoulders. It brings instant comfort and adds an extra touch of care to your session.</p>
                <p>The Pedicure at our nail salon goes beyond simple foot care. It’s a moment to reset and recharge — a soothing escape designed for anyone who values comfort, care, and a hint of everyday luxury.</p>
                <h6>Wellness Luxe</h6>
                <h6>Organic Spa Pedicure (50 mins) – $63 (10 mins massage)</h6>
                <img src={assets.menu3} alt="" />
                <h5>What Makes the Organic Spa Pedicure So Refreshing</h5>
                
                <p>🌺For those who love keeping things pure and simple, the Organic Spa Pedicure is a beautiful way to care for your feet naturally. This treatment uses BCL Spa’s organic, plant-based products to nourish and protect your skin — no harsh chemicals, just gentle, clean care.</p>
                <p>It’s especially popular among the Paradise Valley wellness community, where people value treatments that feel good and do good for the body. Every step is focused on calm, comfort, and skin health, leaving your feet soft, refreshed, and renewed.</p>
                <p>More than just a pedicure, it’s a mindful escape — where the scent of natural ingredients and the touch of skilled hands work together to help you slow down and breathe a little easier. No wonder so many return every month for this peaceful, toxin-free ritual that feels as good for the soul as it does for the skin.</p>
                <h3>Classic Favorites</h3>
                <h5>What You Get</h5>
                <p>🌊 Himalayan Rose Petal Soak – Begin your session by dipping your feet into a warm blend of Pink Himalayan Bath Salt and fragrant rose petals. The soak helps ease tension, draw out impurities, and soften the skin while filling the air with a calming floral scent.</p>
                <p>✨ BCL Spa 4-Step Ritual – Your feet are gently treated with a Dead Sea Salt and Sugar Scrub duo that smooths and polishes the skin. Then comes a rich Moisture & Fruit Mask, wrapped warmly to help every bit of nourishment sink in for lasting softness.</p>
                <p>🌿 Callus Refinement – Stubborn rough spots are handled with care as calluses are smoothed away, leaving your feet feeling light, refreshed, and completely renewed.</p>
                <p>🌟 Jade Stone Therapy – Heated jade stones glide across your feet and legs, releasing tightness and improving circulation for a deep, soothing sense of relaxation.</p>
                <p>🌺 Nourishing Organic Cream Massage – To finish, enjoy a slow, comforting massage with a cream enriched with Argan and Jojoba oils, restoring moisture and leaving your skin silky, glowing, and beautifully soft.</p>
                <p>The Organic Spa Pedicure is not just a service — it’s a calm, toxin-free escape for those who appreciate natural care and true relaxation.</p>
                <h6>Pearl Spa Pedicure (60 mins) – $75 (15 mins massage)</h6>
                <img src={assets.menu4} alt="" />
                <h5>Why the Pearl Spa Pedicure Stands Out</h5>
                <p>Looking for a pedicure that combines elegance, relaxation, and noticeable skin renewal? The Pearl Spa Pedicure is designed to leave your feet soft, radiant, and refreshed. By blending the natural brilliance of pearls with advanced skincare, this treatment gives your feet a truly luxurious experience.</p>
                <h5>Key Inclusions of a Pearl Spa Experience</h5>
                <p>🌊 Pearl-Infused Renewal Soak – Start by soaking your feet in a warm bath enriched with real pearl powder. This gentle soak helps soften skin, brighten tone, and create a youthful, luminous feel.</p>
                <p>✨ Pearl Polish & Cooling Treatment – Next, enjoy a light exfoliation with our pearl-based scrub, followed by a soothing cooling mask that refreshes the skin and enhances its natural glow.</p>
                <p>🌿 Callus Refinement – Target rough spots with precision as calluses are smoothed away, leaving your feet silky and rejuvenated.</p>
                <p>🌟 Natural Jade Stone Massage – Heated jade stones glide over your feet and legs, easing tension, boosting circulation, and restoring a relaxed, energized sensation.</p>
                <p>🌺 Pearl Enrichment Massage – Finish with a luxurious massage using pearl-infused cream to deeply hydrate, nourish, and leave your skin soft, supple, and radiant.</p>
                <p>The Pearl Spa Pedicure isn’t just a treatment — it’s a rejuvenating escape, perfect for anyone who wants beautiful, glowing feet and the ultimate pampering experience.</p>
                <h3>Classic Favorites</h3>
                <h6>Jelly Pedicure (70 mins) – $85 (20 mins massage)</h6>
                <img src={assets.menu5} alt="" />
                
                <h5>Why This Pedicure Stands Out</h5>
                <p>🌺Perfect for anyone wanting a deeply refreshing and hydrating pedicure, this treatment blends expert techniques with premium ingredients. Every step is designed to leave your feet soft, rejuvenated, and beautifully cared for.</p>
                <h5>Your Luxurious Pearl Spa Experience</h5>
                <p>🌊 Signature Jelly Soak – Start by immersing your feet in a soothing jelly soak infused with aloe vera and mint. It cools, hydrates, gently exfoliates, and eases tension, preparing your feet for the full treatment.</p>
                <p>✨ Luxurious Sugar Scrub – Indulge in a rich sugar scrub that buffs away roughness, leaving your skin silky, soft, and renewed.</p>
                <p>🌿 Targeted Callus Treatment – Stubborn dry spots are carefully smoothed to reveal polished, tender, and perfectly refreshed feet.</p>
                <p>🌟 Hydrating Mask & Hot Towel Wrap – A nourishing mask is applied and wrapped in a warm towel to lock in deep hydration and comfort for lasting softness.</p>
                <p>🌺 Green Jade Stone Massage – Complete your pedicure with a relaxing jade stone massage that eases muscle tension, restores balance, and leaves skin glowing and refreshed.</p>
                <p>The Pearl Spa Pedicure isn’t just about pampering—it’s a serene, indulgent experience where elegance meets care, leaving your feet radiant, nourished, and ready to show off.</p>
                <h6>Deluxe Pedicure (40 mins) – $49 (8 mins massage)</h6>
                <h5>Why This Pedicure Stands Out</h5>
                <p>For anyone looking to unwind while giving their feet genuine care, the Deluxe Pedicure is an ideal choice. It blends soothing relaxation with gentle foot revitalization, leaving skin soft, refreshed, and ready to step out feeling amazing</p>
                <h5>What’s Included in Your Treatment</h5>
                <p>🌊 Herbal Infused Foot Soak – Begin with a warm, calming soak infused with 21 herbal extracts. The soothing aroma and gentle touch help melt away stress and soften tired feet.</p>
                <p>✨ Gentle Sugar Exfoliation – A fine sugar scrub renews the skin, smoothing rough patches and leaving feet feeling silky and polished.</p>
                <p>🌿 Targeted Callus Treatment – Rough spots are carefully treated to restore softness and improve overall foot texture.</p>
                <p>🌟 Jade Stone Massage Therapy – Relax with a gentle jade stone massage that encourages circulation, eases tension, and brings a sense of deep calm</p>
                <p>🌺 Nourishing Lotion Application – End the session with a rich, hydrating lotion, sealing in moisture for soft, refreshed, and rejuvenated skin.</p>
                <p>The Deluxe Pedicure is all about simple elegance and effective care — perfect for anyone who wants a pampering experience that leaves their feet feeling smooth, nourished, and truly cared for.</p>
                <h6>Classic Pedicure (25 mins) – $32 (5 mins massage)</h6>
                <p>Keep your feet looking and feeling their best with our Classic Pedicure, a simple yet effective treatment designed for everyday care. The session begins with careful nail and cuticle grooming, including trimming, shaping, and smoothing for a neat, polished foundation. Next, a gentle exfoliating scrub buffs away dead skin, leaving your feet soft and refreshed. This is followed by a soothing foot and lower leg massage that helps release tension and promotes relaxation. The treatment concludes with a warm towel wrap and your choice of polish, giving your feet a flawless, refreshed look. Perfect for maintaining healthy, beautiful feet, the Classic Pedicure combines care and comfort in every step.</p>
                <div className="tcik-faq">
                  <h5>Pedicure Add-Ons & Finishes</h5>
                  <div className="faq-prices-tick">
                  <span><TiTick/>Extra Massage 5 mins – $8</span>
                  <span><TiTick/>Hot Stone Massage (5 mins) – $15</span>
                  <span><TiTick/>Extra Massage 10 mins – $16</span>
                  <span><TiTick/>French Tips – $15+</span>
                  <span><TiTick/>Collagen Glove – $15</span>
                  <span><TiTick/>Acrylic Toe Nail(s) – $15+</span>
                  <span><TiTick/>Paraffin Hot Wax – $12</span>
                  <span><TiTick/>Acrylic Toe Nail(s) – $15+</span>
                  <span><TiTick/>Callus Removal – $10</span>
                  <span><TiTick/>Buff Shine – $10</span>
                  <span><TiTick/>Sugar Scrubs – $10</span>
                  <span><TiTick/>Gel Polish – $15+</span>
                  </div>
                </div>
              </div>
              <div className="line"></div>
              <div className="menu-right-section">
                <h1>Manicures</h1>
                <hr />
                <h6>1/ CBD Serenity Manicure (50 mins) – $55 (20 mins massage)</h6>
                
                <img src={assets.menu6} alt="" />
                <h5>Your 50–Minute Hand Revival Experience</h5>
                <h5>What Awaits You</h5>
                <p>🌿 CBD Mineral Soak – Begin your journey by immersing your hands in a soothing mineral bath infused with CBD. The blend helps calm tired muscles, ease inflammation, and set the tone for pure relaxation.</p>
                
                <p>✨ CBD Botanical Scrub – Gently exfoliate with a luxurious scrub packed with CBD and premium organic ingredients. It smooths rough spots, refreshes skin, and leaves hands feeling soft and nourished.</p>
                <p>🌿 CBD Recovery Mask – Targeted care for tired hands. This concentrated mask delivers CBD’s rejuvenating benefits deep into the tissues, relieving tension and restoring vitality.</p>
                <p>🌟 Paraffin Therapy – Warmth meets healing. The paraffin treatment, enhanced with CBD, locks in moisture, softens skin, and provides a comforting, anti-inflammatory effect for ultimate hand care.</p>
                <p>🌺 Signature CBD Massage – End your session with a calming massage using our blend of pure CBD and aromatherapy oils. Every stroke relaxes muscles, soothes senses, and leaves hands feeling pampered and revitalized.</p>
                <p>This CBD Hand Pedicure is more than a treatment—it’s a rejuvenating escape, designed for those who seek relaxation, nourishment, and the luxurious care their hands deserve.</p>
                <h6>2/ Revitalizing Collagen Glow Manicure – $39</h6>
                <h5>Why This Manicure Stands Out</h5>
                <p>Give your hands the care they deserve with the Revitalizing Collagen Glow Manicure, designed to hydrate, refresh, and reveal a natural, healthy glow. Every detail is focused on comfort, skin renewal, and a polished finish.</p>
                <p>🌿 Hydrating Collagen Gloves – Slip your hands into gloves infused with Argan Oil, vegan collagen, and botanical extracts. These deeply nourish, soothe, and soften skin, leaving hands feeling rejuvenated and silky smooth.</p>
                <p>✨ Seamless Manicure Experience – Paired with professional nail care, this treatment ensures nails are perfectly shaped and polished for a flawless, refined look.</p>
                <p>Perfect for anyone looking to combine deep relaxation with a hand treatment that truly restores and refreshes, the Revitalizing Collagen Glow Manicure offers a unique pampering experience you can only get at Element Nail Bar.</p>
                <h6>3/ Deluxe Indulgence Manicure – $45 (10 mins massage)</h6>
                <h5>Why This Manicure Stands Out</h5>
                <p>Give your hands the ultimate treat with the Deluxe Indulgence Manicure, crafted to refresh, nourish, and pamper your skin. Every step is designed to leave your hands feeling soft, healthy, and beautifully cared for.</p>
                <p>✨ Organic Sugar Scrub – Gently exfoliates to remove dead skin and rough patches, revealing smooth, refreshed hands.</p>
                <p>🌟 Warm Paraffin Wrap – Locks in moisture and deeply nourishes, leaving skin silky, hydrated, and glowing.</p>
                <p>Perfect for anyone seeking a little indulgence, this manicure combines expert care with soothing treatments to create a relaxing experience. After your session, your hands feel rejuvenated, soft, and radiant, making it the ideal choice for those who want both pampering and results.</p>
                <h6>4/ Gel Manicure – $45+</h6>
                <h5>Why the Gel Manicure Stands Out</h5>
                <p>Transform your nails with a sleek, long-lasting gel manicure that combines strength and style. Designed for beauty that keeps up with your life, this service gives your hands a polished, professional look with minimal effort.</p>
                <p>✨ Nail Shaping & Cuticle Care – Begin with careful shaping and gentle cuticle attention to create the perfect canvas for your manicure. Every nail is prepped with precision for flawless results.</p>
                <p>🌿 Gel Polish Application – Choose from a wide range of vibrant or classic shades. Each gel polish is applied meticulously and cured under LED light, ensuring a smooth, chip-resistant finish that lasts.</p>
                <p>🌟 High-Gloss Shine – Walk away with nails that sparkle with a mirror-like shine. This brilliance holds up for weeks, keeping your hands looking fresh and polished.</p>
                <p>🌺 Optional Add-Ons – Make your manicure uniquely yours with creative nail art, strengthening overlays, or other personalized touches tailored to your style.</p>
                <p>Perfect for busy schedules or special occasions, the Gel Manicure delivers strong, beautiful nails that stay elegant day after day. Stop by our nail bar in Phoenix to experience lasting glamour and professional care firsthand.</p>
                <h6>5/ Classic Manicure + Regular Polish – $32</h6>
                <p>his service begins with careful nail trimming and shaping, along with gentle cuticle attention to prepare your hands. Relax as a soothing hand massage with nourishing lotion eases tension, and finish with your favorite polish color for a perfect, polished look.</p>
                <h1>Nail Enhancements</h1>
                <img src={assets.menu7} alt="" />
                <div className="tcik-faq">
                  <h5></h5>
                  <div className="faq-prices-tick">
                  <span><TiTick/>Natural SNS Manicure – 60+</span>
                  <span><TiTick/>Color Powder Full-set- 60+</span>
                  <span><TiTick/>Natural SNS Color Change – 52+</span>
                  <span><TiTick/>Color Powder Fill- 50+ Change – 52+</span>
                  <span><TiTick/>CCoffin or Almond Shaping – 35+</span>
                  <span><TiTick/>Natural Dip Nails Extensions – 60+</span>
                  <span><TiTick/>Gel X Nails Extensions – 75+</span>
                  <span><TiTick/>Extra Length – 5+ 75+</span>
                  <span><TiTick/>3+ Colors – 10+</span>
                  <span><TiTick/>CND Builder Gel Extensions Full-set – 70+</span>
                  <span><TiTick/>CND Builder Gel Extensions Fill – 60+</span>
                  <span><TiTick/>Pink & White Acrylic Nails – 70+</span>
                  </div>
                </div>
                <h1>Waxing Menu</h1>
                <img src={assets.menu8} alt="" />
                <h1>Princess Services (Under 9 yrs old)</h1>
                <img src={assets.menu9} alt="" />
                <h1>Additional Services</h1>
                <img src={assets.menu10} alt="" />
                <div className="tcik-faq">
                  <h5></h5>
                  <div className="faq-prices-tick">
                  <span><TiTick/>Gel Polish Change Hands/Toes – 35+</span>
                  <span><TiTick/>Take Off – 20+</span>
                  <span><TiTick/>Gel Polish Change Acrylic – 40+</span>
                  <span><TiTick/>Take Off w/ Services – 10+</span>
                  <span><TiTick/>Polish Change Hands/Toes – 18+</span>
                  <span><TiTick/>Nail Design/Repair – 7+</span>
                  <span><TiTick/>Matte Top Coat – 10+</span>
                  
                  
                  </div>
                </div>
                
                <Ans minId={1} maxId={12.9}/>
                
              </div>
            </div>
            
    </>
  )
}

export default Menu