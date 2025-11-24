import React from 'react'
import Card from './Card'
import Filter from './Filter'


export default function Main() {
    const arr = new Array(10).fill(1)
    return (
        <section className="products__main container">
            <Filter />
            <div className="products__cards">
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />

            </div>
        </section>
    )
}
