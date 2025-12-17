import React, { useState } from 'react';
import './navbar.css';
import logo from '../assets/images.jpeg'; 
import contactimg from '../assets/images.png';
import { Link } from 'react-scroll';
import Menu from '../assets/menu.png';

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div>
      <nav className="navbar">

        {/* Logo */}
        <img src={logo} alt="Logo" className="navbar-logo" />

        {/* Desktop Menu */}
        <div className="desktop-menu">
          <Link
            activeClass="active"
            to="intro"
            spy
            smooth
            offset={-100}
            duration={500}
            className="desktop-menu-list-item"
          >
            Menu
          </Link>

          <Link
            activeClass="active"
            to="skills"
            spy
            smooth
            offset={-100}
            duration={500}
            className="desktop-menu-list-item"
          >
            Client
          </Link>

          <Link
            activeClass="active"
            to="services"
            spy
            smooth
            offset={-100}
            duration={500}
            className="desktop-menu-list-item"
          >
            Services
          </Link>
        </div>

        {/* Contact Button */}
        <button
          className="desktop-btn"
          onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
        >
          <img src={contactimg} alt="contact" className="desktopmenuimg" />
          Contact Me
        </button>

        {/* Mobile Menu Icon */}
        <img 
          src={Menu} 
          alt="Menu" 
          className="mobMenu" 
          onClick={() => setShowMenu(!showMenu)} 
        />

        {/* Mobile Dropdown Menu */}
        <div className="navMenu" style={{ display: showMenu ? 'flex' : 'none' }}>
          <Link
            activeClass="active"
            to="intro"
            spy
            smooth
            offset={-100}
            duration={500}
            className="list-item"
            onClick={() => setShowMenu(false)}
          >
            Menu
          </Link>

          <Link
            activeClass="active"
            to="skills"
            spy
            smooth
            offset={-100}
            duration={500}
            className="list-item"
            onClick={() => setShowMenu(false)}
          >
            Client
          </Link>

          <Link
            activeClass="active"
            to="services"
            spy
            smooth
            offset={-100}
            duration={500}
            className="list-item"
            onClick={() => setShowMenu(false)}
          >
            Services
          </Link>

          <Link
            activeClass="active"
            to="contact"
            spy
            smooth
            offset={-100}
            duration={500}
            className="list-item"
            onClick={() => setShowMenu(false)}
          >
            Contact
          </Link>
        </div>

      </nav>
    </div>
  );
};

export default Navbar;

