import "../css/chatbot.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { IoArrowUp } from "react-icons/io5";
import ReactMarkdown from "react-markdown";
import {
  FaHome,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaUserTie,
} from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
 const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Chatbot = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId] = useState(() => crypto.randomUUID());


  const bottomRef = useRef(null);
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
        handleSend();
    }
};
  const getAIResponse = (userInput) => {
    

    const input = userInput.toLowerCase();

    if (
        input.includes("hello") ||
        input.includes("hi") ||
        input.includes("hey")
    ) {
        return "Hello! 👋 Welcome to Swift AI. How can I help you find your ideal property today?";
    }

    if (
        input.includes("property") ||
        input.includes("house") ||
        input.includes("apartment")
    ) {
        return "🏠 Sure! I can help you find available properties. Which city or area are you interested in?";
    }

    if (
        input.includes("price") ||
        input.includes("budget") ||
        input.includes("cost")
    ) {
        return "💰 What's your budget? I'll recommend properties that match your price range.";
    }

    if (
        input.includes("agent")
    ) {
        return "👨‍💼 No problem! I can connect you with one of our verified real estate agents.";
    }

    if (
        input.includes("viewing") ||
        input.includes("appointment")
    ) {
        return "📅 I'd be happy to help schedule a property viewing. What day works best for you?";
    }

    return "I'm still learning 😊. Once the real AI is connected, I'll be able to answer much more complex questions.";
};
 const handleSend = async () => {
    if (!message.trim()) return;

    const currentMessage = message;

    const userMessage = {
        sender: "user",
        type: "text",
        content: currentMessage,
    };

    setMessages((prev) => [...prev, userMessage]);

    setMessage("");
    setIsTyping(true);

    try {
        const response = await fetch(`${API_URL}/api/chat`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
           body: JSON.stringify({
    message: currentMessage,
    sessionId: sessionId,
}),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Failed to get AI response");
        }

        const aiReply = {
            sender: "ai",
            type: "text",
            content: data.reply,
        };

        setMessages((prev) => [...prev, aiReply]);

    } catch (error) {

        console.error("Chat error:", error);

        const errorMessage = {
            sender: "ai",
            type: "text",
            content: "Sorry, I couldn't connect to Swift AI right now. Please try again.",
        };

        setMessages((prev) => [...prev, errorMessage]);

    } finally {
        setIsTyping(false);
    }
};


useEffect(() => {

    bottomRef.current?.scrollIntoView({
        behavior: "smooth",
    });

}, [messages, isTyping]);
  return (
     <>
     <Navbar />
    <main className="chatbot-page">
      

    {messages.length === 0 && (

<section className="chatbot-hero">

        <div className="hero-logo">
          SW
        </div>

        <h1>What can I help you with today?</h1>
        <p className="hero-subtitle">
  Your AI-powered real estate assistant
</p>

        <div className="suggestion-chips">

          <button
    className="chip"
    onClick={() =>
        setMessage("Show me available properties in Abuja.")
    }
>
    <FaHome />
    Find Properties
</button>

<button
    className="chip"
    onClick={() =>
        setMessage("I'd like to schedule a property viewing.")
    }
>
    <FaCalendarAlt />
    Book Viewing
</button>

<button
    className="chip"
    onClick={() =>
        setMessage("Show me properties within my budget.")
    }
>
    <FaMoneyBillWave />
    Property Prices
</button>

<button
    className="chip"
    onClick={() =>
        setMessage("I'd like to speak with a real estate agent.")
    }
>
    <FaUserTie />
    Contact Agent
</button>

        </div>

      </section>
      )}

    
      <section className="chat-window">

    {messages.map((msg, index) => (

        <div
            key={index}
            className={`message ${msg.sender}`}
        >

        <ReactMarkdown>{msg.content}</ReactMarkdown>

        </div>

    ))}
     {isTyping && (

        <div className="typing">

            <span></span>
            <span></span>
            <span></span>

        </div>

    )}
    <div ref={bottomRef}></div>

</section>
     
      <section className="chat-input-container">
<input
    type="text"
    placeholder="Ask Swift AI anything..."
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    onKeyDown={handleKeyDown}
/>

<button onClick={handleSend}>
    <IoArrowUp />
</button>

      </section>

    </main>
     <Footer />
    </>
    
  );
  };


export default Chatbot;