import React, { useState, useEffect } from "react";
import "./index.css";
import { CiLocationOn, CiMail } from "react-icons/ci";
import { RxHamburgerMenu } from "react-icons/rx";
import { Route, Routes, Link, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import DownNav from "./DownNav";
import { LogoWide } from "./Logo";
import Listings from "./pages/Listings";
import Services from "./pages/Services";
import Blogs from "./pages/Blogs";
import About from "./pages/About";
import Home from "./pages/Home";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // close the mobile menu and scroll to top whenever the page changes
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {/* mobile header (shown <= 900px via CSS) */}
      <div className="hamburger-menu">
        <div className="hamburger-heading">
          <Link to="/" aria-label="Home">
            <LogoWide />
          </Link>
          <button
            className="hamburger-button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <RxHamburgerMenu className="hamburger" />
          </button>
        </div>

        <div className={`menu-items ${menuOpen ? "active" : ""}`}>
          <div id="navbar-hidden-content">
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
          <div className="signup-container-btn">
            <button className="navbar-button">Login</button>
            <button className="navbar-button">SignUp</button>
          </div>
        </div>
      </div>

      {/* desktop header + navbar (hidden <= 900px via CSS) */}
      <div className="main-navbar">
        <header id="header-container">
          <div id="header-sub-container">
            <div id="header-div-one">
              <CiLocationOn size={20} color="#fff" />
              <p>Old Ogorode Road, Sapele, Delta state.</p>
            </div>
            <div id="header-div-two">
              <CiMail size={22} color="#fff" />
              <p>orikuolarotimi12345@gmail.com</p>
            </div>
          </div>
        </header>
        <Navbar />
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blogs" element={<Blogs />} />
      </Routes>

      <DownNav />
    </>
  );
};

export default App;
