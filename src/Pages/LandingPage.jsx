import React from 'react'
import '../Styles/LandingPage.css'
import Navbar from '../Sections/Navbar'
import Hero from '../Sections/Hero'
import About from '../Sections/About'
import Why from '../Sections/Why'
import Catalog from '../Sections/Catalog'
import Pricing from '../Sections/Pricing'
import How from '../Sections/How'
import Cta from '../Sections/Cta'
import Footer from '../Sections/Footer'

function LandingPage() {
  return (
    <div className='landing-container'>
        <Navbar/>
        <Hero/>
        <About/>
        <Why/>
        <Catalog/>
        <Pricing/>
        <How/>
        <Cta/>
        <Footer/>
    </div>
  )
}

export default LandingPage