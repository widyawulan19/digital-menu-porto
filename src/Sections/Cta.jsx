import React from 'react'
import '../Styles/Cta.css'
import { FaWhatsapp } from "react-icons/fa6";

function Cta() {
  return (
    <div className='cta-container'>
        <div className="cta-content" data-aos="zoom-out-up">
            <h3>
                Ready to make your business menu look more modern?
            </h3>
            <p>
                Book a free consultation today . Let's discuss how LuminousId can transform your customer experience and streamline your operations.
            </p>

            <div className="cta-btn">
                <a
                    href={`https://wa.me/6285122969446?text=Halo%20Lumi,%20%0A%0ASaya%20ingin%20konsultasi%20terlebih%20dahulu%20terkait%20digital%20menu%20untuk%20bisnis%20saya%20`}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <button>
                        <FaWhatsapp/>
                        Discuss Your Business Needs
                    </button>
                </a>
            </div>

        </div>
    </div>
  )
}

export default Cta