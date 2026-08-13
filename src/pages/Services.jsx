import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Button from "../components/Button";
import "../css/services.css";
import property from "../assets/property.jpg";
import appointment from "../assets/appointment.jpg";
import support from "../assets/support.jpg";
import lead from "../assets/lead.jpg";
import recommendation from "../assets/recommendation.jpg";
import analytics from "../assets/analytics.jpg";
import { Link } from "react-router-dom";

const services = [
  {
    id: 1,
    title: "Property Enquiries",
    description:
      "Instantly answer customer questions about property prices, availability, locations and features.",
    image: property,
  },
  {
    id: 2,
    title: "Appointment Scheduling",
    description:
      "Allow customers to book property inspections quickly through the AI assistant.",
    image: appointment,
  },
  {
    id: 3,
    title: "24/7 AI Support",
    description:
      "Provide intelligent customer support at any time of the day without delays.",
    image: support,
  },
  {
    id: 4,
    title: "Lead Qualification",
    description:
      "Identify serious buyers and automatically qualify leads before assigning them to an agent.",
    image: lead,
  },
  {
    id: 5,
    title: "Property Recommendations",
    description:
      "Recommend suitable properties based on customer preferences and budget.",
    image: recommendation,
  },
  {
    id: 6,
    title: "Customer Insights",
    description:
      "Understand customer behaviour and improve business decisions with AI-powered insights.",
    image: analytics,
  },
];

function Services() {
  return (
    <>
      <Navbar />

      

      <section className="services-hero">

    <div className="services-heading">

        <span className="section-tag">

            OUR SERVICES

        </span>

        <h1>

            AI Solutions Built For Modern Real Estate Businesses

        </h1>

        <p>

            Swift AI helps real estate companies automate customer interactions,
            generate qualified leads, schedule appointments, and provide
            intelligent support 24/7.

        </p>

    </div>

</section>
<section className="services-grid">

    {services.map((service) => (

        <div className="service-card" key={service.id}>

            <div className="service-image">

                <img
                     src={service.image}
    alt={service.title}
                />

            </div>

            <div className="service-content">

    <span className="service-tag">

        AI SERVICE

    </span>

    <h3>{service.title}</h3>

                <p>{service.description}</p>

               <Link to="/chatbot" className="learn-more">
    Explore Service →
</Link>

            </div>

        </div>

    ))}

</section>
<section className="why-choose">
    <div className="why-header">
        <span>WHY CHOOSE SWIFT AI</span>

        <h2>Built for Modern Real Estate Businesses</h2>

        <p>
            Swift AI helps real estate companies automate customer interactions,
            improve response times, qualify leads, and deliver exceptional
            customer experiences—all from one intelligent platform.
        </p>
    </div>

    <div className="why-grid">

        <div className="why-card">
            <div className="why-icon">⚡</div>

            <h3>Instant Responses</h3>

            <p>
                Respond to customer enquiries within seconds and never miss
                another opportunity.
            </p>
        </div>

        <div className="why-card">
            <div className="why-icon">📈</div>

            <h3>Increase Sales</h3>

            <p>
                Convert more visitors into qualified leads using intelligent
                AI conversations.
            </p>
        </div>

        <div className="why-card">
            <div className="why-icon">🕒</div>

            <h3>24/7 Availability</h3>

            <p>
                Keep your business running around the clock, even outside
                working hours.
            </p>
        </div>

        <div className="why-card">
            <div className="why-icon">🔒</div>

            <h3>Secure & Reliable</h3>

            <p>
                Built with modern technologies to keep customer data safe and
                business operations reliable.
            </p>
        </div>

    </div>
</section>
<section className="services-cta">

    <div className="cta-box">

        <h2>
            Ready to Transform Your Real Estate Business?
        </h2>

        <p>
            Join businesses using Swift AI to automate customer support,
            qualify leads, schedule appointments, and deliver exceptional
            customer experiences.
        </p>

        <Button
            text="Launch Chatbot"
            link="/chatbot"
        />

    </div>

</section>

      <Footer />
    </>
  );
}

export default Services;