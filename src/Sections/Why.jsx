import React from 'react'
import '../Styles/Why.css'
import AOS from 'aos'
// icon 
import { HiOutlineShieldCheck,HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import { LuQrCode, LuPalette, LuRefreshCw,LuPanelsTopLeft, LuLayers } from "react-icons/lu";

const dataDesc = [
    {
        "id": 1,
        "title": "Professional Branding",
        "desc": "Customized to match your cafe's colors, fonts, and unique aesthetic perfectly.",
        "icon": <LuPalette/>
    },
    {
        "id": 2,
        "title": "Easy Menu Updates",
        "desc": "Change prices, add seasonal specials, or hide out-of-stock items in seconds.",
        "icon": <LuRefreshCw/>
    },
    {
        "id": 3,
        "title": "QR Code Ready",
        "desc": "We provide high-resolution QR designs ready for printing on table stands.",
        "icon": <LuQrCode/>
    },
    {
        "id": 4,
        "title": "Better Experience",
        "desc": "High-resolution photos of your food lead to higher order values and happier guests.",
        "icon": <LuPanelsTopLeft/>
    },
    {
        "id": 5,
        "title": "Mobile Responsive",
        "desc": "Guaranteed to look stunning on iPhones, Androids, and tablets alike.",
        "icon": <HiOutlineDevicePhoneMobile/>
    },
    {
        "id": 6,
        "title": "Beyond PDFs",
        "desc": "Interactive menus are far superior to static PDFs that require zooming and pinching.",
        "icon": <LuLayers/>
    }
]

function Why() {
  return (
    <div className='why-container' id='why'>

        <div className="why-header">
            <div className="why-text" data-aos='zoom-out'>
                <h1>Why Modern Businesses Need It</h1>
                <p> 
                    Traditional menus are static and expensive to change. <br />
                    LuminousID gives you the flexibility to grown and adapt your business in real-time while impressing your tech-savvy guests.
                </p>
            </div>
            <div className="why-btn" data-aos='zoom-out'>
                <button>
                    <HiOutlineShieldCheck className='why-icon'/>
                    <div className="btn-text">
                        <span>100% Reliable</span>
                        <p>Cloud-hosted solutions</p>
                    </div>
                </button>
            </div>
        </div>

        <div className="why-content">
            {dataDesc.map((item, index) =>(
                <div 
                    className="why-card" 
                    key={item.id}
                    data-aos='fade-up'
                    data-aos-delay={index * 300}
                >
                    <div className="why-icon">
                        {item.icon}
                    </div>
                    <div className="why-desc">
                        <span>{item.title}</span>
                        <p>{item.desc}</p>
                    </div>
                </div>
            ))}
        </div>
        
    </div>
  )
}

export default Why