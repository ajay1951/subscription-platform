import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext'; // Ensure this path is correct

const PricingPage = () => {
  // --- STATE MANAGEMENT ---
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // --- CONTEXT ---
  // Assuming 'user' object from context contains subscription status
  const { token, user } = useContext(AuthContext); 
  const currentPlan = user?.subscription?.status || 'free';

  // --- EVENT HANDLERS ---
  const handleCheckout = async (priceId) => {
    if (!token) {
      setError('Authentication required. Please log in to select a protocol.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const config = { headers: { 'x-auth-token': token } };
      const res = await axios.post(
        `${process.env.REACT_APP_API_BASE_URL}/api/payments/create-checkout-session`,
        { priceId },
        config
      );

      // Redirect to Stripe's hosted checkout page
      window.location.href = res.data.url;

    } catch (err) {
      console.error('Checkout Error:', err.response ? err.response.data : err.message);
      setError('Failed to initialize payment matrix. Connection unstable.');
      setLoading(false);
    }
  };

  // --- STYLING ---
  const futuristicStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Rajdhani:wght@300;500;700&display=swap');

    :root {
      --primary-glow: #00ddff;
      --secondary-glow: #ff00ff;
      --premium-glow: #f7b733;
      --error-glow: #ff4d4d;
      --background-dark: #070914;
      --text-color: #d0e1ff;
      --card-bg: rgba(15, 23, 42, 0.75);
      --border-color: rgba(0, 221, 255, 0.3);
    }

    .pricing-container {
      background-color: var(--background-dark);
      color: var(--text-color);
      font-family: 'Rajdhani', sans-serif;
      min-height: 100vh;
      padding: 60px 20px;
      position: relative;
      overflow: hidden;
    }
    
    .pricing-container::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: 
            linear-gradient(var(--border-color) 1px, transparent 1px), 
            linear-gradient(to right, var(--border-color) 1px, transparent 1px);
        background-size: 60px 60px;
        opacity: 0.1;
        animation: pan-grid 90s linear infinite;
    }
    @keyframes pan-grid { from { background-position: 0 0; } to { background-position: 600px 600px; } }

    .pricing-header {
      text-align: center;
      margin-bottom: 60px;
      position: relative;
      z-index: 1;
    }

    .pricing-header h1 {
      font-family: 'Orbitron', sans-serif;
      font-size: clamp(2rem, 6vw, 3.5rem);
      margin: 0 0 15px 0;
      color: #fff;
      text-shadow: 0 0 10px var(--primary-glow);
    }
    
    .pricing-header p {
      font-size: 1.2rem;
      max-width: 700px;
      margin: 0 auto;
      opacity: 0.8;
    }

    .pricing-grid {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 30px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .pricing-card {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 30px;
      backdrop-filter: blur(10px);
      display: flex;
      flex-direction: column;
      transition: all 0.4s ease;
      animation: fadeInCard 0.5s ease forwards;
      opacity: 0;
    }
    
    .pricing-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 0 30px rgba(0, 221, 255, 0.2);
    }

    .pricing-card.premium {
        border-color: var(--premium-glow);
    }
    .pricing-card.premium:hover {
        box-shadow: 0 0 30px rgba(247, 183, 51, 0.4);
    }
    
    @keyframes fadeInCard { to { opacity: 1; } }

    .card-tier {
      font-family: 'Orbitron', sans-serif;
      font-size: 1.8rem;
      margin: 0;
      color: #fff;
    }
    
    .card-price {
      font-size: 3rem;
      font-weight: 700;
      margin: 10px 0;
      color: var(--primary-glow);
    }
    .card-price span {
        font-size: 1rem;
        font-weight: 300;
        opacity: 0.7;
    }
    
    .pricing-card.premium .card-price {
        color: var(--premium-glow);
    }

    .feature-list {
      list-style: none;
      padding: 0;
      margin: 30px 0;
      flex-grow: 1;
    }

    .feature-list li {
      margin-bottom: 15px;
      padding-left: 25px;
      position: relative;
    }

    .feature-list li::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: var(--primary-glow);
    }

    .cta-button {
      width: 100%;
      padding: 12px;
      font-family: 'Orbitron', sans-serif;
      font-size: 1.1rem;
      letter-spacing: 2px;
      color: var(--background-dark);
      background-color: var(--primary-glow);
      border: none;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-top: auto; /* Pushes button to the bottom */
    }

    .cta-button:hover:not(:disabled) {
      box-shadow: 0 0 20px var(--primary-glow);
    }
    
    .pricing-card.premium .cta-button {
        background-color: var(--premium-glow);
    }
    .pricing-card.premium .cta-button:hover:not(:disabled) {
        box-shadow: 0 0 20px var(--premium-glow);
    }

    .cta-button:disabled {
      background-color: var(--border-color);
      color: var(--text-color);
      cursor: not-allowed;
    }

    .error-message {
      text-align: center;
      color: var(--error-glow);
      margin-top: 30px;
    }
  `;

  return (
    <>
      <style>{futuristicStyles}</style>
      <div className="pricing-container">
        <div className="pricing-header">
          <h1>// SELECT ACCESS PROTOCOL //</h1>
          <p>
            Your consciousness is a resource. Choose the protocol that defines
            the depth and breadth of your digital existence within the Aetherium.
          </p>
        </div>
        
        {error && <p className="error-message">{error}</p>}

        <div className="pricing-grid">
          {/* Card 1: Free Tier */}
          <div className="pricing-card" style={{animationDelay: '0.1s'}}>
            <h2 className="card-tier">Void Walker</h2>
            <p className="card-price">§0 <span>/ perpetual</span></p>
            <ul className="feature-list">
              <li>Standard data stream access</li>
              <li>Community-driven content nodes</li>
              <li>Basic neural encryption</li>
              <li>Ad-supported interface</li>
            </ul>
            <button className="cta-button" disabled>
              Default Protocol
            </button>
          </div>

          {/* Card 2: Basic Tier */}
          <div className="pricing-card" style={{animationDelay: '0.3s'}}>
            <h2 className="card-tier">Cypher</h2>
            <p className="card-price">§49 <span>/ cycle</span></p>
            <ul className="feature-list">
              <li>Expanded data stream access</li>
              <li>AI-curated content nodes</li>
              <li>Enhanced neural encryption</li>
              <li>Ad-free, customizable interface</li>
              <li>Priority data packet routing</li>
            </ul>
            <button
              className="cta-button"
              onClick={() => handleCheckout('price_1SRtBCKANqUEoS8t9nojLH7v')} // <-- REPLACE WITH YOUR BASIC PRICE ID
              disabled={loading || currentPlan === 'basic' || currentPlan === 'premium'}
            >
              {currentPlan === 'basic' ? 'Current Protocol' : 'Initiate Sync'}
            </button>
          </div>

          {/* Card 3: Premium Tier */}
          <div className="pricing-card premium" style={{animationDelay: '0.5s'}}>
            <h2 className="card-tier">Architect</h2>
            <p className="card-price">§99 <span>/ cycle</span></p>
            <ul className="feature-list">
              <li>Unrestricted data stream access</li>
              <li>Sentient, predictive content nodes</li>
              <li>Quantum-entangled encryption</li>
              <li>Direct access to core AI</li>
              <li>Alpha access to new protocols</li>
            </ul>
            <button
              className="cta-button"
              onClick={() => handleCheckout('price_1SRtKEKANqUEoS8tNqacIwj2')} // <-- REPLACE WITH YOUR PREMIUM PRICE ID
              disabled={loading || currentPlan === 'premium'}
            >
              {currentPlan === 'premium' ? 'Current Protocol' : 'Ascend Protocol'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PricingPage;