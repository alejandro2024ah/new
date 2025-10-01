import React from 'react';

const App = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: 0, padding: 0 }}>
      {/* Hero Section */}
      <section style={{ textAlign: 'center', padding: '50px', background: '#4CAF50', color: 'white' }}>
        <h1>Welcome to OWLmΔrk</h1>
        <p>Your partner in marketing success</p>
        <img src="https://source.unsplash.com/featured/?marketing" alt="Hero" style={{ width: '100%', height: 'auto' }} />
      </section>

      {/* About Section */}
      <section style={{ padding: '20px', background: '#f4f4f4' }}>
        <h2>About Us</h2>
        <p>OWLmΔrk is a leading marketing company that delivers innovative marketing solutions.</p>
      </section>

      {/* Services Section */}
      <section style={{ padding: '20px' }}>
        <h2>Our Services</h2>
        <ul>
          <li>Digital Marketing</li>
          <li>SEO Optimization</li>
          <li>Content Creation</li>
          <li>Social Media Management</li>
        </ul>
      </section>

      {/* Gallery Section */}
      <section style={{ padding: '20px', background: '#f4f4f4' }}>
        <h2>Gallery</h2>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
          <img src="https://source.unsplash.com/200x200/?business" alt="Gallery" style={{ margin: '10px' }} />
          <img src="https://source.unsplash.com/200x200/?advertising" alt="Gallery" style={{ margin: '10px' }} />
          <img src="https://source.unsplash.com/200x200/?strategy" alt="Gallery" style={{ margin: '10px' }} />
          <img src="https://source.unsplash.com/200x200/?campaign" alt="Gallery" style={{ margin: '10px' }} />
        </div>
      </section>

      {/* Contact Us Section */}
      <section style={{ padding: '20px' }}>
        <h2>Contact Us</h2>
        <form>
          <div>
            <label>Name:</label>
            <input type="text" style={{ display: 'block', margin: '10px 0', width: '100%' }} />
          </div>
          <div>
            <label>Email:</label>
            <input type="email" style={{ display: 'block', margin: '10px 0', width: '100%' }} />
          </div>
          <div>
            <label>Message:</label>
            <textarea style={{ display: 'block', margin: '10px 0', width: '100%' }}></textarea>
          </div>
          <button type="submit" style={{ padding: '10px 15px', background: '#4CAF50', color: 'white', border: 'none' }}>
            Send
          </button>
        </form>
      </section>
    </div>
  );
};

export default App;