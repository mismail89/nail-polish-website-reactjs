import React, { useRef, useState } from 'react'
import './home.css'
import assets from '../../assets/assets'
import { SlArrowLeft } from "react-icons/sl";
import { SlArrowRight } from "react-icons/sl";
import { IoStarSharp } from "react-icons/io5";
import { BsFillPatchCheckFill } from "react-icons/bs";
import { FaYoutube } from "react-icons/fa";
import Gallery from '../../components/Gallery';
import Hero from '../../components/Hero';
import Map from '../../components/Map';
import Ans from '../../components/Ans';
import Banner from '../../components/Banner';
import TrustIndexWidget from '../../components/Trust';
import Review from '../../components/review';




const Home = () => {
    const [activeId, setActiveId] = useState(null)
    const reviewContainerRef = useRef(null);

    const scrollByOneReview = (direction) => {
    const container = reviewContainerRef.current;
    const review = container.querySelector('.review');
    if (container && review) {
      const scrollAmount = review.offsetWidth + 20; // 20px = gap
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };
  return (
    <>
    <Hero />
        <div className="main-home">
            <div className='main-content'>
            <h2>Why We Are the Best Nail Spa Near You in Avondale</h2>
            <p className='para'>In the heart of Avondale (to be specific, near our welcoming location, Element Nail Bar in Avondale located has become a trusted place where relaxation meets elegant creativity. Surrounded by the neighborhood’s friendly energy, it’s easy for locals and visitors alike to stop in, unwind, and enjoy exceptional nail care. Whether you’re coming from Goodyear, Litchfield Park, Tolleson, Buckeye, Glendale, or Phoenix, we invite you to experience our clean, organic, and stylish environment. From refined details to expert techniques, we focus on one thing above all—your comfort and satisfaction.</p>
            </div>
            <div className='ans-que'>
                {
                    assets.mainpageques.map((item)=>(
                        <div className='hrline' key={item.id} onClick={()=> activeId===item.id? setActiveId(null): setActiveId(item.id)}>
                        <div>
                            <h3>{item.title}</h3>
                            <p className='para plus'>{activeId===item.id?"-":"+"}</p>
                        </div>
                         {activeId === item.id && <p className='para'>{item.description}</p>}
                        </div>
                    ))
                }
            </div>
        </div>

        {/* second part of home page reviews page  */}

        {/* <div className="reviews-section bg-cl">
            <h1>What Our Lovely Avondale Clients Are Saying</h1>
            <div className="main-reviews">
                <div className="review-div" ref={reviewContainerRef}>
                    <button onClick={() => scrollByOneReview('left')} className='left-btn'><SlArrowLeft/></button>
                    <button onClick={() => scrollByOneReview('right')} className='right-btn'><SlArrowRight/></button>
                    {
                        assets.reviews.map((review, index)=>(
                            <div className='review'>
                                <div className='review-name'>
                                    <div className='review-image'>
                                    <div className='review-profile'>
                                        <img src={review.image} alt="" />
                                        </div>
                                        <div className='review-date'>
                                            <p className='name'>{review.name}</p>
                                            <p className='date'>{review.date}</p>
                                        </div>
                                    </div>
                                    <div className="review-google">
                                        <img src="https://img.icons8.com/?size=100&id=17949&format=png&color=000000" alt="" />
                                    </div>
                                </div>
                                <div className="stars">
                                    <p className='star'><IoStarSharp/><IoStarSharp/><IoStarSharp/><IoStarSharp/><IoStarSharp/></p>
                                    <p className='auth'><BsFillPatchCheckFill/></p>
                                </div>
                                <div className="review-text">
                                    <p>{review.text}</p>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
            <div className='google-number'>
                <p>Google rating score:5.0 of 5,based on</p>
                <a href="">1340 reviews</a>
            </div>
        </div> */}
        <Review />

        {/* // youtube video section  */}
        <div className="main-youtube-section bg-cl">
            <div className="left-youtube-video-section">
                 <iframe
    src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fweb.facebook.com%2Freel%2F1538364404251375%2F&show_text=false&width=476&t=0" style={{position: 'absolute',top: 0,
    left: 0,width: '100%',height: '100%',border: 'none',overflow: 'hidden',}} scrolling="no" frameBorder="0" allowFullScreen
    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
  />
            </div>
            <div className="right-youtube-section">
                <h1>A Close Look Inside Our Avondale Nail Bar</h1>
                <p>Life brings endless tasks every day, and Element Nail Bar in Avondale located is your space to unwind, relax, and enjoy peaceful moments meant just for you!</p>
                <p>Element Nail Bar in Avondale located is a trusted and elegant destination for beautiful nails and relaxation. Every detail here is designed to help you pause, breathe, and feel completely cared for. From the soft lighting to the calming environment, each visit surrounds you with peace and comfort. Our talented nail artists and friendly team greet you warmly, ensuring you experience exceptional service, lasting beauty, and genuine care from start to finish.</p>
                
            </div>
        </div>
        

        {/* /// nail polish section /// */}

        <div className="nail-polish-section bg-cl">
            <div className="polish-headings">
                <h1>Elements Most Loved Organic Pedicures and Artistic Nail Extension Services</h1>
                <p>At Element Nail Bar in Avondale located, every treatment is crafted to help you feel relaxed, refreshed, and confident. From strength-boosting builder gel Avondale services to lightweight gel x nails Avondale, we combine style, care, and comfort in every detail.</p>
            </div>
            <div className="polish-rows" id='polish-mobile-view'>
                {
                    assets.polishes.map((item, index)=>(
                        <div key={index} className='each-polish'>
                            <img src={item.image} alt="" />
                            <div className='polish-detail'>
                                <h4 className='polish-h4'>{item.header}</h4>
                                <p>{item.detail}</p>
                            </div>
                        </div>
                    ))
                }
                
            </div>
            
                
            <img className='main-img' id='img' src={assets.bg2} alt="" />
        </div>

        <Gallery />
        <Map/>
        <Ans minId={13} maxId={36}/>
        <Banner/>
    </>
  )
}

export default Home