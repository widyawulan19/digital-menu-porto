import React from 'react'
import '../Styles/Hero.css'
import logoImg from '../Assets/lumin-logo.png'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='navbar-container'>
        <div className="navbar-content">
            <div className="nav-logo">
                <a href="#hero">
                    <h4>LuminousId</h4>
                </a>
                {/* <img src={logoImg} alt="Logo Image" /> */}
            </div>

            <div className="nav-center">
                <a href="#about">Solutions</a>
                <a href="#why">Benefits</a>
                <a href="#catalog">Catalog</a>
                <a href="#pricing">Packages</a>
                
                
                {/* <Link>Benefits</Link> */}
                {/* <Link>Portofolio</Link> */}
                {/* <Link>Pricing</Link> */}
            </div>

            <div className="nav-right">
                <a 
                    href="https://wa.me/6285122969446?text=Hello%20LuminousID%2C%20I%20want%20to%20order%20a%20digital%20menu"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <button>Order Now</button>
                </a>
            </div>
        </div>
    </div>
  )
}

export default Navbar

// 085122969446