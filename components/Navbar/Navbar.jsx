import React, { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top ${
        scrolled ? "py-2 navbar-scrolled shadow-sm" : "py-4"
      }`}
    >
      <div className="container">
        <Link className="navbar-brand fs-2 links fw-bolder" to="/">
          START FRAMEWORK
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink
                to="/about"
                end
                className={({ isActive }) =>
                  `nav-link links fw-bolder ${isActive ? "active" : ""}`
                }
              >
                ABOUT
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/portfolio"
                end
                className={({ isActive }) =>
                  `nav-link links fw-bolder ${isActive ? "active" : ""}`
                }
              >
                PORTFOLIO
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/contact"
                end
                className={({ isActive }) =>
                  `nav-link links fw-bolder ${isActive ? "active" : ""}`
                }
              >
                CONTACT
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
