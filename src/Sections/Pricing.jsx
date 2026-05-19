import React from 'react'
import '../Styles/Pricing.css'
import data from '../Data/DataPackage.json'
import { IoCheckmarkDone } from "react-icons/io5";


function Pricing() {
  return (
    <div className='pricing-container' id='pricing'>

        <div className="pricing-header">
            <h1>Simple Pricing and Package for Every Business</h1>
            <p>
                Choose the package that fits your business needs — from simple digital menus for small businesses to premium custom websites with a more interactive and modern digital experience
            </p>
        </div>

        <div className="pricing-content">
            {data.map((menu,index) =>(
                <div 
                    className={`pricing-card ${index === 1 ? "active-card" : ""} `}
                    key={index}
                >

                    <div className="pc-header">
                        <span 
                            className={`badge ${index === 1 ? "active-badge":""}`}
                        >
                            {menu.badge}
                        </span>
                        {/* <span className='badge'>{menu.badge}</span> */}
                        <h3>{menu.title}</h3>
                        <p className='p-price'>{menu.price}</p>
                        <p className='p-desc'>
                            {menu.desc}
                        </p>
                    </div>

                    <div className="pc-detail">
                        {menu.items.map((item) =>(
                            <ul key={item.id}>
                                <IoCheckmarkDone className={`pc-icon ${index === 1 ? "active-icon":""}`}/> 
                                <li> {item.subTitle}</li>
                            </ul>
                        ))}
                    </div>

                    <div className="pc-button">
                        <a
                            href={`https://wa.me/6285122969446?text=Hello%20Lumi,%20%0A%0AI%20want%20to%20order%20the%20${menu.title}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <button className={`button ${index === 1 ? "active-btn":""}`}>
                                Choose {menu.title}
                            </button>
                        </a>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Pricing