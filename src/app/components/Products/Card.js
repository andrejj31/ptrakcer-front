import React from 'react'

export default function Card() {
    return (
        <div className="products__card">
            <div className="products__card-media">
                <img src="http://purepng.com/public/uploads/large/purepng.com-front-loading-washing-machineelectronicswashing-machine-941524677853qd3um.png" alt="" />

            </div>
            <div className="products__card-info">
                <h5><span>INDESIT</span> MTWSE-61252 WK EE МАШИНА ЗА ПЕРЕЊЕ</h5>
                <div className="products__card-info-price">
                    <p>од <span>17,999 денари</span></p>
                    <span>Достапно во 15 продавници</span>
                </div>
                <a href="" className="products__card-info-cta rounded cta-color-t1">Спореди цени</a>
            </div>
        </div>
    )
}
