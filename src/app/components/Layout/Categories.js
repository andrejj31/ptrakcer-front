import React from 'react'
import { PiWashingMachineDuotone } from "react-icons/pi";

export default function Categories() {
    const categories = [
        {
            name: 'Категорија',
            icon: <PiWashingMachineDuotone />
        },
        {
            name: 'Категорија',
            icon: <PiWashingMachineDuotone />
        },
        {
            name: 'Категорија',
            icon: <PiWashingMachineDuotone />
        },
        {
            name: 'Категорија',
            icon: <PiWashingMachineDuotone />
        },
        {
            name: 'Категорија',
            icon: <PiWashingMachineDuotone />
        },
        {
            name: 'Категорија',
            icon: <PiWashingMachineDuotone />
        },
        {
            name: 'Категорија',
            icon: <PiWashingMachineDuotone />
        },
        {
            name: 'Категорија',
            icon: <PiWashingMachineDuotone />
        },
        {
            name: 'Категорија',
            icon: <PiWashingMachineDuotone />
        },
        {
            name: 'Категорија',
            icon: <PiWashingMachineDuotone />
        },
        {
            name: 'Категорија',
            icon: <PiWashingMachineDuotone />
        },

    ]
    return (
        <section className="categories">
            <div className="container">
                <ul className="categories__list">
                    {categories.map((category, index) => (
                        <li key={index} className="categories__list-item">
                            {category.icon}
                            <span>{category.name}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
