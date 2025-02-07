import Head from 'next/head';
export default function About() {
  return (
    <div>
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About Us</h1>
          <p>We are a team of passionate individuals dedicated to creating amazing experiences.</p>
        </div>
      </section>
<section className="mission">
        <h2>Our Mission</h2>
        <p>
          Our mission is to provide innovative solutions that make a difference in the world.
          We believe in creativity, collaboration, and continuous improvement.
        </p>
      </section>
      <section className="team">
        <h2>Meet Our Team</h2>
        <div className="team-members">
          <div className="team-member">
            <img src="/team1.jpg" alt="Team Member 1" />
            <h3>John Doe</h3>
            <p>CEO & Founder</p>
          </div>
          <div className="team-member">
            <img src="/team2.jpg" alt="Team Member 2" />
            <h3>Jane Smith</h3>
            <p>Lead Designer</p>
          </div>
          <div className="team-member">
            <img src="/team3.jpg" alt="Team Member 3" />
            <h3>Mike Johnson</h3>
            <p>Lead Developer</p>
          </div>
        </div>
      </section>

    </div>
  );
}