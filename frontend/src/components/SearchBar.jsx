import React, { useState } from 'react';
import '../styles/SearchBar.css';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    minRating: 0,
    sortBy: 'rating'
  });

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({ searchTerm, ...filters });
  };

  const handleReset = () => {
    setSearchTerm('');
    setFilters({ minRating: 0, sortBy: 'rating' });
    onSearch({ searchTerm: '', minRating: 0, sortBy: 'rating' });
  };

  return (
    <div className="search-bar-container">
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search destinations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters-row">
          <div className="filter-group">
            <label className="filter-label">Min Rating</label>
            <select
              value={filters.minRating}
              onChange={(e) => setFilters({ ...filters, minRating: parseFloat(e.target.value) })}
              className="filter-select"
            >
              <option value="0">All Ratings</option>
              <option value="4.0">4.0+</option>
              <option value="4.5">4.5+</option>
              <option value="4.8">4.8+</option>
              <option value="5.0">5.0 Only</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">Sort By</label>
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
              className="filter-select"
            >
              <option value="rating">Highest Rating</option>
              <option value="title">Alphabetical</option>
              <option value="location">Location</option>
            </select>
          </div>

          <button type="submit" className="search-button">
            Search
          </button>

          <button type="button" onClick={handleReset} className="reset-button">
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;