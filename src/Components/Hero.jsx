import React from 'react'
import '../App.css'

export default function Hero() {
  return (
    <div>
        <main className='hero-container'>
            <div className="left-content">
                <h1>Your Feet Deserve The Best</h1>
                <p>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.</p>
                <div className="left-btns">
                    <button>SHOW NOW</button>
                    <button id='category-btn'>Category</button>
                </div>
                <div className="brading">
                    <p>Also Available On</p>
                    <div className="brand-img">
                        <img src="../public/flipkart.png" alt="Flipkart-logo" />
                        <img src="../public/amazon.png" alt="Amazon-logo" />
                    </div>
                </div>
            </div>
            <div className="right-image">
                <img src="../public/shoe_image.png" alt="Shoe-image" />
            </div>
        </main>
    </div>
  )
}
