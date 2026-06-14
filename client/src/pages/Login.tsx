import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const auth = useAuth();
  const nav = useNavigate();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await auth.login(email, password);
      nav('/dashboard');
    } catch (e: any) {
      setErr(e?.response?.data?.message || 'Login failed');
    }
  }

  return (
    <div className="auth-card">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div className="form-row">
          <label>Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="form-row">
          <label>Password</label>
          <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" />
        </div>
        <div className="form-actions">
          <button className="btn-primary" type="submit">Login</button>
        </div>
      </form>
      <p style={{ color:'red' }}>{err}</p>
      <p style={{ color:'#9aa89a', marginTop:12 }}>Don't have an account? <a href="/register">Register</a></p>
    </div>
  );
}
