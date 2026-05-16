import React, { useState } from "react";
import { Link } from "react-router-dom";
import { planetsData } from "../data";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">

        <Link to="/planet/Mercury/overview" className="logo">
          THE PLANETS
        </Link>

        {/* DESKTOP */}
        <nav className="nav">
          <ul>
            {planetsData.map((planet, i) => (
              <li key={i}>
                <Link to={`/planet/${planet.name}/overview`}>
                  {planet.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* BURGER */}
        <div
          className={`burger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="mobile-menu">
          {planetsData.map((planet, i) => (
            <Link
              key={i}
              to={`/planet/${planet.name}/overview`}
              className="mobile-item"
              onClick={() => setOpen(false)}
            >
              <div className="left">
                <span
                  className="dot"
                  style={{ background: planet.color }}
                ></span>
                {planet.name}
              </div>
              <span className="arrow">›</span>
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export default Header;