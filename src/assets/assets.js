import logo from "./logo.png"
import review1 from './review_1.jpg'
import review2 from './review_2.jpg'
import review3 from './1.jpg'
import review4 from './2.jpg'
import review5 from './3.jpg'
import review6 from './4.jpg'
import review7 from './5.jpg'
import review8 from './6.jpg'
import bg from './bg_img.png'
import bg2 from './bg_2.png'
import Post_1 from './post_1.png'
import Post_2 from './post_2.png'
import post_3 from './post_3.png'
import post_4 from './post_4.png';
import post_5 from './post_5.png';
import post_6 from './post_6.png';
import post_7 from './post_7.png';
import post_8 from './post_8.png';
import post_9 from './post_9.png';
import post_10 from './post_10.png';
import post_11 from './post_11.png';
import post_12 from './post_12.png';
import post_13 from './post_13.png';
import post_14 from './post_14.png';
import post_15 from './post_15.png';
import post_16 from './post_16.png';
import png from './png.jpg'
import faq1 from './faq-1.jpg'
import faq2 from './faq-2.jpg'
import faq3 from './faq-3.jpg'
import faq4 from './faq-4.jpg'
import faq5 from './faq-5.jpg'
import faq6 from './faq-6.jpg'
import faq7 from './faq-7.jpg'
import faq8 from './faq-8.jpg'
import faq9 from './faq-9.jpg'
import faq10 from './faq-10.jpg'
import faq11 from './faq-11.jpg'
import faq12 from './faq-12.jpg'
import pop from './pop.webp'
import menu1 from './menu1.webp'
import menu2 from './menu2.webp'
import menu3 from './menu3.webp'
import menu4 from './menu4.webp'
import menu5 from './menu5.webp'
import menu6 from './menu6.webp'
import menu7 from './menu7.webp'
import menu8 from './menu8.webp'
import menu9 from './menu9.webp'
import menu10 from './menu10.webp'

import ps1 from './ps_1.webp'
import ps2 from './ps_2.webp'
import ps3 from './ps_3.webp'
import ps4 from './ps_4.webp'
import ps5 from './ps_5.webp'
import city from './city.webp'


