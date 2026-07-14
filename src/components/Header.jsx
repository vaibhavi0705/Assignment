import React from 'react';
import logo2 from '../assets/Home/logo.png';

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light figma-navbar py-0">
      <div className="container-fluid figma-container h-100 d-flex align-items-center justify-content-between">
        <a className="navbar-brand d-flex align-items-center p-0" href="#home">
          <img src={logo2} alt="Logo" height="34" className="img-fluid" />
        </a>
        
        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse h-100" id="mainNavbar">
          <ul className="navbar-nav ms-auto align-items-center gap-2">
            <li className="nav-item">
              <a className="nav-link active  px-3 py-2" href="#home">HOME</a>
            </li>
            <li className="nav-item">
              <a className="nav-link  px-3 py-2" href="#about">ABOUT</a>
            </li>
            <li className="nav-item">
              <a className="nav-link  px-3 py-2" href="#services">SERVICES</a>
            </li>
            <li className="nav-item">
              <a className="nav-link  px-3 py-2" href="#bookings">BOOKINGS</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}