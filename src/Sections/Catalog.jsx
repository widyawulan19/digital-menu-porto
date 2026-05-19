import React from 'react'
import '../Styles/Catalog.css'
// image 
import img1 from '../Assets/catalog-1.png'
import img2 from '../Assets/catalog-3.png'
import img3 from '../Assets/catalog-4.png'
import img4 from '../Assets/catalog-5.png'
import { FaArrowRight } from "react-icons/fa6";


const dataCatalog = [
    {
        id:1,
        img:img1,
        title:"Rene Cafe - Coffee and Eatery",
        desc:"Modern digital menu designed for cozy cafes with a clean mobile-first experience and easy menu navigation.",
        link:"https://cafe-menu-digital-peach.vercel.app",
        category:[
            {
                id:1,
                title:"Light Theme Menu"
            },
            {
                id:2,
                title:"Cafe Menu"
            }
        ]
    },

    {
        id:2,
        img:img2,
        title:"Borcelle - Coffee Shop",
        desc:"Minimalist coffee shop digital menu with organized categories, responsive layout, and a modern customer experience.",
        link:"https://premium-package-six.vercel.app",
        category:[
            {
                id:1,
                title:"Premium Package"
            },
            {
                id:2,
                title:"Light Theme Menu"
            }
        ]
    },

    {
        id:3,
        img:img3,
        title:"Safora Kitchen",
        desc:"Dark themed restaurant digital menu crafted to create a premium and elegant dining experience on mobile devices.",
        link:"https://bold-menu-digital-xuih.vercel.app",
        category:[
            {
                id:1,
                title:"Dark Theme Menu"
            },
            {
                id:2,
                title:"Restaurant Menu"
            }
        ]
    },

    {
        id:4,
        img:img4,
        title:"Borcelle Cafe - Coffee Shop",
        desc:"Interactive cafe digital menu with a modern dark aesthetic, designed to make menu browsing more engaging and professional.",
        link:"https://bold-coffee-shop-menu-digital.vercel.app",
        category:[
            {
                id:1,
                title:"Dark Theme Menu"
            },
            {
                id:2,
                title:"Cafe Menu"
            }
        ]
    },
]

function Catalog() {
  return (
    <div className='catalog-container' id='catalog'>
        <div className="catalog-header">
            <div className="catalog-text" data-aos='zoom-out'>
                <h1>Digital Menu Catalog</h1>
                <p> 
                   Explore our digital menu collection to discover various cafe website styles and get inspiration for your own brand experience ☕✨ <br />  <span>Each preview showcases how a modern digital menu can look, feel, and interact across different culinary business concepts — from minimalist coffee shops to premium modern cafe experiences.</span>
                </p>
            </div>
            <div className="catalog-btn" data-aos='zoom-out'>
                <button>
                    View All Projects
                </button>
            </div>
        </div>

        <div className="catalog-main">
            {dataCatalog.map((menu, index) =>(
                <div className="catalog-card" key={index} data-aos='fade-up' data-aos-delay={index * 300}>
                    <div className="cc-img">
                        <img src={menu.img} alt={menu.title} />
                    </div>

                    <div className="cc-text">
                        <div className="cc-category">
                            {menu.category.map((item, idx) =>(
                                <div className="cc-badge" key={idx}>
                                    <span>{item.title}</span>
                                </div>
                            ))}
                        </div>

                        <h3>{menu.title}</h3>
                        <p>{menu.desc}</p>
                        <div className="cc-btn">
                            <a href={menu.link} target='_blank' rel='noopener noreferrer'>
                                <button>
                                    Preview Menu Digital <FaArrowRight/>
                                </button>
                            </a>
                        </div>
                    </div>

                </div>
            ))}
        </div>

    </div>
  )
}

export default Catalog