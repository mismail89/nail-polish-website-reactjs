import React from 'react'
import assets from '../assets/assets'
import './banner.css'
const Banner = () => {
  return (
    <>
        <div className="main-banner-section bg-cl">
            <div className="banner-heading-section" id='banner-heading'>
                <h4>Our Latest Blogs</h4>
                <button className='btn'>Read More Blogs</button>
            </div>
            <div className="banner-post-section">
                <div className="banner-left-posting">
                 <p>October 17, 2025</p>
                    <h5>Gel X Nails 101: Everything You Need to Know Before Trying Them</h5>
                </div>
                <div className="banner-right-posting">
                    <img src={assets.review4} alt="" />
                    <div className="right-posting-conent">
                    <p>October 19, 2025</p>
                    <p>How to Make Your Acrylic Nails Last Longer: Expert Tips</p>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}


export default Banner