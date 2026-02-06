import React from 'react'
import '../App.css'

export default function Navbar() {
  return (
    <div>
        <nav className='navbar-container'>
            <div className="logo">
                <a href="/">
                <img src="../public/brand_logo.png" alt="" />
                </a>
            </div>
            <div className="nav-items">
                <ul>
                    <li><a href="#">Menu</a></li>
                    <li><a href="#">Location</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </div>
            <div className="nav-btn">
                <button>Login</button>
            </div>
        </nav>
    </div>
  )
}
