import React, { useEffect, useState } from 'react';
import './App.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';

import Home from './pages/Home';
import ReportLost from './pages/ReportLost';
import ReportFound from './pages/ReportFound';
import LostItems from './pages/LostItems';
import FoundItems from './pages/FoundItems';
import Matches from './pages/Matches';
import Register from './pages/Register';
import Login from './pages/Login';
import ItemDetails from './pages/ItemDetails';

// Preloader Component - LittlePin Bouncing Dot
const Preloader = () => (
  <div className="preloader">
    <div className="dots-loader">
      <span className="dot dot1"></span>
      <span className="dot dot2"></span>
      <span className="dot dot3"></span>
    </div>
  </div>
);

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const itemCards = [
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

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timeout);
  }, []);

  const sliderSettings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <Router>
      <ScrollToTop />
      {loading ? (
        <Preloader />
      ) : (
        <div className="App gradient-background">
          {/* Navbar */}
          <header className="header">
            <nav className="navbar container">
              <Link to="/" className="logo">
                <i className="fas fa-search-location"></i>
                <span>Lost & Found</span>
              </Link>
              <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/report-lost">Report Lost</Link></li>
                <li><Link to="/report-found">Report Found</Link></li>
                <li><Link to="/lost-items">Lost Items</Link></li>
                <li><Link to="/found-items">Found Items</Link></li>
                <li><Link to="/matches">Matches</Link></li>
              </ul>
              <div className="auth-buttons">
                <Link to="/register" className="btn btn-outline"><i className="fas fa-user-plus"></i> Register</Link>
                <Link to="/login" className="btn btn-primary"><i className="fas fa-sign-in-alt"></i> Login</Link>
              </div>
            </nav>
          </header>

          {/* Routes */}
          <main className="container page-content">
            <Routes>
              <Route path="/" element={
                <section className="page active">
                  <div className="page-header">
                    <h1>Reconnect Lost Items with Their Owners</h1>
                    <p>A community-driven platform to report and find lost items. Help us create a world where nothing stays lost forever.</p>
                  </div>

                  <div className="grid grid-cols-2">
                    <div className="card">
                      <div className="card-header">
                        <h2 className="card-title">Report a Lost Item</h2>
                        <span className="badge badge-lost">Lost</span>
                      </div>
                      <div className="card-body">
                        <p>Can't find something valuable? Report it here and increase your chances of getting it back.</p>
                      </div>
                      <Link to="/report-lost" className="btn btn-primary"><i className="fas fa-plus-circle"></i> Report Lost Item</Link>
                    </div>
                    <div className="card">
                      <div className="card-header">
                        <h2 className="card-title">Report a Found Item</h2>
                        <span className="badge badge-found">Found</span>
                      </div>
                      <div className="card-body">
                        <p>Found something that doesn't belong to you? Help reunite it with its owner by reporting it here.</p>
                      </div>
                      <Link to="/report-found" className="btn btn-success"><i className="fas fa-plus-circle"></i> Report Found Item</Link>
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-header">
                      <h2 className="card-title">Recent Lost & Found Items</h2>
                    </div>
                    <div className="carousel-wrapper">
                      <Slider {...sliderSettings}>
                        {itemCards.map((item) => (
                          <div className="card item-card" key={item.id}>
                            <img src={item.image} className="item-image" alt={item.title} />
                            <div className="item-content">
                              <span className={`badge badge-${item.type.toLowerCase()}`}>{item.type}</span>
                              <h3 className="item-title">{item.title}</h3>
                              <div className="item-meta">
                                <span><i className="fas fa-map-marker-alt"></i> {item.location}</span>
                                <span><i className="fas fa-calendar-alt"></i> {item.time}</span>
                              </div>
                              <p className="item-description">{item.desc}</p>
                              <Link to={`/item/${item.id}`} className="btn btn-outline">View Details</Link>
                            </div>
                          </div>
                        ))}
                      </Slider>
                    </div>
                  </div>
                </section>
              } />
              <Route path="/report-lost" element={<ReportLost />} />
              <Route path="/report-found" element={<ReportFound />} />
              <Route path="/lost-items" element={<LostItems />} />
              <Route path="/found-items" element={<FoundItems />} />
              <Route path="/matches" element={<Matches />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route path="/item/:id" element={<ItemDetails />} />
            </Routes>
          </main>

          {/* Footer */}
          <footer className="footer">
            <div className="container footer-grid">
              <div className="footer-section">
                <h3>Lost & Found</h3>
                <p>A community-driven platform to reunite lost items with their owners.</p>
                <div className="social-links">
                  <a href="#"><i className="fab fa-facebook-f"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fab fa-instagram"></i></a>
                  <a href="#"><i className="fab fa-linkedin-in"></i></a>
                </div>
              </div>
              <div className="footer-section">
                <h3>Quick Links</h3>
                <ul className="footer-links">
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/report-lost">Report Lost</Link></li>
                  <li><Link to="/report-found">Report Found</Link></li>
                  <li><Link to="/lost-items">Lost Items</Link></li>
                  <li><Link to="/found-items">Found Items</Link></li>
                </ul>
              </div>
              <div className="footer-section">
                <h3>Resources</h3>
                <ul className="footer-links">
                  <li><Link to="/matches">Help Center</Link></li>
                  <li><Link to="/matches">FAQs</Link></li>
                  <li><Link to="/matches">Safety Tips</Link></li>
                  <li><Link to="/matches">Community Guidelines</Link></li>
                  <li><Link to="/matches">Success Stories</Link></li>
                </ul>
              </div>
              <div className="footer-section">
                <h3>Contact Us</h3>
                <ul className="footer-links">
                  <li><i className="fas fa-user"></i> Team Leader: Shivam Karn</li>
                  <li><i className="fas fa-book"></i> Project: Final Semester Project</li>
                  <li><i className="fas fa-graduation-cap"></i> Year: 4th</li>
                  <li><i className="fas fa-calendar-alt"></i> Semester: 7th</li>
                  <li><i className="fas fa-envelope"></i> support@lostfound.com</li>
                  <li><i className="fas fa-phone"></i> +1 (555) 123-4567</li>
                  <li><i className="fas fa-map-marker-alt"></i> 123 Finder Street, City</li>
                </ul>
              </div>
            </div>
            <div className="copyright">
              &copy; 2025 Lost & Found. All rights reserved.
            </div>
          </footer>
        </div>
      )}
    </Router>
  );
}

export default App;
