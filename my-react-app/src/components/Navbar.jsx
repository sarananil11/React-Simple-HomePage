import React, { useState } from 'react'
import './Navbar.css';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
        <h2 className='logo'>Royal Enfield Page React</h2>
    <div className={`hamburger ${menuOpen ? "active" : "" }`} 
    onClick={()=>setMenuOpen(!menuOpen)}
    >
        <span></span><span></span><span></span>
      
    </div>
    <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><a href="#">Home</a> </li>
        <li><a href="https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/continental-gt/colours/studio-shots/british-racing-green/new/british_racing_green_0000.png">GT 650</a> </li>
        <li><a href="https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/new-classic-350/studio-shots/360/gun-grey/01.png">Classic 350</a> </li>
        <li><a href="https://imgd.aeplcdn.com/1056x594/n/79qv9hb_1869291.jpg?q=80">Bullet 350</a> </li>
        <li><a href="https://imgd.aeplcdn.com/664x374/n/alh9hhb_1871289.jpg?q=80">Meteor 350</a> </li>
        
    </ul>
    </nav>
  )
}

export default Navbar
