import React, { useEffect, useState } from 'react';
import api from '../api';

export default function AdminDashboard() {
  const [inventory, setInventory] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => { load(); }, []);
  async function load() {
    const inv = await api.get('/inventory');
    const ord = await api.get('/orders');
    setInventory(inv.data || []);
    setOrders(ord.data || []);
  }

  async function updateStatus(id: string, status: string) {
    await api.patch(`/orders/${id}/status`, { status });
    load();
  }

  return (
    <div style={{ maxWidth:1000, margin:'24px auto', background:'#111', padding:20, borderRadius:8 }}>
      <h2 style={{ color:'#6ee7b7' }}>Admin Dashboard</h2>
      <h3 style={{ color:'#fff' }}>Inventory</h3>
      <ul>{inventory.map(i => <li key={i._id} style={{ color:'#fff' }}>{i.name} — {i.stock} (threshold: {i.threshold})</li>)}</ul>
      <h3 style={{ color:'#fff' }}>Orders</h3>
      <ul>{orders.map(o => (
        <li key={o._id} style={{ color:'#fff', marginBottom:8 }}>
          {o._id} — {o.price} — <strong style={{ color:'#22c55e' }}>{o.status}</strong>
          <div style={{ marginTop:6 }}>
            <button onClick={()=>updateStatus(o._id,'in_kitchen')}>In Kitchen</button>
            <button onClick={()=>updateStatus(o._id,'sent_to_delivery')}>Sent</button>
            <button onClick={()=>updateStatus(o._id,'delivered')}>Delivered</button>
          </div>
        </li>
      ))}</ul>
    </div>
  );
}
