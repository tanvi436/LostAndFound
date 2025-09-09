import React from 'react';

const matchedItems = [
  {
    lost: {
      name: 'Blue iPhone 13',
      date: '2025-07-20',
      location: 'Student Union Hall',
      description: 'Blue iPhone with cracked screen. Black silicone case.',
    },
    found: {
      name: 'iPhone Device',
      date: '2025-07-21',
      location: 'Library Entrance',
      description: 'iPhone with cracked screen in black case.',
    },
    confidence: 'High',
  },
  {
    lost: {
      name: 'Black Wallet',
      date: '2025-07-22',
      location: 'Bus Stop',
      description: 'Leather wallet with multiple cards.',
    },
    found: {
      name: 'Leather Wallet',
      date: '2025-07-23',
      location: 'Cafeteria Table',
      description: 'Black leather wallet with credit cards.',
    },
    confidence: 'Medium',
  },
];

const Matches = () => {
  return (
    <div className="container page-content">
      <h2 className="page-header">Potential Matches</h2>
      <p style={{ marginBottom: '20px', color: '#555' }}>
        Based on similarities in location, time, and item description.
      </p>

      {matchedItems.map((match, index) => (
        <div key={index} className="card" style={styles.card}>
          <div style={styles.matchHeader}>
            <span className="badge badge-warning">Match Confidence: {match.confidence}</span>
          </div>
          <div style={styles.columns}>
            <div style={styles.column}>
              <h4 style={styles.label}>Lost Item</h4>
              <p><strong>Name:</strong> {match.lost.name}</p>
              <p><strong>Date:</strong> {match.lost.date}</p>
              <p><strong>Location:</strong> {match.lost.location}</p>
              <p><strong>Description:</strong> {match.lost.description}</p>
            </div>
            <div style={styles.column}>
              <h4 style={styles.label}>Found Item</h4>
              <p><strong>Name:</strong> {match.found.name}</p>
              <p><strong>Date:</strong> {match.found.date}</p>
              <p><strong>Location:</strong> {match.found.location}</p>
              <p><strong>Description:</strong> {match.found.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  card: {
    marginBottom: '30px',
    padding: '20px',
    borderRadius: '8px',
    backgroundColor: '#fff',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  columns: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  column: {
    width: '48%',
    padding: '10px 0',
  },
  label: {
    marginBottom: '10px',
    fontWeight: '600',
    color: '#2c3e50',
  },
  matchHeader: {
    textAlign: 'right',
    marginBottom: '10px',
  },
};

export default Matches;
