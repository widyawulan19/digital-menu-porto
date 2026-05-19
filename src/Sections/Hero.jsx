import React, { useEffect } from 'react'
import '../Styles/Hero.css'
import { FaArrowRight } from "react-icons/fa6";
import heroImg from '../Assets/heroImg.png'

function Hero() {


  return (
    <div className='hero-container' id='hero'>
        <div className="hero-left">
          <div className="hl-text" data-aos='fade-up'>
             <h1>Digital Menu & Website for <span>Modern</span> Businesses</h1>
              <p>Transform your customer experience with seamless QR-based digital menus. No app required , just scan and order beautifully on any smartphone</p>   
          </div>
          
          <div className="hl-btn" data-aos='fade-up'>
              <a 
                    href="https://wa.me/6285122969446?text=Hello%20Lumi%2C%20I%20want%20to%20order%20a%20digital%20menu"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                      <button className='btn-primary'>Get Started Now <FaArrowRight/> </button>
                </a>
            <a href="#catalog">
              <button className='btn-secondary'>View Catalog</button>
            </a>
          </div>

          <div className="hl-footer" data-aos='fade-right'>
            <p>Trusted by <span>50+</span> modern business</p>
          </div>
         
        </div>
        
        <div className="hero-right">
          <div className="hr-image">
            <img src={heroImg} alt="Hero Image" data-aos='zoom-out'/>
          </div>
        </div>
    </div>
  )
}

export default Hero