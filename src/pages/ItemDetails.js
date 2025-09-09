// pages/ItemDetails.js
import React from 'react';
import { useParams } from 'react-router-dom';

const items = [
  {
    id: '1',
    type: 'Lost',
    title: 'Silver Laptop',
    location: 'Campus Library',
    time: '2 hours ago',
    desc: 'Dell XPS 13 with stickers. Lost on the 2nd floor.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: '2',
    type: 'Found',
    title: 'Black Wallet',
    location: 'Cafeteria',
    time: 'Yesterday',
    desc: 'Leather wallet near cashier. Contains credit cards.',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: '3',
    type: 'Lost',
    title: 'Wireless Headphones',
    location: 'Bus Stop',
    time: '1 day ago',
    desc: 'Sony WH-1000XM4 in black case. Left on the bench.',
    image: 'https://images.unsplash.com/photo-1581093458799-0d4b1ccf467d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: '4',
    type: 'Found',
    title: 'Water Bottle',
    location: 'Gym',
    time: 'Today',
    desc: 'Blue Hydro Flask with stickers. Found in locker room.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80',
  },
];

const ItemDetails = () => {
  const { id } = useParams();
  const item = items.find((i) => i.id === id);

  if (!item) return <h2 className="page-header">Item not found.</h2>;

  return (
    <div className="container page-content">
      <div className="card item-card">
        <img src={item.image} className="item-image" alt={item.title} />
        <div className="item-content">
          <span className={`badge badge-${item.type.toLowerCase()}`}>{item.type}</span>
          <h2>{item.title}</h2>
          <p><strong>Location:</strong> {item.location}</p>
          <p><strong>Reported:</strong> {item.time}</p>
          <p><strong>Description:</strong> {item.desc}</p>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;
