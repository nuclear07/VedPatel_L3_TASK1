import React, { useEffect, useState } from 'react';
import api from '../api';
import { io } from 'socket.io-client';
import { useAuth } from '../AuthContext';

export default function Dashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  const auth = useAuth();

  useEffect(() => {
    let socket: any;
    async function load() {
      const res = await api.get('/orders');
      setOrders(res.data || []);
      socket = io(import.meta.env.VITE_API_URL?.replace('/api','') || '/');
      socket.on('order:update', (data: any) => {
        setOrders(prev => prev.map(o => o._id === data.orderId ? { ...o, status: data.status } : o));
      });
    }
    load();
    return () => socket?.disconnect();
  }, []);

  return (
    <div>
      <h2 style={{ color:'var(--white)' }}>Your Orders</h2>
      {orders.length === 0 && <p style={{ color:'#9aa89a' }}>No orders yet.</p>}
      <div className="orders-list">
        {orders.map(o => (
          <div key={o._id} className="order-card">
            <div>
              <div style={{ color: 'var(--white)', fontWeight:700 }}>Order #{o._id}</div>
              <div className="order-meta">₹{o.price} — {o.selection?.base || 'Custom'}</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ color:'var(--green)', fontWeight:700 }}>{o.status}</div>
              <div className="order-meta">{new Date(o.createdAt).toLocaleString()}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
