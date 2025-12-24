import React from 'react'
import AllHero from '../../components/AllHero'
import assets from '../../assets/assets'
import './gallery.css'

const Gallery = () => {
  return (
    <>
            <AllHero title={"GALLERY"} current={"gallery"}/>
                <div className='main-gallery-section bg-cl'>
        <h1>OUR GALLERY</h1>
        <div className="gallery-images" id='gallery-all-images'>
            <img src={assets.Post_1} alt="" />
            <img src={assets.Post_2} alt="" />
            <img src={assets.post_3} alt="" />
            <img src={assets.post_4} alt="" />
            <img src={assets.post_5} alt="" />
            <img src={assets.post_6} alt="" />
            <img src={assets.post_7} alt="" />
            <img src={assets.post_8} alt="" />
            <img src={assets.post_9} alt="" />
            <img src={assets.post_10} alt="" />
            <img src={assets.post_11} alt="" />
            <img src={assets.post_12} alt="" />
            <img src={assets.post_13} alt="" />
            <img src={assets.post_14} alt="" />
            <img src={assets.post_15} alt="" />
            <img src={assets.post_16} alt="" />
        </div>
    </div>
    </>
  )
}

export default Gallery