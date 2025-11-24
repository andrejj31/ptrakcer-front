import React from 'react'

export default function Category() {
    return (
        <div className="products__category-wrapper">
            <div className="container">
                <div className="products__category-history">
                    Бела техника • <span>Машини за перење алишта</span>
                </div>
                <div className="products__category">
                    <div className="products__category-about">
                        <h5>Машини за перење алишта</h5>
                        <p>500 производи / 15 продавници</p>
                    </div>
                    <div className="products__category-media">
                        <img src="http://purepng.com/public/uploads/large/purepng.com-front-loading-washing-machineelectronicswashing-machine-941524677853qd3um.png" alt="" />
                    </div>
                </div>
            </div>
        </div>

    )
}
