import Category from '@/app/components/Products/Category'
import Main from '@/app/components/Products/Main'
import React from 'react'

export default function page() {
    return (
        <section className="products">
            <Category />
            <Main />
        </section>
    )
}
