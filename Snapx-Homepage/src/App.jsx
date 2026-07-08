import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import HeroSection from './Components/Hero/HeroSection'
import Carousel from './Components/Carousel/Carousel'
import Categories from './Components/Categories/Categories'
import Contest from './Components/Contest/Contest'
import Pricing from './Components/Pricing/Pricing'
import Footer from './Components/Footer/Footer'

const App = () => {
  return (
    <>
    {/* <Navbar></Navbar> */}
    {/* <SnapBody></SnapBody> */}
    <Navbar></Navbar>
    <HeroSection></HeroSection>
    <Carousel></Carousel>
    <Categories></Categories>
    <Contest></Contest>
    <Pricing></Pricing>
    <Footer></Footer>
    </>
  )
}

export default App