const items = [
  {
    id: 1,
    title: "Gel-X®, Builder Gel overlay, or Acrylic—how do I choose?",
    description: "Choose Gel-X® for lightweight, full-coverage tips that soak off and are replaced each visit—great for clean shape changes without fills. Pick a Builder Gel overlay to reinforce flexible or peeling nails with a smooth, natural look. Select Acrylic when you want sculpted strength and precise control of length and structure. We match your routine and wear goals at consultation in our Avondale studio off W Indian School Rd."
  },
  {
    id: 2,
    title: " How long do Gel-X® sets typically wear? Are there fills?",
    description: "Most guests see three to four weeks or more depending on growth, activity, and home care. Gel-X® is a soak-off system—there are no fills; you receive a fresh set each visit."
  },
  {
    id: 3,
    title: " Builder Gel overlay vs Gel Manicure—what feels and looks different?",
    description: " Builder Gel overlay adds a light, supportive layer that smooths ridges and resists peeling for a tidy, natural finish. A Gel Manicure cures thin and glossy for a sleek, flexible feel. Prefer reinforcement without bulk? Choose Builder Gel. Love a minimal profile? Choose Gel Manicure."
  },
  {
    id: 4,
    title: "Dip Powder (SNS) vs Gel Manicure—how should I decide?",
    description: "Dip Powder is typically harder and more wear-resistant with a slightly thicker profile. A Gel Manicure is thinner and more flexible, often chosen for a natural aesthetic and easy color changes. Pick durability (Dip) versus low-profile feel (Gel)."
  },
  {
    id: 5,
    title: "My nails are thin or peeling—what is the safest strengthening path?",
    description: "Start with a Builder Gel overlay and conservative lengths for a few visits; pair with gentle prep and daily oiling. We will map a simple plan during your consult near Dysart Rd / 107th Ave."
  },
  {
    id: 6,
    title: "What is special about your Builder Gel products?",
    description: " Our Builder Gel is HEMA-free (2-Hydroxyethyl Methacrylate) and TPO-free (Diphenyl(2,4,6-trimethylbenzoyl)phosphine oxide) and formulated for very low heat during cure to help minimize “burn” sensations. We also modulate lamp cycles for comfort."
  },
  {
    id: 7,
    title: " Which Gel-X® brand do you use? Are you certified?",
    description: "We use Aprés Gel-X®, the original Gel-X® system. We are an Aprés Certified Store, and our staff are trained and certified in the Aprés Gel-X® system for consistent prep, placement, and soak-off."
  },
  {
    id: 8,
    title: " I often feel heat under lamps elsewhere—will this be different?",
    description: " We use low-heat curing techniques, thin controlled layers, and adjusted flash times. Tell your artist if you are sensitive; we will tailor the process."
  },
  {
    id: 9,
    title: " Can I switch from Acrylic to Builder Gel or Gel-X®?",
    description: "Yes. We perform a careful removal, assess nail condition, then fit either a Builder Gel overlay (reinforcement) or Gel-X® (lightweight length). Many transitioning guests appreciate our low-heat approach."
  },
  {
    id: 10,
    title: "Spa Pedicure vs Organic Pedicure—what changes in products and steps?",
    description: "Both include a soothing soak, shaping, meticulous cuticle care, exfoliation, a relaxing massage, and polish. The Organic Pedicure uses premium, certified-organic products and can be set fragrance-light for sensitivities—easy to pair with errands around Palm Valley or Gateway Pavilions."
  },
  {
    id: 11,
    title: "Short on time—what can I complete in about an hour on weekdays?",
    description: " A Classic Manicure or a streamlined Spa Pedicure is planned to finish in roughly an hour. Note your time window at booking; quick access from I-10 (via Dysart or 107th Ave) keeps timing simple."
  },
  {
    id: 12,
    title: " Do you offer fragrance-light or sensitive-skin options?",
    description: "Yes. We can choose low-fragrance products, adjust exfoliation strength, and tailor massage oils. Mention sensitivities at booking or upon arrival."
  },
  {
    id: 12.1,
    title: " Can you recreate my inspiration (French, chrome, ombré, minimalist)?",
    description: "Yes—bring a photo. We will confirm palette, finish, complexity, and timing so your look aligns with your schedule."
  },
  {
    id: 12.2,
    title: "How is nail art priced?",
    description: "A simple tiered approach based on complexity and time. We quote clearly before we begin so you can select the level that fits today’s visit."
  },
  {
    id: 12.3,
    title: "Is removal for Gel-X®, Gel, or Dip safe?",
    description: "Yes—professional soak-off and gentle refinement prepare a clean base. We never pry or peel, protecting the natural plate."
  },
  {
    id: 12.31,
    title: "Do you take walk-ins, or should I reserve?",
    description: "Book online to secure your time. Walk-ins are welcomed based on artist availability; afternoons and weekends fill sooner. Weekday mornings are usually most flexible for Goodyear, Glendale, and Litchfield Park guests."
  },
  {
    id: 12.32,
    title: "How do pairs or small groups book side-by-side?",
    description: " Reserve ahead so we can align chairs, artists, and timing—for example, side-by-side pedicures or a Gel-X® + Builder Gel combo."
  },
  {
    id: 12.33,
    title: "How often should I maintain each system?",
    description: "Planning guide: Gel-X® fresh set about every 3–4+ weeks (no fills), Builder Gel re-balance on a similar cadence, Acrylic fills every 2–3 weeks. We tailor based on growth and daily hand use."
  },
  {
    id: 12.4,
    title: " What does “hospital-grade cleanliness” mean here?",
    description: " Metal tools are sterilized using an autoclave or hospital-grade disinfectant; files and buffers are new for each guest. Stations and pedicure areas are cleaned between guests for a calm, sanitary experience."
  },
  {
    id: 12.41,
    title: "What is parking like?",
    description: "Free, convenient parking is available in-center and nearby along W Indian School Rd, with quick in-and-out access just off Dysart / 107th Ave."
  },
  {
    id: 12.42,
    title: "Which landmarks are nearby for planning errands?",
    description: " Close to Palm Valley, Gateway Pavilions, Westgate Entertainment District, and Park West—making it easy to pair services with dining or shopping around the West Valley."
  },
  {
    id: 12.5,
    title: " Which payment methods and gift card options do you offer?",
    description: "We accept common in-studio payment methods. Gift cards are available in-store or by phone (not sold online). Front desk can tailor amounts to typical service pairings."
  },
  {
    id: 12.6,
    title: "How do you make pricing clear before service begins?",
    description: "You receive a firm, transparent price during your in-person consultation before we start. Preview starting prices on our Menu, then choose any add-ons or art tiers with your artist."
  },
  {
    id: 12.7,
    title: "Can you remove work done elsewhere?",
    description: "Yes—professional soak-off with gentle refinement. After removal, we prep for your chosen service (Gel-X®, Builder Gel, Acrylic, or a restorative manicure)."
  },
  {
    id: 12.8,
    title: "Do you offer low-fragrance or custom product selections for sensitivities?",
    description: " Yes. We can tailor product choices and exfoliation strength; please mention preferences when booking or at arrival so we can prepare your station."
  },
  {
    id: 12.9,
    title: "Accessibility—what should I know?",
    description: "Street-level access at 10665 W Indian School Rd with free parking nearby. If you require additional assistance, let us know when booking so we can set an appropriate station."
  },
  
  {
    id: 13,
    title: "Where is Element Nail Bar in Avondale located on W Indian School Rd?",
    description: "You will find us at 10665 W Indian School Rd, Avondale, AZ 85392, just off Dysart Rd / 107th Ave with easy, free parking in-center."
  },
  {
    id: 14,
    title: "Do you serve guests from Goodyear and Glendale?",
    description: "Yes—our West Valley studio regularly welcomes guests from Goodyear (Palm Valley) and Glendale (Westgate / Park West) thanks to quick routes via I-10, Loop 101, and Loop 303."
  },
  {
    id: 15,
    title: "What are the best routes to your Avondale studio?",
    description: "From Goodyear: Indian School east or McDowell → Dysart/107th Ave → Indian School. From Glendale/Westgate: Loop 101 → Indian School west, or Camelback → 107th Ave → Indian School. From Litchfield Park: Indian School east to Dysart/107th Ave."
  },
  {
    id: 16,
    title: " Is parking easy near Dysart/107th Ave?",
    description: "Yes—there is free, convenient parking in the center and along W Indian School Rd with quick in-and-out access."
  },
  {
    id: 17,
    title: "Searching for a nail salon near me—are you close to the West Valley corridors?",
    description: "We are minutes from I-10 and near Loop 101/303, making us a simple stop for West Valley “near me” searches."
  },
  {
    id: 18,
    title: "What sets your West Valley nail studio apart?",
    description: "Calm space, steady-handed artists, and refined finishes—plus certified systems and clear pricing before service."
  },
  {
    id: 19,
    title: "Do you use the original Aprés Gel-X® system at your Avondale location?",
    description: "Yes—we are an Aprés Certified Store, and our team is Aprés-trained for consistent prep, placement, and soak-off."
  },
  {
    id: 20,
    title: "Is your Builder Gel comfortable for sensitive clients?",
    description: "Our Builder Gel is HEMA-free (2-Hydroxyethyl Methacrylate) and TPO-free (Diphenyl(2,4,6-trimethylbenzoyl)phosphine oxide) and cures with very low heat; we modulate lamp cycles for comfort."
  },
  {
    id: 21,
    title: "How do you handle cleanliness and tool care?",
    description: "Metal tools are sterilized using an autoclave or hospital-grade disinfectant; files and buffers are new for each guest; stations are cleaned between services."
  },
  {
    id: 22,
    title: "Which nail services are most popular in Avondale and Goodyear?",
    description: "Gel-X®, Builder Gel overlays, Gel Manicures, Acrylic, Dip/SNS, and Pedicures (including Organic Pedicures)."
  },
  {
    id: 23,
    title: "Gel-X® in Avondale—why choose your studio?",
    description: " We apply the original Aprés Gel-X® with certified technique; sets are lightweight and refreshed each visit, with clean, professional removal."
  },
  {
    id: 24,
    title: "Builder Gel overlay—who is it best for if I am coming from Glendale?",
    description: " Choose Builder Gel for a smooth, strengthening layer that resists peeling while keeping a natural look—easy access via Loop 101 → Indian School Rd west."
  },
  {
    id: 25,
    title: "Hard Gel vs Builder Gel—how do they differ?",
    description: "Hard Gel sculpts durable length and shape; Builder Gel overlays your natural nails for reinforcement. We will match the system to your lifestyle and maintenance plan."
  },
  {
    id: 26,
    title: "Acrylic nails—what shapes and lengths can I book in Avondale?",
    description: "Short to long in oval, almond, coffin, and more; maintain fills about every two to three weeks to keep structure balanced."
  },
  {
    id: 27,
    title: "Dip/SNS vs Gel Manicure—how should I choose in the West Valley?",
    description: "Dip/SNS offers harder, longer wear with a thicker profile; a Gel Manicure is thinner and flexible for easy color changes. We remove both professionally."
  },
  {
    id: 28,
    title: "Which pedicure should I choose near Palm Valley or Westgate?",
    description: "The Spa Pedicure is a calm refresh; the Organic Pedicure uses premium, certified-organic products and can be set low-fragrance on request."
  },
  {
    id: 29,
    title: "Can you recreate inspiration photos (French, chrome, ombré, minimalist)?",
    description: "Yes—bring a photo. We will confirm palette, finish, and complexity, then set a clear plan before we begin."
  },
  {
    id: 30,
    title: "How is nail art priced?",
    description: "A simple tiered approach based on design complexity and time; your artist will quote clearly before starting."
  },
   {
    id: 31,
    title: "Do you accept walk-ins, or should I book online?",
    description: " Book online to secure your ideal time; walk-ins are welcomed based on artist availability. Weekday mornings are usually the most flexible."
  }, {
    id: 32,
    title: " Can pairs or small groups sit together?",
    description: "Yes—reserve ahead so we can align chairs and artists for side-by-side pedicures or a Gel-X® + Builder Gel combination."
  }, {
    id: 33,
    title: " First visit—what should I know before arriving on W Indian School Rd?",
    description: "Plan a relaxed arrival to 10665 W Indian School Rd; parking is free nearby. Bring inspiration photos and note any sensitivities so we can tailor products and pacing."
  }, {
    id: 34,
    title: "Is your Avondale studio accessible?",
    description: "Street-level access with free parking close by; let us know at booking if you need assistance so we can prepare the right station."
  }, {
    id: 35,
    title: " How do you make pricing clear?",
    description: "We provide a firm, transparent price during your in-person consultation before service begins; you can preview starting prices on our Menu."
  }, {
    id: 36,
    title: "Do you sell gift cards for friends in Goodyear or Glendale?",
    description: "Yes—in-store or by phone (not sold online). We can tailor amounts to popular service pairings."
  },
];
const mainpageques = [
    {
    id: 1,
    title: "Where exactly are you located?",
    description: "10665 W Indian School Rd, Avondale, AZ 85392, near the Dysart Rd / 107th Ave corridor—central to the West Valley and minutes from Goodyear, Glendale, and Litchfield Park."
  },
  {
    id: 2,
    title: "Best routes from nearby cities?",
    description: "Goodyear (Palm Valley): Indian School Rd east or McDowell Rd → Dysart/107th Ave → Indian School."
  },
  {
    id: 3,
    title: "What is parking like?",
    description: "Free, convenient parking is available in-center and nearby along W Indian School Rd, with quick in-and-out access just off Dysart / 107th Ave."
  },
]
 const polishes = [
  {
    image: ps1,
    header: "Gel X Nails",
    detail: "Our certified nail artists use the award-winning Aprés Gel-X® system to create extensions that feel light yet durable. These nails move naturally and give your hands a clean, modern look that lasts beautifully."
  },
  {
    image: ps2,
    header: "Builder Gel Nails",
    detail: "This gentle, zero-heat application strengthens and protects natural nails while providing a smooth, durable base. Ideal for clients who love creative nail art with added strength and long-lasting protection."
  },
  {
    image: ps3,
    header: "Dip Powder Nails (SNS Nails)",
    detail: "SNS nails bring a strong, vibrant, and chip-free finish without UV light. The powder formula offers lasting color, flawless coverage, and a breathable feel that keeps nails healthy underneath."
  },
  {
    image: ps4,
    header: "Acrylic Nails",
    detail: "For bold transformations, acrylic nails deliver unmatched strength, custom shaping, and endless design choices. They’re built for lasting durability and perfect for those who love polished, expressive style."
  },
  {
    image: ps5,
    header: "Spa Pedicure",
    detail: "Unwind with our best pedicure Scottsdale experience that pampers you from heel to toe. Enjoy deep exfoliation, a relaxing massage, and nourishing care that leaves your feet refreshed, smooth, and perfectly renewed."
  }
];


