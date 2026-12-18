import Navbar from "../components/Navbar";
import "../css/home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            AI-Powered Business Assistant
          </span>

          <h2>
            Smarter Property Enquiries. Powered by AI.
          </h2>

          <p>
          Help customers discover properties, get instant answers to their enquiries, and find the right home with an AI-powered real estate assistant.
          </p>

          <div className="hero-buttons">

    <Link to="/register" className="primary-btn">
        Get Started
    </Link>

    <Link to="/chatbot" className="secondary-btn">
        Try Demo
    </Link>

</div>

          <div className="hero-stats">

            <div>
              <h3>95%</h3>
              <span>Customer Satisfaction</span>
            </div>

            <div>
              <h3>24/7</h3>
              <span>Availability</span>
            </div>

            <div>
              <h3>10K+</h3>
              <span>Interactions</span>
            </div>

          </div>

        </div>

    <div className="hero-image">

  <div className="image-card">

    <div className="chat-header">

      <div className="chat-status"></div>

      <span>Swift AI Assistant</span>

    </div>

    <div className="chat-preview">

      <div className="chat-bubble ai">

       Hello 👋 How can I help you find the right property today?

      </div>

      <div className="chat-bubble user">

       I'd like to know about available properties.

      </div>

      <div className="chat-bubble ai">

       Sure! I can help you find available properties by location, type, price, bedrooms, and other details.

      </div>

    </div>

  </div>

</div>

      </section>
      <section className="features">

  <div className="section-title">

    <span>Why Choose Swift AI</span>

    <h2>
      Built For Modern Businesses
    </h2>

  </div>

  <div className="feature-grid">

    <div className="feature-card">

      <div className="feature-icon">
        ⚡
      </div>

      <h3>Instant Responses</h3>

      <p>
        Deliver fast and accurate answers
        to customer inquiries 24/7.
      </p>

    </div>

    <div className="feature-card">

      <div className="feature-icon">
        🧠
      </div>

      <h3>AI Intelligence</h3>

      <p>
        Understand customer questions
        using advanced AI technology.
      </p>

    </div>

    <div className="feature-card">

      <div className="feature-icon">
        📈
      </div>

      <h3>Business Growth</h3>

      <p>
        Improve engagement and increase
        customer satisfaction.
      </p>

    </div>

  </div>

</section>
<section className="stats-section">

  <div className="stat-box">

    <h2>500+</h2>

    <p>
      Businesses Assisted
    </p>

  </div>

  <div className="stat-box">

    <h2>95%</h2>

    <p>
      Customer Satisfaction
    </p>

  </div>

  <div className="stat-box">

    <h2>24/7</h2>

    <p>
      AI Availability
    </p>

  </div>

  <div className="stat-box">

    <h2>10K+</h2>

    <p>
      Daily Interactions
    </p>

  </div>

</section>

    </>
  );
}

export default Home;