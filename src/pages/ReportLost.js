import React, { useState } from 'react';

const ReportLost = () => {
  const [form, setForm] = useState({
    itemName: '',
    lastLocation: '',
    lostDate: '',
    description: '',
    contact: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Lost Item Report:', form);
    alert('Lost item report submitted!');
  };

  return (
    <div className="container page-content">
      <h2 className="page-header">Report a Lost Item</h2>
      <form className="lost-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="itemName">Item Name</label>
          <input
            type="text"
            id="itemName"
            name="itemName"
            placeholder="e.g., Wireless Headphones"
            value={form.itemName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastLocation">Last Known Location</label>
          <input
            type="text"
            id="lastLocation"
            name="lastLocation"
            placeholder="Where did you last see it?"
            value={form.lastLocation}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lostDate">Date Lost</label>
          <input
            type="date"
            id="lostDate"
            name="lostDate"
            value={form.lostDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Item Description</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            placeholder="Describe the item in detail"
            value={form.description}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="contact">Your Contact Info</label>
          <input
            type="text"
            id="contact"
            name="contact"
            placeholder="Email or Phone Number"
            value={form.contact}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          <i className="fas fa-plus-circle"></i> Submit Lost Item
        </button>
      </form>

      <style>{`
        .lost-form {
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

export default ReportLost;
