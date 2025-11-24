import React from 'react'

export default function Newsletter() {
    return (
        <section className="newsletter">
            <div className="container">
                <div className="newsletter__left">
                    <h5>Добивај ги најдобрите понуди на неделно ниво</h5>
                    <p>Пријави се бесплатно и биде еден чекор понапред при секое купување</p>
                </div>
                <form className="newsletter__right">
                    <input type="text" placeholder='Внесете ја вашата е-пошта' />
                    <a className='cta-color-t1'>Пријави се</a>
                </form>
            </div>
        </section>

    )
}
