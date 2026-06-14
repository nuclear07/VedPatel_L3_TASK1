import React, { useState } from 'react';
import api from '../api';
import { useAuth } from '../AuthContext';

const BASES = ['Thin Crust', 'Classic', 'Cheesy Burst', 'Gluten Free', 'Deep Dish'];
const SAUCES = ['Tomato', 'Pesto', 'BBQ', 'Alfredo', 'Spicy Arrabbiata'];
const CHEESES = ['Mozzarella', 'Cheddar', 'Parmesan', 'Vegan', 'Provolone'];
const VEGGIES = ['Onion','Capsicum','Tomato','Olives','Mushroom','Spinach','Corn','Jalapeno'];

export default function PizzaBuilder() {
  const [base, setBase] = useState(BASES[0]);
  const [sauce, setSauce] = useState(SAUCES[0]);
  const [cheese, setCheese] = useState(CHEESES[0]);
  const [veggies, setVeggies] = useState<string[]>([]);
  const [msg, setMsg] = useState('');
  const auth = useAuth();

  const price = 200 + (veggies.length * 20);

  function toggleVeg(v: string) {
    setVeggies(prev => prev.includes(v) ? prev.filter(x=>x!==v) : [...prev, v]);
  }

  async function checkout() {
    if (!auth.user) return setMsg('Please login to place an order');
    try {
      const res = await api.post('/orders/create-payment', { selection: { base, sauce, cheese, veggies }, price });
      const { orderId, razorpayOrder } = res.data;
      const options: any = {
        key: import.meta.env.VITE_RAZORPAY_KEY || process.env.VITE_RAZORPAY_KEY || '',
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: 'Pizza Craft',
        description: 'Custom Pizza Order',
        order_id: razorpayOrder.id,
        handler: async function (response: any) {
          await api.post('/orders/confirm', { orderId, razorpayPaymentId: response.razorpay_payment_id });
          setMsg('Transaction successful! Your pizza is being prepared.');
        },
        theme: { color: '#ff5e14' }
      };
      const rz = (window as any).Razorpay;
      if (!rz) {
        const s = document.createElement('script');
        s.src = 'https://checkout.razorpay.com/v1/checkout.js';
        s.onload = () => new (window as any).Razorpay(options).open();
        document.body.appendChild(s);
      } else {
        new rz(options).open();
      }
    } catch (err: any) {
      setMsg(err?.response?.data?.message || 'Payment processing failed');
    }
  }

  return (
    <div className="builder animate-fade-in">
      <div className="glass-card builder-panel">
        <h2 style={{ marginBottom: '30px' }}>Customize Your Masterpiece</h2>
        
        <h3>1. Select Your Base</h3>
        <div className="option-grid">
          {BASES.map(b => (
            <button key={b} className={`option-btn ${b===base? 'active':''}`} onClick={()=>setBase(b)}>{b}</button>
          ))}
        </div>

        <h3>2. Pick a Sauce</h3>
        <div className="option-grid">
          {SAUCES.map(s => (
            <button key={s} className={`option-btn ${s===sauce? 'active':''}`} onClick={()=>setSauce(s)}>{s}</button>
          ))}
        </div>

        <h3>3. Add Cheese</h3>
        <div className="option-grid">
          {CHEESES.map(c => (
            <button key={c} className={`option-btn ${c===cheese? 'active':''}`} onClick={()=>setCheese(c)}>{c}</button>
          ))}
        </div>

        <h3>4. Fresh Toppings</h3>
        <div className="option-grid">
          {VEGGIES.map(v=> (
            <button key={v} className={`option-btn ${veggies.includes(v)? 'active':''}`} onClick={()=>toggleVeg(v)}>{v}</button>
          ))}
        </div>
      </div>

      <aside>
        <div className="glass-card builder-panel" style={{ position: 'sticky', top: '100px' }}>
          <h3 style={{ marginTop: 0 }}>Order Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '25px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Base:</span>
              <strong>{base}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Sauce:</span>
              <strong>{sauce}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Cheese:</span>
              <strong>{cheese}</strong>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Toppings:</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {veggies.length > 0 ? veggies.map(v => (
                  <span key={v} style={{ background: 'var(--glass-bg)', padding: '2px 8px', borderRadius: '4px', fontSize: '12px' }}>{v}</span>
                )) : 'None selected'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <span style={{ fontSize: '18px' }}>Total Amount</span>
            <span style={{ fontSize: '28px', fontWeight: 800, color: 'var(--secondary)' }}>₹{price}</span>
          </div>

          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '15px' }} onClick={checkout}>
            Proceed to Checkout
          </button>
          
          {msg && <div style={{ marginTop: '15px', color: msg.includes('successful') ? '#22c55e' : '#ef4444', animation: 'fadeIn 0.3s ease' }}>{msg}</div>}
          
          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <a href="/dashboard" style={{ fontSize: '14px', opacity: 0.7 }}>View Recent Orders</a>
          </div>
        </div>
      </aside>
    </div>
  );
}

