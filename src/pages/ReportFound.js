import React, { useState } from 'react';

const ReportFound = () => {
  const [form, setForm] = useState({
    itemName: '',
    location: '',
    date: '',
    description: '',
    contact: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Found Item Report:', form);
    alert('Found item report submitted!');
  };

  return (
    <div className="container page-content">
      <h2 className="page-header">Report a Found Item</h2>
      <form className="found-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="itemName">Item Name</label>
          <input
            type="text"
            name="itemName"
            id="itemName"
            placeholder="e.g., Black Wallet"
            value={form.itemName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Found Location</label>
          <input
            type="text"
            name="location"
            id="location"
            placeholder="Where did you find it?"
            value={form.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="date">Date Found</label>
          <input
            type="date"
            name="date"
            id="date"
            value={form.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Item Description</label>
          <textarea
            name="description"
            id="description"
            rows="4"
            placeholder="Describe the item (color, brand, features, etc.)"
            value={form.description}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="contact">Your Contact Info</label>
          <input
            type="text"
            name="contact"
            id="contact"
            placeholder="Email or Phone Number"
            value={form.contact}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-success">
          <i className="fas fa-plus-circle"></i> Submit Found Item
        </button>
      </form>

      <style>{`
        .found-form {
          background: white;
          padding: 2rem;
          border-radius: 8px;
          max-width: 600px;
          margin: 2rem auto;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: #2c3e50;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #ccc;
          border-radius: 5px;
          font-size: 1rem;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #3498db;
        }
      `}</style>
    </div>
  );
};

export default ReportFound;
