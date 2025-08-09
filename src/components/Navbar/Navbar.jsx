import React, { useState } from "react";
import "./Navbar.css";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-header">
        <div className="navbar-logo">Tass Locums</div>
        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
      
      <ul className={`navbar-links ${isOpen ? "open" : ""}`}>
        <li><a href="#">Home</a></li>
        <li><a href="#">Healthcare Facilities</a></li>
        <li className="dropdown-link">
          <a href="#">Placement Types <MdKeyboardArrowDown /></a>
        </li>
        <li><a href="#">Jobs</a></li>
      </ul>
      
      <div className={`navbar-buttons ${isOpen ? "open" : ""}`}>
        <button className="btn-outline">Hire Providers</button>
        <button className="btn-filled">Join Provider Network</button>
      </div>
    </nav>
  );
};

export default Navbar;
