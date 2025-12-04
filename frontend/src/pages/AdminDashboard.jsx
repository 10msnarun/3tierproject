import React, { useState, useEffect } from 'react';
import { fetchDestinations, createDestination, fetchContacts } from '../services/api';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [destinations, setDestinations] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [showDestinationForm, setShowDestinationForm] = useState(false);
  const [activeTab, setActiveTab] = useState('destinations');
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    imageURL: '',
    description: '',
    rating: 4.5
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    loadDestinations();
    loadContacts();
  }, []);

  const loadDestinations = async () => {
    try {
      const data = await fetchDestinations();
      setDestinations(data);
    } catch (error) {
      showMessage('Failed to load destinations', 'error');
    }
  };

  const loadContacts = async () => {
    try {
      const data = await fetchContacts();
      setContacts(data);
    } catch (error) {
      console.error('Failed to load contacts:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createDestination(formData);
      showMessage('Destination added successfully!', 'success');
      setFormData({
        title: '',
        location: '',
        imageURL: '',
        description: '',
        rating: 4.5
      });
      setShowDestinationForm(false);
      loadDestinations();
    } catch (error) {
      showMessage('Failed to add destination', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const markAsRead = (contactId) => {
    setContacts(contacts.map(c => 
      c.id === contactId ? { ...c, status: 'read' } : c
    ));
    showMessage('Marked as read', 'success');
  };

  return (
    <div className="admin-container">
      {/* Header */}
      <header className="admin-header">
        <div className="admin-header-left">
          <h1 className="admin-title">
            <span className="admin-icon">⚙️</span>
            Admin Dashboard
          </h1>
          <p className="admin-subtitle">Manage your travel website</p>
        </div>
        <a href="/" className="back-to-site-btn">
          ← Back to Site
        </a>
      </header>

      {/* Message Toast */}
      {message.text && (
        <div className={`message-toast ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon destinations-icon">🌍</div>
          <div className="stat-content">
            <p className="stat-label">Total Destinations</p>
            <h2 className="stat-value">{destinations.length}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon contacts-icon">📧</div>
          <div className="stat-content">
            <p className="stat-label">Contact Messages</p>
            <h2 className="stat-value">{contacts.length}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon new-icon">🔔</div>
          <div className="stat-content">
            <p className="stat-label">Unread Messages</p>
            <h2 className="stat-value">
              {contacts.filter(c => c.status === 'new').length}
            </h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon rating-icon">⭐</div>
          <div className="stat-content">
            <p className="stat-label">Average Rating</p>
            <h2 className="stat-value">
              {destinations.length > 0 
                ? (destinations.reduce((sum, d) => sum + d.rating, 0) / destinations.length).toFixed(1)
                : '0.0'
              }
            </h2>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="admin-tabs">
        <button 
          className={`tab-button ${activeTab === 'destinations' ? 'active' : ''}`}
          onClick={() => setActiveTab('destinations')}
        >
          <span className="tab-icon">🗺️</span>
          Destinations
        </button>
        <button 
          className={`tab-button ${activeTab === 'contacts' ? 'active' : ''}`}
          onClick={() => setActiveTab('contacts')}
        >
          <span className="tab-icon">💬</span>
          Messages
          {contacts.filter(c => c.status === 'new').length > 0 && (
            <span className="badge">{contacts.filter(c => c.status === 'new').length}</span>
          )}
        </button>
      </div>

      {/* Destinations Tab */}
      {activeTab === 'destinations' && (
        <div className="tab-content">
          <div className="section-header">
            <h2 className="section-title">Manage Destinations</h2>
            <button 
              className="add-btn"
              onClick={() => setShowDestinationForm(!showDestinationForm)}
            >
              {showDestinationForm ? '✕ Cancel' : '+ Add New Destination'}
            </button>
          </div>

          {/* Add Destination Form */}
          {showDestinationForm && (
            <div className="admin-form-container">
              <h3 className="form-title">Add New Destination</h3>
              <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="e.g., Paris"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Location *</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="e.g., France"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Image URL *</label>
                  <input
                    type="url"
                    name="imageURL"
                    value={formData.imageURL}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="https://images.unsplash.com/..."
                    required
                  />
                  <p className="form-hint">Use Unsplash for free high-quality images</p>
                </div>

                <div className="form-group">
                  <label className="form-label">Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    className="form-textarea"
                    placeholder="Describe the destination..."
                    rows="4"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Rating (0.0 - 5.0) *</label>
                  <input
                    type="number"
                    name="rating"
                    value={formData.rating}
                    onChange={handleInputChange}
                    className="form-input"
                    step="0.1"
                    min="0"
                    max="5"
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="form-submit-btn"
                  disabled={loading}
                >
                  {loading ? 'Adding...' : 'Add Destination'}
                </button>
              </form>
            </div>
          )}

          {/* Destinations List */}
          <div className="destinations-list">
            <div className="list-header">
              <h3 className="list-title">All Destinations ({destinations.length})</h3>
            </div>
            <div className="table-container">
              {destinations.map((dest) => (
                <div key={dest.id} className="table-row">
                  <img src={dest.imageURL} alt={dest.title} className="row-image" />
                  <div className="row-content">
                    <h3 className="row-title">{dest.title}</h3>
                    <p className="row-location">📍 {dest.location}</p>
                    <p className="row-description">{dest.description.substring(0, 100)}...</p>
                  </div>
                  <div className="row-meta">
                    <div className="row-rating">
                      <span className="rating-star">⭐</span>
                      <span className="rating-value">{dest.rating}</span>
                    </div>
                    <span className="row-id">ID: {dest.id}</span>
                  </div>
                  <div className="row-actions">
                    <button className="action-btn edit-btn">✏️ Edit</button>
                    <button className="action-btn delete-btn">🗑️ Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Contacts Tab */}
      {activeTab === 'contacts' && (
        <div className="tab-content">
          <div className="section-header">
            <h2 className="section-title">Contact Messages</h2>
            <div className="filter-buttons">
              <button className="filter-btn active">All ({contacts.length})</button>
              <button className="filter-btn">
                New ({contacts.filter(c => c.status === 'new').length})
              </button>
              <button className="filter-btn">
                Read ({contacts.filter(c => c.status === 'read').length})
              </button>
            </div>
          </div>

          <div className="contacts-list">
            {contacts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <h3 className="empty-title">No messages yet</h3>
                <p className="empty-text">Contact form submissions will appear here</p>
              </div>
            ) : (
              <div className="table-container">
                {contacts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((contact) => (
                  <div key={contact.id} className={`contact-row ${contact.status}`}>
                    <div className="contact-header">
                      <div className="contact-info">
                        <h3 className="contact-name">
                          {contact.name}
                          {contact.status === 'new' && (
                            <span className="new-badge">New</span>
                          )}
                        </h3>
                        <p className="contact-email">📧 {contact.email}</p>
                        {contact.phone && (
                          <p className="contact-phone">📞 {contact.phone}</p>
                        )}
                      </div>
                      <div className="contact-meta">
                        <span className="contact-subject">{contact.subject}</span>
                        <span className="contact-date">
                          {new Date(contact.createdAt).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div className="contact-message">
                      <p>{contact.message}</p>
                    </div>
                    <div className="contact-actions">
                      <button className="action-btn reply-btn">
                        ↩️ Reply
                      </button>
                      {contact.status === 'new' && (
                        <button 
                          className="action-btn mark-read-btn"
                          onClick={() => markAsRead(contact.id)}
                        >
                          ✓ Mark as Read
                        </button>
                      )}
                      <button className="action-btn delete-btn">
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;