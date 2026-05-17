import React from 'react'
import '../Styles/Cta.css'
import { FaWhatsapp } from "react-icons/fa6";

function Cta() {
  return (
    <div className='cta-container'>
        <div className="cta-content">
            <h3>
                Ready to make your business menu look more modern?
            </h3>
            <p>
                Book a free consultation today . Let's discuss how LuminousId can transform your customer experience and streamline your operations.
            </p>

            <div className="cta-btn">
                <button>
                    <FaWhatsapp/>
                    Discuss Your Business Needs
                </button>
            </div>

        </div>
    </div>
  )
}

export default Cta