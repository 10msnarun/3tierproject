import React, { useEffect } from 'react';
import '../styles/DestinationModal.css';

const DestinationModal = ({ destination, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!destination) return null;

  const handleBackdropClick = (e) => {
    if (e.target.className === 'modal-backdrop') {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-container">
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="modal-content">
          <div className="modal-image-section">
            <img src={destination.imageURL} alt={destination.title} className="modal-image" />
            <div className="modal-image-overlay"></div>
            <div className="modal-rating-badge">
              <span className="modal-star">★</span>
              <span className="modal-rating-value">{destination.rating}</span>
            </div>
          </div>

          <div className="modal-details">
            <div className="modal-header">
              <h2 className="modal-title">{destination.title}</h2>
              <p className="modal-location">
                <span className="modal-location-icon">📍</span>
                {destination.location}
              </p>
            </div>

            <div className="modal-description-section">
              <h3 className="modal-section-title">About This Destination</h3>
              <p className="modal-description">{destination.description}</p>
            </div>

            <div className="modal-highlights">
              <h3 className="modal-section-title">Highlights</h3>
              <div className="highlights-grid">
                <div className="highlight-item">
                  <span className="highlight-icon">🏖️</span>
                  <p className="highlight-text">Pristine Beaches</p>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">🍽️</span>
                  <p className="highlight-text">Local Cuisine</p>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">🏛️</span>
                  <p className="highlight-text">Rich Culture</p>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">📸</span>
                  <p className="highlight-text">Photo Spots</p>
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="modal-book-button">
                Book Now
                <span className="button-arrow">→</span>
              </button>
              <button className="modal-wishlist-button">
                <span className="heart-icon">♡</span>
                Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationModal;