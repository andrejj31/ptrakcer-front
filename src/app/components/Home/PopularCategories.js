import React from 'react'
import { FaArrowAltCircleRight } from "react-icons/fa";

export default function PopularCategories() {

    const popularCategories = [
        {
            name: "Машини за перење алишта",
            info: "500 производи / 15 продавници",
            img: "http://purepng.com/public/uploads/large/purepng.com-front-loading-washing-machineelectronicswashing-machine-941524677853qd3um.png"
        }
        , {
            name: "Машини за перење алишта",
            info: "500 производи / 15 продавници",
            img: "http://purepng.com/public/uploads/large/purepng.com-front-loading-washing-machineelectronicswashing-machine-941524677853qd3um.png"
        }, {
            name: "Машини за перење алишта",
            info: "500 производи / 15 продавници",
            img: "http://purepng.com/public/uploads/large/purepng.com-front-loading-washing-machineelectronicswashing-machine-941524677853qd3um.png"
        }
    ]
    return (
        <div className="hero__popular">
            <div className="hero__popular-head">
                <p>Најмногу пребарувани категории</p>
                <h5>Популарни категории</h5>
            </div>
            <div className="hero__popular-main">
                {
                    popularCategories.map((category, index) => {
                        return (
                            <div className="hero__popular-main-item" key={index}>
                                <div className="hero__popular-main-item-imgwrapper">
                                    <img src={category.img} alt="" />

                                </div>                                <div className='hero__popular-main-item-info'>
                                    <p>{category.name}</p>
                                    <p>{category.info}</p>
                                </div>
                                <FaArrowAltCircleRight />
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}
