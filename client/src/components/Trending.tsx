import React from 'react';
import { useNavigate } from 'react-router-dom';

const TRENDING = [
  { id: '1', name: 'Margherita Delight', desc: 'Classic cheese with fresh basil and premium olive oil.', price: 199, img: '/images/margherita.png' },
  { id: '2', name: 'Spicy Paneer Inferno', desc: 'Marinated paneer with bird eye chillies and spicy sauce.', price: 249, img: '/images/spicy_paneer.png' },
  { id: '3', name: 'Garden Fresh Supreme', desc: 'Loaded with farm-fresh garden veggies and mozzarella.', price: 279, img: '/images/margherita.png' },
  { id: '4', name: 'Smoky Meat Lovers', desc: 'Pepperoni, grilled sausage and smoky BBQ flavors.', price: 349, img: '/images/hero.png' },
];

export default function Trending() {
  const navigate = useNavigate();

  return (
    <>
      <section className="hero animate-fade-in">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Artisan Pizzas, <br/>Delivered to You.</h1>
            <p>Experience the finest hand-crafted pizzas made with premium ingredients and a lot of love.</p>
            <div style={{ display: 'flex', gap: 15 }}>
              <button className="btn-primary" onClick={() => navigate('/builder')}>Craft Your Own</button>
              <button className="btn-secondary">Explore Menu</button>
            </div>
          </div>
        </div>
      </section>

      <section className="trending-section">
        <div className="section-header">
          <h2>Trending Creations</h2>
          <p style={{ color: 'var(--text-muted)' }}>Chef picks and most loved by our community</p>
        </div>

        <div className="trending-grid">
          {TRENDING.map((item, index) => (
            <article 
              key={item.id} 
              className="glass-card trending-card animate-fade-in" 
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="card-media">
                <img src={item.img} alt={item.name} />
              </div>
              <div className="card-body">
                <h3>{item.name}</h3>
                <p className="muted">{item.desc}</p>
                <div className="card-footer">
                  <strong>₹{item.price}</strong>
                  <button className="btn-primary" onClick={() => navigate('/builder')}>Order Now</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

