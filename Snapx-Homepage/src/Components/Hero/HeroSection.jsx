import React from 'react'
import banner from "../../assets/images/banner-bg.jpg"
import "./Herosec.css"

function HeroSection() {
  return (
    <>
    <div id='banner'>
        <img src={banner} alt="banner" />
        
    </div>
    <div className='heading'>
            <h1>Enter a World of <span>Photos</span> & Amazing <br /> <span>Awards</span></h1>
            <hr />
            <p>Snapx Photography is a professional website template with 5 different HTML pages for maximum customizations. it is free for <br /> commercial usage.This Bootstrap v5.1.3 CSS layout is provided by TemplateMo free CSS Templates.</p>

            <div id='button_div'>
                <button className='btn-normal'>Explore SnapX Contest</button>
                <button className='btn-solid'><i className="fa-solid fa-play"></i> Watch Our Video Now</button>
            </div>
        </div>

    </>
  )
}

export default HeroSection