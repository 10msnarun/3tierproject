import React from 'react';

const DestinationCard = ({ destination, onClick }) => {
  const { title, location, imageURL, description, rating } = destination;

  return (
    <div className="destination-card" onClick={onClick}>
      <div className="card-image-container">
        <img src={imageURL} alt={title} className="card-image" />
        <div className="card-overlay"></div>
        <div className="card-rating">
          <span className="rating-star">★</span>
          <span className="rating-value">{rating}</span>
        </div>
      </div>
      
      <div className="card-content">
        <div className="card-header">
          <h3 className="card-title">{title}</h3>
          <p className="card-location">
            <span className="location-icon">📍</span>
            {location}
          </p>
        </div>
        
        <p className="card-description">{description}</p>
        
        <button className="card-button" onClick={(e) => { e.stopPropagation(); onClick(); }}>
          Explore Destination
          <span className="button-arrow">→</span>
        </button>
      </div>
      
      <div className="card-glow"></div>
    </div>
  );
};

export default DestinationCard;