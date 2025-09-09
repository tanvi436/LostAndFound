import React, { useState } from 'react';

const Login = () => {
  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", form);
    alert("Login submitted!");
  };

  const handleGoogleLogin = () => {
    alert("Google Login clicked (you can integrate Firebase or Google Identity here)");
  };

  return (
    <div className="container page-content">
      <h2 className="page-header">Login</h2>

      {/* Google Login */}
      <button type="button" className="google-btn" onClick={handleGoogleLogin}>
        <img src="https://developers.google.com/identity/images/g-logo.png" alt="Google" />
        Continue with Google
      </button>

      <div className="divider">OR</div>

      {/* Email Login Form */}
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          <i className="fas fa-sign-in-alt"></i> Sign In
        </button>
      </form>

      <style>{`
        .auth-form {
          max-width: 500px;
          margin: 0 auto;
          background: white;
          padding: 2rem;
          border-radius: 8px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        .form-group {
          margin-bottom: 1.5rem;
          text-align: left;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: #2c3e50;
        }

        .form-group input {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #ccc;
          border-radius: 5px;
          font-size: 1rem;
          transition: border 0.3s ease;
        }

        .form-group input:focus {
          border-color: #3498db;
          outline: none;
        }

        .google-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          max-width: 500px;
          margin: 0 auto 1rem;
          padding: 10px;
          background-color: white;
          color: #444;
          font-weight: 600;
          border: 1px solid #ccc;
          border-radius: 5px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 6px rgba(0,0,0,0.05);
        }

        .google-btn img {
          width: 20px;
          height: 20px;
        }

        .google-btn:hover {
          background-color: #f1f1f1;
        }

        .divider {
          text-align: center;
          margin: 1.5rem 0;
          color: #999;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default Login;
