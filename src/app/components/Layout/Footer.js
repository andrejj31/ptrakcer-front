import React from 'react'
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";



export default function Footer() {
  const categories = [
    {
      name: 'Мобилни телефони',
      link: ""
    },
    {
      name: 'Мобилни телефони',
      link: ""
    },
    {
      name: 'Мобилни телефони',
      link: ""
    }, {
      name: 'Мобилни телефони',
      link: ""
    }, {
      name: 'Мобилни телефони',
      link: ""
    }, {
      name: 'Мобилни телефони',
      link: ""
    },
  ]
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__split">
          <div className="footer__left">
            <h3>Популарни категории</h3>
            <ul>
              {categories.map((category, index) => (
                <li key={index}>
                  <a href={category.link}>{category.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__right">
            <p>© 2025 pricer.mk</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.</p>
            <div className="footer__right-socials">
              <FaInstagram />
              <FaFacebookSquare />
              <FaLinkedin />

            </div>
          </div>
        </div>
        <div className="footer__copy">
          <p>@ 2025 pricer.mk </p>
          <span>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididun</span>
        </div>
      </div>

    </footer>
  )
}
