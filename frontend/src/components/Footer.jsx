
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="game-footer">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-section footer-brand">
          <h2>
            GAME<span>VERSE</span>
          </h2>

          <p>
            Enter the ultimate gaming universe.
            Discover games, explore new worlds,
            compete with players and enjoy gaming.
          </p>

          <div className="footer-social">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YouTube</a>
            <a href="https://www.discord.com/" target="_blank" rel="noreferrer">Discord</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/games">All Games</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/leaderboard">Leaderboard</Link>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h3>Support</h3>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/help">Help Center</Link>
        </div>

        {/* Account */}
        <div className="footer-section">
          <h3>My Account</h3>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/profile">My Profile</Link>
          <Link to="/wishlist">Wishlist</Link>
        </div>

      </div>

      {/* Newsletter */}
      <div className="footer-newsletter">
        <h3>Join the Gaming Community!</h3>
        <p>Stay updated with new games and gaming events.</p>

        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Enter your email address"
            required
          />
          <button type="submit">Subscribe</button>
        </form>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} GameVerse.
          All Rights Reserved.
        </p>

        <div>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
