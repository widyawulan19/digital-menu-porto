import React from 'react'
import '../Styles/Footer.css'
import imgLogo from '../Assets/logo-lumin-remove.png'
import { FaRegCopyright, FaWhatsapp } from "react-icons/fa6";
import { MdOutlineAttachEmail } from "react-icons/md";

const dataFooter = [
    {
        "id":1,
        "category":"Servives",
        "items":[
            {
                "id":1,
                "detail":"Digital Menu Website"
            },
            {
                "id":2,
                "detail":"Cafe & Business Landing Page "
            },
            {
                "id":3,
                "detail":"QR Code Menu"
            },
            {
                "id":4,
                "detail":"Interactive Menu Experience"
            },
            {
                "id":5,
                "detail":"Menu Updates & Maintenance"
            }
        ]
    },
    {
        "id":2,
        "category":"Company",
        "items":[
            {
                "id":1,
                "detail":"About Us"
            },
            {
                "id":1,
                "detail":"Our Portfolio"
            },
            {
                "id":1,
                "detail":"Process"
            },
            {
                "id":1,
                "detail":"Contact"
            },
            {
                "id":1,
                "detail":"More Info"
            }
        ]

    }
]

function Footer() {
  return (
    <div className='footer-container'>
        
        <div className="footer-header">
            <div className="fh-left" data-aos='fade-up'>
                <img src={imgLogo} alt="Logo Pic" />
                <p>
                    LuminousID creates modern digital menu websites designed to help businesses look more professional, accessible, and engaging through seamless mobile experiences and QR-based menus ☕✨.
                </p>
            </div>

            <div className="fl-center" data-aos='fade-up' data-aos-delay='200'>
                {dataFooter.map((menu) =>(
                    <div className="fl-card" key={menu.id}>
                        <h4>{menu.category}</h4>
                        {menu.items.map((item) =>(
                            <ul key={item.id}>
                                <li>{item.detail}</li>
                            </ul>
                        ))}
                    </div>
                ))}

            </div>
            <div className="fl-right" data-aos='fade-up' data-aos-delay='200'>
                <h4>Contact</h4>
                <p className='p'><FaWhatsapp/> +62 851 2296 9446</p>
                <p className='p'><MdOutlineAttachEmail/> luminous19.id@gmail.com</p>
            </div>
        </div>
        
        <div className="footer-bottom">
            <div className="fb-left">
                <p>
                    <FaRegCopyright/> 
                    2026 LuminousID Creative . All rights reserved.
                </p>
            </div>
            <div className="fb-right">
                <p>Privacy policy</p>
                <p>Terms of service</p>
                <p>Cookis</p>
            </div>
        
        </div>
    </div>
  )
}

export default Footer