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
  return (
    <div className='how-container'>
            <div className="how-header">
                <h1>How It Works</h1>
                <p>
                    We've streamlined our workflow to get your digital menu live as quickly as possible without compromising of craftsmanship. 
                </p>
            </div>

            <div className="how-content">
                {dataFlow.map((data, index) =>(
                    <div className="how-card" key={index}>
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

            <div className="how-banner">
                <div className="users-icon">
                    <FaUsers/>
                </div>
                <div className="banner-text">
                    <span>Join the community</span>
                    <p>Average project completion : <span className='span-banner'> 3 - 7 Business Days </span></p>
                </div>
                <div className="banner-btn">
                    <button>
                        Consult Now
                    </button>
                </div>
            </div>

    </div>
  )
}

export default How