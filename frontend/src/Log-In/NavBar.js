
import React from 'react'
import "./Style.css"
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <div className='NavBar'>

     <div className='Nav-links'>
        <Link  className='links'>
        <p>Home</p>
        </Link>
        <Link className='links'>
        <p>Contact Us</p>
        </Link>
        <Link className='links'>
        <p>About Us</p>
        </Link>
     </div>

     <div className='Nav-user'>
        <div className='User-outer'>
            <div className='User-Inner'>
                  <div className='User-Inner-red1'></div>
                  <div className='User-Inner-red2'></div>
            </div>
        </div>
     <div className='Triangle-overlay'></div>
     </div>
    </div>
  )
}
