import React from "react";

const SearchFilter = ({ search, setSearch, setCategory }) => {
  return (
    <div className="filters">

      
      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      
      <div className="select-box">
        <select onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="fashion">Fashion</option>
          <option value="electronics">Electronics</option>
        </select>
      </div>

    </div>
  );
};

export default SearchFilter;