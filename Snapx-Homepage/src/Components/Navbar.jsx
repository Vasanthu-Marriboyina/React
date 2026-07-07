import React from 'react'
import '../index.css'

const Navbar = () => {
  return (
   <>
   <h2 id='logo'>Snap<span>X</span></h2>
   <div className='navbar'>
    <a href="">Home</a>
    <a href="">Photography</a>
    <a href="">Categories</a>
    <a href="">Users</a>
   </div>
   <button id='login'>Login/sign up</button>
   <br />
   </>
  )
}

export default Navbar