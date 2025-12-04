import React, { useState, useEffect } from 'react';
import { fetchDestinations } from '../services/api';
import DestinationCard from '../components/DestinationCard';
import SearchBar from '../components/SearchBar';
import DestinationModal from '../components/DestinationModal';

const HomePage = () => {
  const [allDestinations, setAllDestinations] = useState([]);
  const [filteredDestinations, setFilteredDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDestination, setSelectedDestination] = useState(null);

  useEffect(() => {
    loadDestinations();
  }, []);

  const loadDestinations = async () => {
    try {
      setLoading(true);
      const data = await fetchDestinations();
      setAllDestinations(data);
      setFilteredDestinations(data);
      setError(null);
    } catch (err) {
      setError('Failed to load destinations. Please try again later.');
      console.error('Error loading destinations:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = ({ searchTerm, minRating, sortBy }) => {
    let filtered = [...allDestinations];

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(dest =>
        dest.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by rating
    if (minRating > 0) {
      filtered = filtered.filter(dest => dest.rating >= minRating);
    }

    // Sort results
    filtered.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'location') return a.location.localeCompare(b.location);
      return 0;
    });

    setFilteredDestinations(filtered);
  };

  const handleCardClick = (destination) => {
    setSelectedDestination(destination);
  };

  const closeModal = () => {
    setSelectedDestination(null);
  };

  return (
    <div className="home-container">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <span className="logo-icon">✈</span>
          <span className="logo-text">Luxe Voyage</span>
        </div>
        <nav className="nav">
          <a href="/#destinations" className="nav-link">Destinations</a>
          <a href="/admin" className="nav-link">Admin</a>
          <a href="/contact" className="nav-link">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Discover Your Next
            <span className="hero-gradient"> Dream Destination</span>
          </h1>
          <p className="hero-subtitle">
            Curated luxury travel experiences to the world's most breathtaking locations
          </p>
          <button className="hero-cta">
            Explore Now
            <span className="cta-arrow">→</span>
          </button>
        </div>
        <div className="hero-glow"></div>
      </section>

      {/* Destinations Grid */}
      <section className="destinations-section" id="destinations">
        <div className="section-header">
          <h2 className="section-title">Featured Destinations</h2>
          <p className="section-subtitle">Handpicked locations for unforgettable journeys</p>
        </div>

        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} />

        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading destinations...</p>
          </div>
        )}

        {error && (
          <div className="error-container">
            <p className="error-text">{error}</p>
            <button className="retry-btn" onClick={loadDestinations}>Retry</button>
          </div>
        )}

        {!loading && !error && filteredDestinations.length === 0 && (
          <div className="no-results">
            <p className="no-results-text">No destinations found matching your criteria</p>
            <p className="no-results-hint">Try adjusting your search or filters</p>
          </div>
        )}

        {!loading && !error && filteredDestinations.length > 0 && (
          <div className="destinations-grid">
            {filteredDestinations.map((destination) => (
              <DestinationCard 
                key={destination.id} 
                destination={destination}
                onClick={() => handleCardClick(destination)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">Luxe Voyage</h3>
            <p className="footer-text">Your gateway to extraordinary travel experiences</p>
          </div>
          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <a href="#destinations" className="footer-link">Destinations</a>
            <a href="#about" className="footer-link">About Us</a>
            <a href="#contact" className="footer-link">Contact</a>
          </div>
          <div className="footer-section">
            <h4 className="footer-heading">Connect</h4>
            <a href="#" className="footer-link">Instagram</a>
            <a href="#" className="footer-link">Twitter</a>
            <a href="#" className="footer-link">Facebook</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 Luxe Voyage. All rights reserved.</p>
        </div>
      </footer>

      {/* Modal */}
      {selectedDestination && (
        <DestinationModal 
          destination={selectedDestination} 
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default HomePage;