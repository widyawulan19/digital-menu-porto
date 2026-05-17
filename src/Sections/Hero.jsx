import React from 'react'
import '../Styles/Hero.css'
import { FaArrowRight } from "react-icons/fa6";
import heroImg from '../Assets/heroImg.png'

function Hero() {
  return (
    <div className='hero-container'>
        <div className="hero-left">
          <div className="hl-text">
             <h1>Digital Menu & Website for <span>Modern</span> Businesses</h1>
              <p>Transform your customer experience with seamless QR-based digital menus. No app required , just scan and order beautifully on any smartphone</p>   
          </div>
          
          <div className="hl-btn">
            <button className='btn-primary'>Get Started Now <FaArrowRight/> </button>
            <button className='btn-secondary'>View Portfolio</button>
          </div>

          <div className="hl-footer">
            <p>Trusted by <span>50+</span> modern business</p>
          </div>
         
        </div>
        
        <div className="hero-right">
          <div className="hr-image">
            <img src={heroImg} alt="Hero Image" />
          </div>
        </div>
    </div>
  )
}

export default Hero