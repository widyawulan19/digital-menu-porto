import React, { useEffect } from 'react'
import '../Styles/About.css'
import { LuQrCode, LuSparkles } from "react-icons/lu";
import { IoFlashOutline } from "react-icons/io5";
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import '../Styles/About.css';
import AOS from 'aos'


const aboutData = [
   {
    "id": 1,
    "title": "Scan QR Code",
    "desc": "Accessible through a simple scan at the table. No physical menus to clean or replace.",
    "icon": <LuQrCode/>
  },
  {
    "id": 2,
    "title": "No App Needed",
    "desc": "Works directly in the mobile browser. Instant access without any downloads.",
    "icon": <IoFlashOutline/>

  },
  {
    "id": 3,
    "title": "Mobile First",
    "desc": "Pixel-perfect design optimized for every screen size and smartphone brand.",
    "icon": <HiOutlineDevicePhoneMobile/>

  },
  {
    "id": 4,
    "title": "Modern Experience",
    "desc": "Elevate your brand perception with premium visuals and smooth animations.",
    "icon": <LuSparkles/>

  }
];

function About() {

  useEffect(()=>{
    AOS.init({
            duration:1000,
            once:false,
            mirror:true
        })
  })


  return (
    <div className='about-container' id='about'>
        <div className="about-title" data-aos='fade-up'>
            <h2>Simple - Modern - Digital</h2>
        </div>

        <div className="about-desc" data-aos='fade-up'>
            <p>
                We create custom-branded digital experiences that sit at the heart of your dining room. Give your customers the power to browse and order from their own devices. 
            </p>
        </div>

        <div className="about-card">
            {aboutData.map((menu,index) =>(
                <div 
                      className="about-box" 
                      key={menu.id}
                      data-aos='fade-up'
                      data-aos-delay={index * 300}
                
                >
                    <div className="about-icon">
                        {menu.icon}
                    </div>
                    <span>{menu.title}</span>
                    <p>{menu.desc}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default About

