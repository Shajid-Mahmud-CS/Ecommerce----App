import React from 'react'
import logo from "../Assets/logo.png"
import facebook from '../Assets/facebook.png'
import pinterest from '../Assets/pinterest.png'
import instagram from '../Assets/instagram.png'
import whatsapp from '../Assets/whatsapp.png'
import './Footer.css'
export const Footer = () => {
  return (
    <div className='footter-file'>
        <div className='in'>
            <img src={logo} alt="" />
            <p>SHOPPER</p>
        </div>
        <div className="list-name">
        <ul>
            <li>Ccompany</li>
            <li>Product</li>
            <li>Contact</li>
            <li>About</li>
        </ul>
        </div>
        <div className="social-icon">
            <div className="icon-list">
                <img src={instagram} alt="" />
            </div>
            <div className="icon-list">
                <img src={facebook} alt="" />
            </div>
            <div className="icon-list">
                <img src={whatsapp} alt="" />
            </div>
            <div className="icon-list">
                <img src={pinterest} alt="" />
            </div>
        </div>
        <div className='foot'>
        <hr/>
        <p>
            @ Copyight 2025 - All Right Reserved.
        </p>
        </div>

    </div>
  )
}
