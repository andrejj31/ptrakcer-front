import React from 'react'
import { AiOutlineStock } from "react-icons/ai";
import { MdAccountBox } from "react-icons/md";


export default function Benefits() {
    return (
        <section className="benefits">
            <div className="container">
                <div className="benefits__content">

                    <div className="benefits__top">
                        <div className="benefits__top-text">
                            <h3>Голема база на производи</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.</p>
                            <a className="rounded cta-color-t2">Види ги сите категории</a>
                        </div>
                        <div className="benefits__top-media">

                        </div>
                    </div>
                    <div className="benefits__bottom">
                        <div className="benefits__bottom-widget">
                            <AiOutlineStock></AiOutlineStock>

                            <div className="benefits__bottom-widget-text">
                                <h5>Историја на цените на производи</h5>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et </p>
                            </div>                    </div>
                        <div className="benefits__bottom-widget">
                            <MdAccountBox></MdAccountBox>

                            <div className="benefits__bottom-widget-text">
                                <h5>Историја на цените на производи</h5>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et </p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
