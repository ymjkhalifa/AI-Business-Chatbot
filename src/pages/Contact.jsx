import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../css/contact.css";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.message) {
            setStatus("Please fill in all fields.");
            return;
        }

        const subject = encodeURIComponent(
            "Swift AI Customer Enquiry"
        );

        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );

        window.location.href =
            `mailto:swiftai@example.com?subject=${subject}&body=${body}`;

        setStatus("Your enquiry is ready to be sent.");
    };

    return (
        <>
            <Navbar />

            <main className="contact-page">

                <section className="contact-hero">
                    <span>GET IN TOUCH</span>

                    <h1>
                        How Can We Help Your Business?
                    </h1>

                    <p>
                        Have a question about Swift AI or our
                        real estate solutions? Send us a message
                        and our team will be happy to assist you.
                    </p>
                </section>

                <section className="contact-container">

                    <div className="contact-info">

                        <h2>Contact Swift AI</h2>

                        <p>
                            We're here to help businesses improve
                            customer communication through
                            intelligent AI solutions.
                        </p>

                        <div className="contact-item">
                            <strong>Email</strong>
                            <span>swiftai@example.com</span>
                        </div>

                        <div className="contact-item">
                            <strong>Phone</strong>
                            <span>+234 800 000 0000</span>
                        </div>

                        <div className="contact-item">
                            <strong>Location</strong>
                            <span>Kano, Nigeria</span>
                        </div>

                    </div>

                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >

                        <label>Name</label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                        />

                        <label>Email</label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                        />

                        <label>Message</label>

                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="How can we help?"
                            rows="6"
                        />

                        <button type="submit">
                            Send Message
                        </button>

                        {status && (
                            <p className="contact-status">
                                {status}
                            </p>
                        )}

                    </form>

                </section>

            </main>

            <Footer />
        </>
    );
}

export default Contact;