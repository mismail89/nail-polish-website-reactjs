import React, { useRef } from 'react'
import { SlArrowLeft } from "react-icons/sl";
import { SlArrowRight } from "react-icons/sl";
import { IoStarSharp } from "react-icons/io5";
import { BsFillPatchCheckFill } from "react-icons/bs";
import { FaYoutube } from "react-icons/fa";

import '../pages/home/home.css'
import assets from './../assets/assets'
import TrustindexWidget from './Trust';
const review = () => {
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
         <div className="reviews-section bg-cl">
                    {/* <h1>What Our Lovely Avondale Clients Are Saying</h1>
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
                    </div> */}
                    <TrustindexWidget />
                </div>
    </>
  )
}

export default review