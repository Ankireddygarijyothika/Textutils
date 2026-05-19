import React, { useState } from 'react'
import { Link } from "react-router-dom"
export default function Navbar(props)
{
  return(
    <nav className={`navbar navbar-expand-lg navbar-${props.theme==="white"?"light":"light"} bg-${props.theme==="white"?"light":"light"}`} style={{border:`2px solid ${props.theme}`}}>
    <div className="container-fluid">
      <Link className={`navbar-brand text-${props.theme==="white"?"black":"black"}`} to="/">{props.name}</Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="/navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <Link
              className="nav-link active text-dark"
              aria-current="page" to="/" >Home</Link>
          </li>
          <li className="nav-item">
            <Link
              className= "nav-link text-dark " to="/about">About</Link>
          </li>

        </ul>
          
        <div className={`form-check form-switch text-${props.theme==="white"?"black":"black"} mx-2`}>
          <input className="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" onClick={props.enableBlue}/>
          <label className="form-check-label" htmlFor="switchCheckDefault">Enable Blue</label>
        </div>
        <div className={`form-check form-switch text-${props.theme==="white"?"black":"black"} mx-2`}>
          <input className="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" onClick={props.enableRed}/>
          <label className="form-check-label" htmlFor="switchCheckDefault">Enable Red</label>
        </div>
        <div className={`form-check form-switch text-${props.theme==="white"?"black":"black"} mx-2`}>
          <input className="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" onClick={props.enableGreen}/>
          <label className="form-check-label" htmlFor="switchCheckDefault">Enable Green</label>
        </div>
      </div>
    </div>
</nav>
)
}