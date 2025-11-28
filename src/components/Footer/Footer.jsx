import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h3>Cancer Awareness & Support</h3>
          <p>Spreading knowledge, promoting early detection, and offering hope.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">About Cancer</a></li>
            <li><a href="#">Symptoms</a></li>
            <li><a href="#">Support Groups</a></li>
            <li><a href="#">Donate</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: support@cancerawareness.org</p>
          <p>Phone: +91 xxxxxxxxx</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Cancer Awareness Initiative. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
