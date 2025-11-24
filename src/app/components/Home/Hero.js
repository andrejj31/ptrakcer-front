import React from 'react'
import { FaSearch } from 'react-icons/fa';
import PopularCategories from './PopularCategories';
import Widgets from './Widgets';


export default function Hero() {
    return (
        <>
            <section className='hero'>
                <div className="container">
                    <div className="split hero__split">
                        <div className="hero__left">
                            <div className="hero__left-msg">
                                <p className='rounded'>🎉Спореди цени од преку 1000 продавници</p>
                                <h1>Најдете го саканиот производ по најниската цена на пазарот</h1>
                            </div>
                            <div className="hero__left-search">
                                <input type="text" placeholder='Име на продукт, бренд или категорија' />
                                <FaSearch />
                            </div>
                        </div>
                        <div className="hero__right">
                            <PopularCategories />
                        </div>
                    </div>
                </div>
            </section>
            <div className="container">
                <Widgets />
            </div>
        </>

    )
}
