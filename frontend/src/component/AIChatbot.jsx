
import React, { useState } from "react";
import API from "../services/api";
import "./AIChatbot.css";

function AIChatbot() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([
        {
            sender: "ai",
            text: "Hello! 👋 I'm TaskFlow AI. Ask me anything about your tasks or productivity!"
        }
    ]);
    const [loading, setLoading] = useState(false);

    const sendMessage = async () => {
        if (!message.trim() || loading) return;

        const userMessage = message.trim();

        setMessages(prev => [
            ...prev,
            { sender: "user", text: userMessage }
        ]);

        setMessage("");
        setLoading(true);

        try {
            const response = await API.post("/chatbot", {
                message: userMessage
            });

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: response.data.answer
                }
            ]);
        } catch (error) {
            console.error("Chatbot Error:", error);

            const errorMessage =
                error.response?.data?.message ||
                "Unable to connect to AI. Please try again.";

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: errorMessage
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="ai-chatbot">
            <div className="chat-header">
                <div>
                    <h2>🤖 TaskFlow AI Assistant</h2>
                    <p>Your personal productivity assistant</p>
                </div>
                <span className="online-status">● Online</span>
            </div>

            <div className="chat-messages">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`message ${msg.sender}`}
                    >
                        <div className="message-bubble">
                            {msg.text}
                        </div>
                    </div>
                ))}

                {loading && (
                    <div className="message ai">
                        <div className="message-bubble">
                            AI is thinking...
                        </div>
                    </div>
                )}
            </div>

            <div className="chat-input">
                <input
                    type="text"
                    placeholder="Ask TaskFlow AI anything..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") sendMessage();
                    }}
                    disabled={loading}
                />

                <button
                    onClick={sendMessage}
                    disabled={loading || !message.trim()}
                >
                    Send
                </button>
            </div>
        </div>
    );
}

export default AIChatbot;
