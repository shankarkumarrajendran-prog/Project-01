import React from 'react'
import'./Navbar.css'
import icon from '../../assets/atom.png'
import image from '../../assets/white.jpeg'
import video from '../../assets/video.mp4'

const Navbar = () => {
  return (
  <div>
    <div className='navbar'>
        <img src={icon} alt="" />
        <input type="text"  placeholder=' search'/>
              
   
    <ul>
        <li> <a href="">Home</a></li>
        <li><a href="">Contacts</a></li>
        <li><a href="">About Us</a></li>
    </ul>
    </div> 

     <div className='video'>
     <video src={video} autoPlay loop muted/>

     </div>
     <div className='absolute'>
      <h1> WELCOME TO MY FIRST PROJECT
      </h1>
      
    
     </div>
    </div>
    
  )
}

export default Navbar
