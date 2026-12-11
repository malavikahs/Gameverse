
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  Gamepad2,
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  LogIn
} from "lucide-react";

import "./Navbar.css";

const Navbar = () => {

  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchTerm.trim()) {
      navigate(`/games?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm("");
      setMenuOpen(false);
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="game-navbar">

      {/* Logo */}
      <div className="navbar-container">

        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <Gamepad2 size={32} />
          <span>
            GAME<span className="logo-highlight">VERSE</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>

          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/games" onClick={closeMenu}>
            Games
          </NavLink>

          <NavLink to="/categories" onClick={closeMenu}>
            Categories
          </NavLink>

          <NavLink to="/leaderboard" onClick={closeMenu}>
            Leaderboard
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

        </nav>

        {/* Search */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search games..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button type="submit" aria-label="Search games">
            <Search size={19} />
          </button>
        </form>

        {/* Navbar Actions */}
        <div className="navbar-actions">

          <Link to="/wishlist" className="navbar-icon" title="Wishlist">
            <Heart size={21} />
          </Link>

          <Link to="/cart" className="navbar-icon" title="Shopping Cart">
            <ShoppingCart size={21} />
          </Link>

          <Link to="/login" className="navbar-login">
            <LogIn size={18} />
            <span>Login</span>
          </Link>

          <Link to="/register" className="navbar-register">
            Sign Up
          </Link>

        </div>

        {/* Mobile Menu */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

    </header>
  );
};

export default Navbar;
