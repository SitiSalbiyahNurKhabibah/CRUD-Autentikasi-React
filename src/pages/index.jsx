import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/Home.css';

export const Home = () => {
  const navigate = useNavigate();
  const { user, token } = useAuth();

  if (token) {
    navigate('/dashboard', { replace: true });
    return null;
  }

  return (
    <div className="home-container">
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div className="container">
          <span className="navbar-brand fw-bold">
            <i className="fas fa-shopping-bag"></i> ProductHub
          </span>
          <div className="d-flex gap-2">
            <button
              onClick={() => navigate('/login')}
              className="btn btn-outline-primary"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/register')}
              className="btn btn-primary"
            >
              Register
            </button>
          </div>
        </div>
      </nav>

      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Manage Your Products Effortlessly</h1>
            <p className="hero-subtitle">
              A modern, intuitive product management system designed to simplify your business operations
            </p>
            <div className="hero-buttons">
              <button
                onClick={() => navigate('/register')}
                className="btn btn-lg btn-primary"
              >
                Get Started Now
              </button>
              <button
                onClick={() => navigate('/login')}
                className="btn btn-lg btn-outline-primary"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose ProductHub?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-box"></i>
              </div>
              <h3>Easy Product Management</h3>
              <p>Add, edit, and delete products with just a few clicks. Organize your inventory efficiently.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-image"></i>
              </div>
              <h3>Image Upload</h3>
              <p>Upload beautiful product images powered by Cloudinary. Automatic image optimization included.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-lock"></i>
              </div>
              <h3>Secure Authentication</h3>
              <p>JWT-based authentication keeps your account and products safe and secure.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h3>Responsive Design</h3>
              <p>Works perfectly on all devices - desktop, tablet, or mobile phone.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-chart-bar"></i>
              </div>
              <h3>Inventory Tracking</h3>
              <p>Keep track of stock levels and manage your inventory in real-time.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-zap"></i>
              </div>
              <h3>Lightning Fast</h3>
              <p>Built with modern technologies for blazing-fast performance and smooth experience.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Ready to Manage Your Products?</h2>
          <p>Join thousands of businesses already using ProductHub</p>
          <button
            onClick={() => navigate('/register')}
            className="btn btn-lg btn-light"
          >
            Start Your Free Account Today
          </button>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 ProductHub. All rights reserved.</p>
          <p>Built with React & Express.js</p>
        </div>
      </footer>
    </div>
  );
};
