import React from 'react';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  const destinations = [
    { 
      title: "Alpine Peaks", 
      price: "$1,200", 
      img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000" 
    },
    { 
      title: "Tropical Oasis", 
      price: "$850", 
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000" 
    },
    { 
      title: "Desert Sands", 
      price: "$990", 
      img: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=1000" 
    }
  ];

  return (
    <div className="App">
      <Navbar />

      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Explore the <span className="highlight">Unseen</span></h1>
          <p>Discover breathtaking destinations and create memories that last a lifetime.</p>
          <div className="hero-btns">
            <button className="btn-filled">Start Exploring</button>
            <button className="btn-outline">Watch Video</button>
          </div>
        </div>
      </section>

      <section id="destinations" className="main-section">
        <div className="section-header">
          <h2>Popular Destinations</h2>
          <p>Hand-picked locations just for you.</p>
        </div>

        <div className="grid">
          {destinations.map((item, index) => (
            <div key={index} className="destination-card">
              <div 
                className="card-image" 
                style={{ backgroundImage: `url(${item.img})` }}
              ></div>
              <div className="card-info">
                <h3>{item.title}</h3>
                <p>Starting at {item.price}</p>
                <button className="card-btn">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* --- PACKAGES SECTION --- */}
<section id="packages" className="section packages-bg">
  <div className="container">
    <h2>Special Packages</h2>
    <div className="product-grid">
      <div className="card">
        <div 
          className="package-image" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=600&auto=format&fit=crop')" }}
        ></div>
        <h3>Weekend Vibe Kit</h3>
        <p className="price">$49.99</p>
        <button className="card-btn">View Package</button>
      </div>
      <div className="card">
        <div 
          className="package-image" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&auto=format&fit=crop')" }}
        ></div>
        <h3>Home Office Bundle</h3>
        <p className="price">$89.99</p>
        <button className="card-btn">View Package</button>
      </div>
    </div>
  </div>
</section>

{/* --- CONTACT SECTION --- */}
<section id="contact" className="section">
  <div className="container">
    <h2>Get In Touch</h2>
    <form className="contact-form">
      <input type="text" placeholder="Name" required />
      <input type="email" placeholder="Email" required />
      <textarea placeholder="Your Message" rows="5"></textarea>
      <button type="submit" className="cta-main">Send Vibe</button>
    </form>
  </div>
</section>

      <footer className="footer">
        <p>&copy; 2026 Adventure Co. Built for Internship Task 01.</p>
      </footer>
    </div>
  );
}

export default App;