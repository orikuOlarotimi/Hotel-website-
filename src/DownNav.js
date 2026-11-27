import React from "react";
import { MdOutlineEmail } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa6";
import { FaLinkedinIn, FaFacebookF, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";
import Logo, { PhoneGraphic } from "./Logo";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Listings", to: "/listings" },
  { label: "Services", to: "/services" },
  { label: "Blogs", to: "/blogs" },
];
const regions = [
  "Asia",
  "Africa",
  "North America",
  "South America",
  "Europe",
  "Australia",
];

// One responsive footer. Layout changes are handled entirely in CSS.
const DownNav = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col footer-brand">
          <Logo />
          <p className="footer-text">
            Sungold Estate, Galadimawa Abuja, Nigeria.
          </p>
          <p className="footer-text">Alim Adi District, Dubai, UAE.</p>
          <div className="footer-phone">
            <PhoneGraphic />
          </div>
          <div className="footer-email">
            <MdOutlineEmail size={25} color="#2B2B2B" />
            <span className="footer-text">rotimipraise07@gmail.com</span>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <div className="footer-links">
            {quickLinks.map((l) => (
              <Link key={l.label} to={l.to}>
                {l.label}
              </Link>
            ))}
            <a href="#">Become an agent</a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Discovery</h4>
          <div className="footer-links">
            {regions.map((r) => (
              <a key={r} href="#">
                {r}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col footer-newsletter">
          <h4 className="footer-heading">Subscribe to our Newsletter!</h4>
          <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              aria-label="Email address"
              className="downnav-input"
            />
            <button
              type="submit"
              className="downnav-btn"
              aria-label="Subscribe"
            >
              <FaArrowRight style={{ fontSize: "22px", color: "#fff" }} />
            </button>
          </form>

          <h4 className="footer-heading footer-follow">Follow Us On</h4>
          <div className="footer-social">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">© trimaa – All rights reserved</div>
    </footer>
  );
};

export default DownNav;
