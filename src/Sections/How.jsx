import React from 'react'
import '../Styles/How.css'
import { FaUsers } from 'react-icons/fa6'

// data 
const dataFlow = [
    {
        "id":1,
        "title":"Choose Package",
        "desc":"Select the pricing tier that fits your business current scale and goals."
    },
    {
        "id":2,
        "title":"Send Assets",
        "desc":"Provide your logo, current menu list, and any specific brand colors or photos."
    },
    {
        "id":3,
        "title":"Development",
        "desc":"Our experts design and build your custom digital menu and website."
    },
    {
        "id":4,
        "title":"Live & Ready",
        "desc":"Your digital menu is live and your QR codes are ready to be printed and used."
    }
]


function How() {
    const textConsult = () =>{
        " href={`https://wa.me/6285122969446?text=Hello%20Lumi,%20%0A%0AI%20want%20to%20order%20the%20`}"
    }

  return (
    <div className='how-container'>
            <div className="how-header" data-aos='fade-down'>
                <h1>How It Works</h1>
                <p>
                    We've streamlined our workflow to get your digital menu live as quickly as possible without compromising of craftsmanship. 
                </p>
            </div>

            <div className="how-content">
                {dataFlow.map((data, index) =>(
                    <div className="how-card" key={index} data-aos='fade-right' data-aos-delay={index * 300}>
                        <div className="flow-content">
                            <div className="flow-number">
                                {String(index + 1).padStart(2, "0")}
                            </div>
                            {index !== dataFlow.length - 1 && (
                                <div className="flow-line"></div>
                            )}
                        </div>

                        <div className="how-detail">
                            <span>{data.title}</span>
                            <p>{data.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="how-banner" data-aos='zoom-out'>
                <div className="users-icon">
                    <FaUsers/>
                </div>
                <div className="banner-text">
                    <span>Join the community</span>
                    <p>Average project completion : <span className='span-banner'> 3 - 7 Business Days </span></p>
                </div>
                <div className="banner-btn">
                    <a
                        href={`https://wa.me/6285122969446?text=Halo%20Lumi,%20%0A%0ASaya%20ingin%20konsultasi%20terlebih%20dahulu%20terkait%20digital%20menu%20untuk%20bisnis%20saya%20`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <button>
                            Consult Now
                        </button>
                    </a>
                </div>
            </div>

    </div>
  )
}

export default How