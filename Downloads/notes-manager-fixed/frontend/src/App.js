import './App.css';
import React, { useContext } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { AuthContext } from './contexts/AuthContext';

function App() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="app-shell">
      <nav className="top-nav">
        <Link to="/" className="brand">Notes Manager</Link>

        <div className="nav-links">
          {!user ? (
            <>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
            </>
          ) : (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <button type="button" onClick={logout} className="logout-btn">Logout</button>
            </>
          )}
        </div>
      </nav>

      <main className="page-wrap">
        <Routes>
          <Route
            path="/"
            element={
              user ? (
                <Navigate to="/dashboard" />
              ) : (
                <section className="hero-card">
                  <h1>Welcome to Notes Manager</h1>
                  <p>Create, update, and manage your notes securely.</p>
                  <div className="hero-actions">
                    <Link to="/register" className="primary-link">Get Started</Link>
                    <Link to="/login" className="secondary-link">Login</Link>
                  </div>
                </section>
              )
            }
          />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
