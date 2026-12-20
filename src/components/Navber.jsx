import React, { useState } from "react";
import "../style.css";

const Navber = ({ onSearch, cartCount, onOpenCart }) => {
  const [searchText, setSearchText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(searchText.trim());
  };

  return (
    <nav className="navbar">
      <h1 className="navbar-title">My Store</h1>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          aria-label="Search products"
          type="search"
          placeholder="Search products..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      <button
        className="cart-button"
        type="button"
        onClick={onOpenCart}
        aria-label={`Open cart, ${cartCount} items`}
      >
        Cart <span className="cart-count">{cartCount}</span>
      </button>
    </nav>
  );
};

export default Navber;