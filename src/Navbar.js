import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import "./index.css";

const Navbar = () => {
  return (
    <div id="navbar-container">
      <div id="navbar-sub1-container">
        <Link to="/" aria-label="Home">
          <Logo />
        </Link>

        <div id="navbar-second-div">
          <Link to="/" className="navbar-links">
            Home
          </Link>
          <Link to="/about" className="navbar-links">
            About
          </Link>
          <Link to="/listings" className="navbar-links">
            Listings
          </Link>
          <Link to="/services" className="navbar-links">
            Services
          </Link>
          <Link to="/blogs" className="navbar-links">
            Blogs
          </Link>
        </div>

        <button className="navbar-button">Login</button>
      </div>
    </div>
  );
};

export default Navbar;
