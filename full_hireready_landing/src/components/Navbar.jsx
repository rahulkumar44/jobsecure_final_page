import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { dark, setDark } = useTheme();
  const menuRef = useRef(null);

  /* ✅ CLOSE MENU ON OUTSIDE CLICK */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <header style={styles.header}>
      <nav style={styles.nav}>
        {/* Logo */}
        <Link to="/" style={styles.logo} onClick={() => setOpen(false)}>
          YourLogo
        </Link>

        {/* Desktop Links */}
        <div style={styles.desktopLinks}>
          <NavLink to="/" style={navStyle}>Home</NavLink>
          <NavLink to="/our-story" style={navStyle}>Our Story</NavLink>
          <NavLink to="/careers" style={navStyle}>Careers</NavLink>
          <NavLink to="/blogs" style={navStyle}>Blogs</NavLink>
          <NavLink to="/reviews" style={navStyle}>Reviews</NavLink>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDark(!dark)}
          style={styles.themeBtn}
        >
          {dark ? "🌞" : "🌙"}
        </button>

        {/* Hamburger */}
        <button
          style={styles.hamburger}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span style={styles.bar}></span>
          <span style={styles.bar}></span>
          <span style={styles.bar}></span>
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div ref={menuRef} style={styles.mobileMenu}>
          <NavLink to="/" style={mobileNavStyle} onClick={() => setOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/our-story" style={mobileNavStyle} onClick={() => setOpen(false)}>
            Our Story
          </NavLink>
          <NavLink to="/careers" style={mobileNavStyle} onClick={() => setOpen(false)}>
            Careers
          </NavLink>
          <NavLink to="/blogs" style={mobileNavStyle} onClick={() => setOpen(false)}>
            Blogs
          </NavLink>
          <NavLink to="/reviews" style={mobileNavStyle} onClick={() => setOpen(false)}>
            Reviews
          </NavLink>
        </div>
      )}
    </header>
  );
};

/* Styles */
const styles = {
  header: {
    width: "100%",
    backgroundColor: "#fff",
    borderBottom: "1px solid #eee",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  nav: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "16px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    fontSize: "20px",
    fontWeight: 700,
    textDecoration: "none",
    color: "#1a1a1a",
  },
  desktopLinks: {
    display: "flex",
    gap: "20px",
  },
  hamburger: {
    display: "none",
    flexDirection: "column",
    gap: "4px",
    background: "none",
    border: "none",
    cursor: "pointer",
  },
  bar: {
    width: "24px",
    height: "2px",
    backgroundColor: "#333",
  },
  mobileMenu: {
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#fff",
    borderTop: "1px solid #eee",
  },
  themeBtn: {
    marginLeft: "16px",
    fontSize: "18px",
    background: "none",
    border: "none",
    cursor: "pointer",
  },
};

/* Responsive (simple & safe) */
const isMobile = window.innerWidth <= 768;
if (isMobile) {
  styles.desktopLinks.display = "none";
  styles.hamburger.display = "flex";
}

const navStyle = ({ isActive }) => ({
  textDecoration: "none",
  color: isActive ? "#5b2bcf" : "#333",
  fontWeight: 500,
});

const mobileNavStyle = ({ isActive }) => ({
  textDecoration: "none",
  color: isActive ? "#5b2bcf" : "#333",
  padding: "14px 20px",
  borderBottom: "1px solid #eee",
  fontWeight: 500,
});

export default Navbar;
