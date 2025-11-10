import React from 'react';
import { Link } from 'react-router-dom';

// This component uses embedded CSS via a <style> tag for simplicity.
// In a larger application, this would be moved to a separate CSS Module or a styled-component.

const HomePage = () => {
  const futuristicStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Rajdhani:wght@300;500;700&display=swap');

    :root {
      --primary-glow: #00ddff;
      --secondary-glow: #ff00ff;
      --background-dark: #070914;
      --text-color: #d0e1ff;
      --card-bg: rgba(15, 23, 42, 0.6);
      --border-color: rgba(0, 221, 255, 0.3);
    }

    .homepage-container {
      background-color: var(--background-dark);
      color: var(--text-color);
      font-family: 'Rajdhani', sans-serif;
      overflow-x: hidden;
      min-height: 100vh;
    }

    .background-animation {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
      background: var(--background-dark);
      overflow: hidden;
    }

    .particle {
      position: absolute;
      background: var(--primary-glow);
      border-radius: 50%;
      opacity: 0;
      animation: float 25s infinite linear;
    }

    @keyframes float {
      0% { transform: translateY(100vh) scale(0); opacity: 0; }
      50% { opacity: 0.8; }
      100% { transform: translateY(-10vh) scale(1); opacity: 0; }
    }

    .content-wrapper {
      position: relative;
      z-index: 1;
      padding: 0 5%;
    }

    /* --- Hero Section --- */
    .hero-section {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      min-height: 100vh;
      padding: 2rem;
    }

    .hero-title {
      font-family: 'Orbitron', sans-serif;
      font-size: clamp(2.5rem, 8vw, 6rem);
      margin: 0;
      letter-spacing: 4px;
      color: #fff;
      text-shadow: 0 0 10px var(--primary-glow), 0 0 20px var(--primary-glow), 0 0 40px var(--secondary-glow);
      animation: flicker 3s infinite alternate;
    }

    @keyframes flicker {
      0%, 18%, 22%, 25%, 53%, 57%, 100% {
        text-shadow:
          0 0 4px #fff,
          0 0 10px var(--primary-glow),
          0 0 20px var(--primary-glow),
          0 0 40px var(--primary-glow),
          0 0 80px var(--secondary-glow),
          0 0 120px var(--secondary-glow);
      }
      20%, 24%, 55% { text-shadow: none; }
    }

    .hero-subtitle {
      font-size: clamp(1rem, 3vw, 1.5rem);
      font-weight: 300;
      margin: 1.5rem 0;
      max-width: 800px;
      line-height: 1.6;
      opacity: 0.9;
    }

    .cta-button {
      font-family: 'Orbitron', sans-serif;
      background: transparent;
      border: 2px solid var(--primary-glow);
      color: var(--primary-glow);
      padding: 12px 30px;
      font-size: 1.1rem;
      text-transform: uppercase;
      letter-spacing: 2px;
      cursor: pointer;
      text-decoration: none;
      box-shadow: 0 0 10px var(--primary-glow);
      transition: all 0.3s ease-in-out;
    }

    .cta-button:hover {
      background: var(--primary-glow);
      color: var(--background-dark);
      box-shadow: 0 0 20px var(--primary-glow), 0 0 30px var(--primary-glow);
    }

    /* --- Features Section --- */
    .features-section {
      padding: 100px 0;
      text-align: center;
    }
    
    .section-title {
      font-family: 'Orbitron', sans-serif;
      font-size: 2.5rem;
      margin-bottom: 60px;
      color: #fff;
      text-shadow: 0 0 5px var(--primary-glow);
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
    }

    .feature-card {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      padding: 30px;
      backdrop-filter: blur(10px);
      border-radius: 8px;
      transition: all 0.4s ease;
      text-align: left;
    }

    .feature-card:hover {
      transform: translateY(-10px);
      border-color: var(--primary-glow);
      box-shadow: 0 0 20px rgba(0, 221, 255, 0.4);
    }
    
    .feature-icon {
      font-size: 2.5rem;
      color: var(--primary-glow);
      margin-bottom: 20px;
    }

    .feature-card h3 {
      font-family: 'Orbitron', sans-serif;
      font-size: 1.5rem;
      margin-bottom: 15px;
      color: #fff;
    }

    .feature-card p {
      font-size: 1rem;
      line-height: 1.6;
      opacity: 0.8;
    }
  `;

  // Generate random particles for the background
  const particles = Array.from({ length: 50 }).map((_, i) => {
    const style = {
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 3}px`,
      height: `${Math.random() * 3}px`,
      animationDelay: `${Math.random() * 25}s`,
      animationDuration: `${10 + Math.random() * 15}s`,
    };
    return <div key={i} className="particle" style={style}></div>;
  });

  return (
    <>
      <style>{futuristicStyles}</style>
      <div className="homepage-container">
        <div className="background-animation">{particles}</div>
        <div className="content-wrapper">
          <header className="hero-section">
            <h1 className="hero-title">AETHERIUM</h1>
            <p className="hero-subtitle">
              Transcend the mundane. Interface with a curated stream of
              consciousness, powered by decentralized AI and quantum-encrypted
              networks. Your evolution begins now.
            </p>
            <Link to="/pricing" className="cta-button">
              Initiate Sync
            </Link>
          </header>

          <main className="features-section">
            <h2 className="section-title">Deconstruct The Protocol</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">✧</div>
                <h3>AI-Curated Content</h3>
                <p>
                  Our sentient algorithms analyze zetabytes of data to deliver
                  content streams perfectly synchronized with your neural
                  frequencies.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">✇</div>
                <h3>Tiered Access Nodes</h3>
                <p>
                  From free-roam data wells to the premium sanctum of deep
                  knowledge, choose the access level that defines your digital
                  existence.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">⌬</div>
                <h3>Quantum-Locked Security</h3>
                <p>
                  Your identity and data are secured via quantum entanglement
                  protocols, making them impervious to digital intrusion or decay.
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default HomePage;