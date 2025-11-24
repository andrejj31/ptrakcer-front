import React from 'react'

export default function Filter() {
    return (
        <div class="products__filter">
            <div className="products__filter-price">
                <h3>Цена</h3>

                <div className="products__filter-price-slider">
                    <input type="range" min="0" max="30000" value="500" id="minRange" />
                    <input type="range" min="0" max="30000" value="20000" id="maxRange" />
                </div>

                <div className="products__filter-price-inputs">
                    <input type="number" id="minInput" value="500" />
                    <span>до</span>
                    <input type="number" id="maxInput" value="20000" />
                    <button>→</button>
                </div>
            </div>

        </div>
    )

}