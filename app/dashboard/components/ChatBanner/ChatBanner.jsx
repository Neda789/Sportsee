"use client";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import "./ChatBanner.css";

const ChatBanner = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [userMessage, setUserMessage] = useState("");
  const [messages, setMessages] = useState([]); // Historique des messages
  const [isModalOpen, setIsModalOpen] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll vers le bas quand un message arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const suggestions = [
    "Comment améliorer mon endurance ?",
    "Que penses-tu de ma récupération ?",
    "Donne-moi un conseil pour ma séance de demain."
  ];

  const handleSendMessage = async (text) => {
    const messageToSend = text || userMessage;
    if (!messageToSend) return;

    const newMessages = [...messages, { role: "user", content: messageToSend }];
    setMessages(newMessages);
    setUserMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messageToSend , }),
      });

      const data = await response.json();
      if (data.message) {
        setMessages([...newMessages, { role: "ai", content: data.message }]);
      }
    } catch (error) {
      console.error("Erreur:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-banner-container">
      <div className="chat-banner-left">
        <Image src="/images/IconeAI.png" alt="AI" width={24} height={24} />
        <span className="chat-banner-text">
          Posez vos questions sur votre programme, vos performances ou vos objectifs.
        </span>
      </div>

      <button className="chat-button" onClick={() => setIsModalOpen(true)}>
        Lancer une conversation
      </button>

      {isModalOpen && (
        <div className="chat-modal-overlay">
          <div className="chat-modal-container">
            {/* Header Modale */}
            <div className="chat-modal-header">
              <button className="close-modal-btn" onClick={() => setIsModalOpen(false)}>
                Fermer ✕
              </button>
            </div>

            {/* Zone de contenu central */}
            <div className="chat-content">
              {messages.length === 0 ? (
                <div className="empty-chat-state">
                  <h1>Posez vos questions sur votre programme,<br/>vos performances ou vos objectifs.</h1>
                </div>
              ) : (
                <div className="messages-list">
                  {messages.map((msg, index) => (
                    <div key={index} className={`message-wrapper ${msg.role}`}>
                      {msg.role === 'ai' && <div className="ai-avatar">AI</div>}
                      <div className="message-bubble">
                        {msg.content}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="message-wrapper ai">
                      <div className="ai-avatar animate-pulse">AI</div>
                      <div className="message-bubble loading">...</div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Zone de saisie et suggestions */}
            <div className="chat-footer">
              <div className="input-box-wrapper">
                <input
                  type="text"
                  placeholder="Comment puis-je vous aider ?"
                  value={userMessage}
                  onChange={(e) => setUserMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button className="send-btn" onClick={() => handleSendMessage()} disabled={isLoading}>
                  ↑
                </button>
              </div>
              <div className="suggestions-container">
                {suggestions.map((sug, i) => (
                  <button key={i} className="suggestion-chip" onClick={() => handleSendMessage(sug)}>
                    {sug}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBanner;