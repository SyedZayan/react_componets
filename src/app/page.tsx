import Head from 'next/head';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to My  Website</h1>
          <p>Your one-stop solution for all things amazing!</p>
          <button className="cta-button">Get Started</button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="feature-cards">
          <div className="card">
            <h3>Feature One</h3>
            <p>We offer the best service in the industry.</p>
          </div>
          <div className="card">
            <h3>Feature Two</h3>
            <p>Our team is highly skilled and experienced.</p>
          </div>
          <div className="card">
            <h3>Feature Three</h3>
            <p>We provide 24/7 support for all our clients.</p>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="cta">
        <h2>Ready to Get Started?</h2>
        <p>Join us today and experience the difference.</p>
        <button className="cta-button">Sign Up Now</button>
      </section>
    </div>
  );
}