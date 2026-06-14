import React, { useState } from 'react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export default function Cart() {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState<CartItem[]>([]);

  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (!isOpen) {
    return (
      <div 
        className="glass" 
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 1000,
          boxShadow: 'var(--shadow)',
          fontSize: '24px'
        }}
      >
        🛒
        {items.length > 0 && (
          <span style={{
            position: 'absolute',
            top: '-5px',
            right: '-5px',
            background: 'var(--primary)',
            color: 'white',
            borderRadius: '50%',
            width: '24px',
            height: '24px',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold'
          }}>
            {items.length}
          </span>
        )}
      </div>
    );
  }

  return (
    <div 
      className="glass-card animate-fade-in"
      style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        width: '350px',
        maxHeight: '500px',
        zIndex: 1001,
        padding: '24px',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ margin: 0 }}>Your Cart</h3>
        <button 
          onClick={() => setIsOpen(false)}
          style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '20px' }}
        >
          ✕
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', marginBottom: '20px' }}>
        {items.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '40px' }}>Your cart is empty</p>
        ) : (
          items.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
              <div>
                <div style={{ fontWeight: 600 }}>{item.name}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>₹{item.price} x {item.quantity}</div>
              </div>
              <div style={{ fontWeight: 700 }}>₹{item.price * item.quantity}</div>
            </div>
          ))
        )}
      </div>

      <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '15px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '18px', fontWeight: 700 }}>
          <span>Total</span>
          <span style={{ color: 'var(--secondary)' }}>₹{total}</span>
        </div>
        <button 
          className="btn-primary" 
          style={{ width: '100%', justifyContent: 'center' }}
          disabled={items.length === 0}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
