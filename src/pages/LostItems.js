import React, { useState } from 'react';

const initialLostItems = [
  {
    name: 'Silver Laptop',
    category: 'Electronics',
    date: '2025-07-25',
    location: 'Campus Library, 2nd Floor',
    description: 'Dell XPS 13 with a few stickers and a blue cover.',
    status: 'Reported',
  },
  {
    name: 'Wireless Headphones',
    category: 'Audio Gear',
    date: '2025-07-27',
    location: 'Bus Stop - Main Road',
    description: 'Sony WH-1000XM4 inside a black case.',
    status: 'Searching',
  },
  {
    name: 'Blue iPhone 13',
    category: 'Mobile',
    date: '2025-07-20',
    location: 'Student Union Hall',
    description: 'Blue iPhone with cracked screen. Black silicone case.',
    status: 'Pending Match',
  },
];

const LostItems = () => {
  const [search, setSearch] = useState('');

  const filteredItems = initialLostItems.filter((item) =>
    [item.name, item.category, item.location]
      .some(field => field.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="container page-content">
      <h2 className="page-header">Lost Items List</h2>

      {/* 🔍 Search Filter */}
      <div style={{ marginBottom: '20px', textAlign: 'right' }}>
        <input
          type="text"
          placeholder="Search by name, category, or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: '10px 15px',
            border: '1px solid #ccc',
            borderRadius: '5px',
            width: '300px',
            maxWidth: '100%',
            fontSize: '16px',
          }}
        />
      </div>

      {/* 📋 Table */}
      <div className="card">
        <div className="card-body">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f2f2f2' }}>
                <th style={styles.th}>Item Name</th>
                <th style={styles.th}>Category</th>
                <th style={styles.th}>Date Lost</th>
                <th style={styles.th}>Last Known Location</th>
                <th style={styles.th}>Description</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.length > 0 ? (
                filteredItems.map((item, idx) => (
                  <tr key={idx} style={idx % 2 === 0 ? styles.evenRow : styles.oddRow}>
                    <td style={styles.td}>{item.name}</td>
                    <td style={styles.td}>{item.category}</td>
                    <td style={styles.td}>{item.date}</td>
                    <td style={styles.td}>{item.location}</td>
                    <td style={styles.td}>{item.description}</td>
                    <td style={styles.td}>
                      <span className="badge badge-lost">{item.status}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
                    No matching items found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const styles = {
  th: {
    textAlign: 'left',
    padding: '12px',
    borderBottom: '2px solid #ddd',
    fontWeight: '600',
    color: '#2c3e50',
  },
  td: {
    padding: '12px',
    borderBottom: '1px solid #eee',
    color: '#333',
    verticalAlign: 'top',
  },
  evenRow: {
    backgroundColor: '#fff',
  },
  oddRow: {
    backgroundColor: '#f9f9f9',
  },
};

export default LostItems;
