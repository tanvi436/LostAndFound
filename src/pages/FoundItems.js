import React from 'react';

const foundItems = [
  {
    name: 'Black Wallet',
    category: 'Accessories',
    date: '2025-07-27',
    location: 'Cafeteria (near cashier)',
    description: 'Leather wallet containing IDs and cards.',
    status: 'Submitted',
  },
  {
    name: 'Water Bottle',
    category: 'Personal Item',
    date: '2025-07-28',
    location: 'Gym Locker Room',
    description: 'Blue Hydro Flask with custom stickers.',
    status: 'Held by Staff',
  },
  {
    name: 'Backpack',
    category: 'Bags',
    date: '2025-07-26',
    location: 'Auditorium Exit',
    description: 'Red Wildcraft backpack with notebooks.',
    status: 'Reported',
  },
];

const FoundItems = () => {
  return (
    <div className="container page-content">
      <h2 className="page-header">Found Items List</h2>

      <div className="card">
        <div className="card-body">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f2f2f2' }}>
                <th style={styles.th}>Item Name</th>
                <th style={styles.th}>Category</th>
                <th style={styles.th}>Date Found</th>
                <th style={styles.th}>Location Found</th>
                <th style={styles.th}>Description</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {foundItems.map((item, idx) => (
                <tr key={idx} style={idx % 2 === 0 ? styles.evenRow : styles.oddRow}>
                  <td style={styles.td}>{item.name}</td>
                  <td style={styles.td}>{item.category}</td>
                  <td style={styles.td}>{item.date}</td>
                  <td style={styles.td}>{item.location}</td>
                  <td style={styles.td}>{item.description}</td>
                  <td style={styles.td}>
                    <span className="badge badge-found">{item.status}</span>
                  </td>
                </tr>
              ))}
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

export default FoundItems;