const reviews = [
  {
    image: review1,
    name: "Sophia L.",
    date: "30 October 2025",
    text: "The prices were fair for the quality. Element Nail Bar in Avondale located is beautiful, and even after waiting for my Gel X nails Avondale, the results were stunning. Thank you for the amazing service!"
  },
  {
    image: review2,
    name: "Daniel M.",
    date: "22 October 2025",
    text: "Wonderful ambiance and friendly staff. My SNS nails near me lasted longer than expected. Slight delay in service, but the precision and care made it absolutely worth it!"
  },
  {
    image: review3,
    name: "Ayesha K.",
    date: "18 October 2025",
    text: "Loved the attention to detail at Element Nail Bar in Avondale located. The nail technician was patient, ensuring my builder gel Avondale manicure was perfect. Highly recommend this nail salon Avondale!"
  },
  {
    image: review4,
    name: "Carlos R.",
    date: "12 October 2025",
    text: "Walked in without an appointment and got seated quickly. The pedicure Avondale was relaxing and professional. I’ll definitely return to this nail salon in Avondale for my next visit."
  },
  {
    image: review5,
    name: "Emily T.",
    date: "05 October 2025",
    text: "Beautiful nail art and very clean environment. Prices are reasonable for the quality. My go-to spot in Avondale for SNS nails near me and stylish manicures!"
  },
  {
    image: review6,
    name: "Zara N.",
    date: "01 October 2025",
    text: "The nail artist at Element Nail Bar in Avondale located is incredibly skilled. I showed her a Pinterest design, and she recreated it flawlessly. Will definitely book again for Gel X nails Avondale!"
  }
];

