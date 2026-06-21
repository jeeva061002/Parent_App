import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send, Mic, Bot, Sparkles, User, FileText, X } from 'lucide-react';
import axios from 'axios';
import './SmartAI.css';

export default function SmartAI({ user, studentId, onBack }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "Vanakkam! I am your Smart AI Assistant. I can help you with your child's attendance, marks, homework, or explain school subjects in Tamil, English, or Tanglish. How can I help you today?",
      language: "English"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle Speech Recognition (Web Speech API)
  const startListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Speech recognition is not supported in this browser. Please use Chrome.");
      return;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN'; // Fallback to Indian English, can also use ta-IN
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:4000/api/v1/ai/chat', {
        message: userMessage.text,
        student_id: studentId,
        language: "English"
      });

      const aiMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        text: response.data.response,
        context_used: response.data.context_used,
        detected_language: response.data.detected_language
      };

      setMessages((prev) => [...prev, aiMessage]);

      // TTS implementation
      const utterance = new SpeechSynthesisUtterance(aiMessage.text);
      if(aiMessage.detected_language === 'Tamil') {
          // If browser has a tamil voice, try to use it
          const voices = window.speechSynthesis.getVoices();
          const tamilVoice = voices.find(v => v.lang.includes('ta'));
          if(tamilVoice) utterance.voice = tamilVoice;
      }
      window.speechSynthesis.speak(utterance);

    } catch (error) {
      console.error("Error communicating with AI:", error);
      setMessages((prev) => [...prev, {
        id: Date.now() + 1,
        sender: 'ai',
        text: "Sorry, I am having trouble connecting to the brain center right now. Please try again later."
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="ai-screen slide-in">
      <div className="ai-header">
        <button className="ai-back-btn" onClick={onBack}>
          <ArrowLeft size={20} />
        </button>
        <div className="ai-header-title">
          <Bot size={24} className="ai-bot-icon" />
          <div className="ai-header-info">
            <h2>Smart AI</h2>
            <span className="ai-status">● Online</span>
          </div>
        </div>
      </div>

      <div className="ai-chat-container">
        <div className="ai-welcome-banner">
          <Sparkles size={24} className="banner-icon" />
          <p>Powered by Advanced School AI</p>
        </div>

        {messages.map((msg) => (
          <div key={msg.id} className={`ai-message-wrapper ${msg.sender === 'user' ? 'user' : 'ai'}`}>
            {msg.sender === 'ai' && (
              <div className="ai-avatar">
                <Bot size={16} />
              </div>
            )}
            <div className={`ai-message-bubble ${msg.sender === 'user' ? 'user-bubble' : 'ai-bubble'}`}>
              <p>{msg.text}</p>
              {msg.context_used && (
                <div className="ai-context-badge">
                  <FileText size={10} />
                  <span>Verified with DB Records</span>
                </div>
              )}
            </div>
            {msg.sender === 'user' && (
              <div className="user-avatar">
                <User size={16} />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="ai-message-wrapper ai">
            <div className="ai-avatar"><Bot size={16} /></div>
            <div className="ai-message-bubble ai-bubble typing-indicator">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="ai-input-area">
        <button 
          className={`mic-button ${isListening ? 'listening' : ''}`}
          onClick={startListening}
        >
          <Mic size={20} />
        </button>
        <input 
          type="text" 
          placeholder="Ask about marks, attendance, or subjects..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button className="send-button" onClick={handleSend} disabled={!input.trim()}>
          <Send size={20} />
        </button>
      </div>
    </div>
  );
}
