import React from 'react'
import '../Styles/Hero.css'
import logoImg from '../Assets/lumin-logo.png'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='navbar-container'>
        <div className="navbar-content">
            <div className="nav-logo">
                <h4>LuminousId</h4>
                {/* <img src={logoImg} alt="Logo Image" /> */}
            </div>

            <div className="nav-center">
                <Link to='#about'>Solutions</Link>
                <Link>Benefits</Link>
                <Link>Portofolio</Link>
                <Link>Pricing</Link>
            </div>

            <div className="nav-right">
                <button>Order Now</button>
            </div>
        </div>
    </div>
  )
}

export default Navbar