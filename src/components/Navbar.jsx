import React, { useState } from "react";

const Navbar = ({ cartCount, toggleCart }) => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <h2 className="logo">🛒 MyStore</h2>

      <div className="menu-toggle" onClick={() => setOpen(!open)}>
        ☰
      </div>

      <div className={`nav-right ${open ? "show" : ""}`}>
        <span>Home</span>
        <span>Products</span>

        <button className="cart-btn" onClick={toggleCart}>
          🛒 Cart <span className="badge">{cartCount}</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;