import spa1 from './spa_1.webp'
import spa2 from './spa_2.webp'
import spa3 from './spa_3.webp'
import dip1 from './dip_1.webp'
import bul1 from './bul_1.jpg'
import bul2 from './bul_4.png'
import bul3 from './bul_3.jpg'
import bul4 from './bul_2.webp'
import bul5 from './bul_5.jpg'
// / cities pics /////
import ct1 from './ct1.png'
import ct2 from './building-night.jpg'
import ct3 from './El Mirage.jpg'
import ct4 from './Goodyear.jpg'
import ct5 from './Litchfield.jpg'
import ct6 from './Maryvale.jpg'
import ct7 from './PebbleCreek.jpg'
import ct8 from './Sun City.jpg'
import ct9 from './Surprise.jpg'
import ct10 from './Tolleson.jpg'
import ct11 from './Village.jpg'
const assets = {
    logo,
    items,
    reviews,
    polishes,
    review3,
    review4,
    review5,
    review6,
    bg,
    bg2,
    Post_1,
    Post_2,
    post_3,
    post_4,
    post_5,
    post_6,
    post_7,
    post_8,
    post_9,
    post_10,
    post_11,
    post_12,
    post_13,
    post_14,
    post_15,
    post_16,
    png,
    faq1,
    faq2,
    faq3,
    faq4,
    faq5,
    faq6,
    faq7,
    faq8,
    faq9,
    faq10,
    faq11,
    faq12,
    mainpageques,
    pop, menu1, menu2, menu3, menu4, menu5, menu6, menu7, menu8, menu9, menu10,
    city, spa1, spa2, spa3, dip1, bul1, bul2, bul3, bul4, bul5,ct1,ct2,ct3,ct4,ct5,ct6,ct7,ct8,ct9,ct10,ct11
}

export default assets;