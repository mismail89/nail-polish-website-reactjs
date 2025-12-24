import React from 'react'
import './gallery.css'
import assets from '../assets/assets'
import {Link} from 'react-router-dom'
const Gallery = () => {
  return (
    <div className='main-gallery-section bg-cl'>
        <h1>OUR GALLERY</h1>
        <div className="gallery-images" id='gallery-all-images'>
            <img src={assets.Post_1} alt="" />
            <img src={assets.Post_2} alt="" />
            <img src={assets.post_3} alt="" />
            <img src={assets.post_4} alt="" />
        </div>
        <Link to={'/gallery'} className='btn' href="">VIEW MORE GALLERY</Link>
    </div>
  )
}

export default Gallery