import React, { useState } from 'react';
import api from '../api';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', { name, email, password });
      setMsg(res.data.message || 'Registered');
    } catch (err: any) {
      setMsg(err?.response?.data?.message || 'Error');
    }
  }

  return (
    <div className="auth-card">
      <h2>Register</h2>
      <form onSubmit={submit}>
        <div className="form-row">
          <label>Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" />
        </div>
        <div className="form-row">
          <label>Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="form-row">
          <label>Password</label>
          <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" />
        </div>
        <div className="form-actions">
          <button className="btn-primary" type="submit">Register</button>
        </div>
      </form>
      <p style={{ color:'#9aa89a' }}>{msg}</p>
    </div>
  );
}
