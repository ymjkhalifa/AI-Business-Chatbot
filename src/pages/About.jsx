import Navbar from "../components/Navbar";
import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";
import AboutImage from "../assets/about.jpg";
import {
  FaBullseye,
  FaRocket,
  FaLightbulb,
  FaHandshake,
  FaBolt,
  FaUsers,
} from "react-icons/fa";

import "../css/about.css";

import { FaBuilding } from "react-icons/fa";

const About = () => {
  return (
    <>
      <Navbar />

      <section className="about-hero">
        <div className="about-container">

          <div className="about-left">

            <div className="about-badge">
              <FaBuilding />
              <span>About Swift AI</span>
            </div>

            <SectionTitle
              align="left"
              title="Empowering Real Estate Businesses with Intelligent AI Solutions"
              description="Swift AI develops intelligent customer support solutions designed to help real estate companies automate customer inquiries, improve customer engagement, and provide instant assistance through AI-powered conversations."
            />

            <div className="about-buttons">
             <Button
    text="Learn More"
    link="#our-story"
/>
             <Button
    text="Contact Us"
    variant="secondary"
    link="/contact"
/>
            </div>

          </div>

          <div className="about-right">

            <img
               src={AboutImage}
               alt="Real Estate Agent Handing Over Keys"
            />

          </div>

        </div>
      </section>
  <section id="our-story" className="our-story">

    <div className="story-container">

        <div className="story-header">

            <span className="story-tag">
                OUR STORY
            </span>

            <h2>
                Building Smarter Customer Experiences for Real Estate
            </h2>

        </div>

        <div className="story-body">

            <p>
                Swift AI was developed to address the growing demand for intelligent customer support within the real estate industry. Traditional customer service often struggles with delayed responses, limited availability, and the challenge of managing multiple customer enquiries simultaneously.
            </p>

            <p>
                By integrating Artificial Intelligence with modern web technologies, Swift AI enables real estate businesses to provide instant responses, assist customers with property enquiries, schedule viewings, and deliver reliable support at any time of the day. The platform improves customer engagement while allowing businesses to focus on providing exceptional real estate services.
            </p>

        </div>

    </div>

</section>
<section className="mission-section">

    <div className="mission-header">

        <span className="story-tag">
            OUR PURPOSE
        </span>

        <h2>
            Mission & Vision
        </h2>

    </div>

    <div className="mission-grid">
<div className="mission-card">

    <div className="mission-icon">

        <FaBullseye />

    </div>

    <h3>Our Mission</h3>

    <p>
        To empower real estate businesses with intelligent AI solutions that provide fast, reliable, and personalized customer support while improving operational efficiency and customer satisfaction.
    </p>

</div>

        <div className="mission-card">

    <div className="mission-icon">

        <FaRocket />

    </div>

    <h3>Our Vision</h3>

    <p>
        To become a trusted AI-powered platform that transforms customer engagement in the real estate industry through innovation, automation, and exceptional digital experiences.
    </p>

</div>

    </div>

</section>
<section className="values-section">

    <div className="values-header">

        <span className="story-tag">
            CORE VALUES
        </span>

        <h2>
            The Principles That Drive Swift AI
        </h2>

        <p>
            Everything we build is guided by a commitment to innovation,
            trust, efficiency, and delivering exceptional customer experiences.
        </p>

    </div>

    <div className="values-grid">

        <div className="value-card">

            <div className="value-icon">
                <FaLightbulb />
            </div>

            <h3>Innovation</h3>

            <p>
                We embrace Artificial Intelligence and modern technologies to create smarter solutions for the real estate industry.
            </p>

        </div>

        <div className="value-card">

            <div className="value-icon">
                <FaHandshake />
            </div>

            <h3>Trust</h3>

            <p>
                We deliver reliable and transparent AI solutions that businesses and customers can confidently depend on.
            </p>

        </div>

        <div className="value-card">

            <div className="value-icon">
                <FaBolt />
            </div>

            <h3>Efficiency</h3>

            <p>
                We simplify customer interactions through automation, reducing response times and improving productivity.
            </p>

        </div>

        <div className="value-card">

            <div className="value-icon">
                <FaUsers />
            </div>

            <h3>Customer Focus</h3>

            <p>
                Every feature is designed to improve customer satisfaction and strengthen relationships between businesses and clients.
            </p>

        </div>

    </div>

</section>

      
    </>
  );
};

export default About;