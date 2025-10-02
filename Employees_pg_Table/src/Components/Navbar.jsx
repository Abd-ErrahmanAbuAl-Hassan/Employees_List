import React from 'react'
import uni_logo from "../assets/logor.png"
import logo from "../assets/imgl.png"

export function Navbar() {
  return (
    <nav className="container d-flex justify-content-between align-items-center">
      <div>
        <img src={logo} alt="Human Resources Logo" height="50"/>
      </div>
      <div>
        <img src={uni_logo} alt="University Logo" height="50"/>
      </div>
    </nav>
  )
}
