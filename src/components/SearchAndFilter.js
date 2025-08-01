import React from 'react';
import { Search, Filter } from 'lucide-react';

const SearchAndFilter = ({ searchTerm, onSearchChange, selectedCategory, onCategoryChange, categories }) => (
  <div className="search-filter-container">
    <div className="search-input-container">
      <Search className="search-icon" />
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
    </div>
    <div className="filter-container">
      <Filter className="filter-icon" />
      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="filter-select"
      >
        <option value="">All Categories</option>
        {categories.map(category => (
          <option key={category} value={category}>
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </option>
        ))}
      </select>
    </div>
  </div>
);

export default SearchAndFilter;