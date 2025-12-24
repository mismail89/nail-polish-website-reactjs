import React from 'react'
import { FaYoutube } from "react-icons/fa";
import assets from './../assets/assets'
import '../pages/home/home.css'
const youtube = () => {
  
  return (
    <>
         <div className="main-youtube-section bg-cl">
                    <div className="left-youtube-video-section">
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
                    <div className="right-youtube-section">
                        <h1>Discover the Art of Elegant Nails at Our Nail Salon in Avondale</h1>
                        <p>Step inside a space where creativity meets calm. Our salon isn’t just about nails — it’s about giving you a moment to relax, recharge, and leave feeling your absolute best. From the soft lighting to the friendly smiles, every detail is designed to make you feel pampered from the moment you walk in.</p>
                        <p>Element Nail Bar is a renowned and reliable nail salon in Avondale. Here, we create every detail to help you slow down and feel cared for. From the gentle lighting to the soothing atmosphere, each visit is about comfort and calm. Our skilled artists and staff welcome you with warmth. So, you can feel the beauty and exceptional care not only on your nails, but throughout the space.</p>
                    </div>
                </div>
    </>
  )
}

export default youtube