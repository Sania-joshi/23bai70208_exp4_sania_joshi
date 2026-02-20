import { useState } from "react";
import "./FilterBar.css";

const FilterBar = ({ onFilter, placeholder = "Search..." }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onFilter?.({ searchTerm: value, filterType });
  };

  const handleFilterChange = (type) => {
    setFilterType(type);
    onFilter?.({ searchTerm, filterType: type });
  };

  return (
    <div className="filter-bar">
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder={placeholder}
          value={searchTerm}
          onChange={handleSearch}
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="filter-options">
        {["all", "active", "completed"].map((type) => (
          <button
            key={type}
            className={`filter-btn ${filterType === type ? "active" : ""}`}
            onClick={() => handleFilterChange(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
