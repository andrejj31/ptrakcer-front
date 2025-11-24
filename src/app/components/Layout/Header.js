import React from 'react'
import { FaSearch } from 'react-icons/fa';
import { MdAccountCircle } from "react-icons/md";



export default function Header() {
    return (
        <section className="header">
            <div className="container">
                <ul className="header__nav">
                    <li className='header__nav-logo'>
                        <a href="">pricer.mk</a>
                    </li>
                    <li className='header__nav-search'>
                        <input type="text" placeholder="Пронајди ја најдобрата понуда" />
                        <FaSearch className="header__nav-search-icon" />                </li>
                    <ul className='header__nav-right'>
                        <li>
                            <a href="">Регистација на продавница</a>
                        </li>
                        <li className='header__nav-right-profile rounded '>
                            <span>Мој профил</span>
                            <MdAccountCircle />
                        </li>
                    </ul>
                </ul>
            </div>
        </section>
    )
}
