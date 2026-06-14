import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import PizzaBuilder from './pages/PizzaBuilder';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import Trending from './components/Trending';
import Cart from './components/Cart';

function Nav() {
  const auth = useAuth();
  return (
    <nav className="nav-links">
      <Link to="/" className="nav-link">Home</Link>
      <Link to="/builder" className="nav-link">Build Pizza</Link>
      {auth.user ? (
        <Link to="/dashboard" className="nav-link">My Orders</Link>
      ) : (
        <Link to="/login" className="nav-link">Login</Link>
      )}
      {auth.user?.isAdmin && <Link to="/admin" className="nav-link">Admin</Link>}
    </nav>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-container">
          <header className="site-header">
            <div className="container">
              <div className="brand">
                <span style={{fontSize: '28px'}}>🍕</span> PIZZA CRAFT
              </div>
              <div style={{display:'flex',gap:24,alignItems:'center'}}>
                <Nav />
                {/* auth actions could go here */}
              </div>
            </div>
          </header>

          <main className="page-wrap">
            <Routes>
              <Route path="/" element={<Trending/>} />
              <Route path="/login" element={<Login/>} />
              <Route path="/register" element={<Register/>} />
              <Route path="/builder" element={<PizzaBuilder/>} />
              <Route path="/dashboard" element={<Dashboard/>} />
              <Route path="/admin" element={<AdminDashboard/>} />
            </Routes>
          </main>

          <Cart />

          <footer style={{ padding: '60px 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)', marginTop: '80px' }}>
            <div className="brand" style={{ justifyContent: 'center', marginBottom: '20px' }}>PIZZA CRAFT</div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginBottom: '30px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>Our Ecosystem</span>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <a href="#" className="nav-link" style={{ opacity: 0.7 }}>Secure Auth App</a>
                  <a href="#" className="nav-link" style={{ opacity: 0.7 }}>Pizza Tracker</a>
                  <a href="#" className="nav-link" style={{ opacity: 0.7 }}>Todo Manager</a>
                </div>
              </div>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>&copy; 2026 Pizza Craft. Handcrafted by Ved Patel.</p>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

