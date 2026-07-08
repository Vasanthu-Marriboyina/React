import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
   <>
   <div id='nav'>
   <h2 id='logo'>Snap<span>X</span></h2>
   <div className='navbar'>
    <a href="">Home</a>
    <a href="">Photos & Videos</a>
    <a href="">Categories</a>
    <a href="">Users</a>
   </div>
   <button id='login'><i className="fa-solid fa-user"></i>Login/sign up</button>
   </div>
   </>
  )
}

export default Navbar