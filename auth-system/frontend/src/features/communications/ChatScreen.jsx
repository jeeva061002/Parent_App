import React, { useState, useEffect } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import axios from 'axios';
import './communications.css';

const ChatScreen = ({ chatType, onBack }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  
  const title = chatType === 'TEACHER' ? 'Chat with Teacher' : 'Chat with Admin';

  useEffect(() => {
    fetchMessages();
  }, [chatType]);

  const fetchMessages = async () => {
    try {
      const response = await axios.get(`http://localhost:4000/api/v1/communications/chat/${chatType}`);
      setMessages(response.data);
    } catch (error) {
      console.error("Error fetching messages:", error);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    try {
      const response = await axios.post('http://localhost:4000/api/v1/communications/chat', {
        message: input,
        chat_type: chatType
      });
      setMessages([...messages, response.data]);
      setInput('');
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <div className="chat-container">
      <header className="comm-header">
        <button onClick={onBack} className="back-btn"><ArrowLeft size={24} /></button>
        <h2>{title}</h2>
      </header>

      <div className="chat-messages">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '20px' }}>Loading...</div>
        ) : messages.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '20px' }}>No messages yet.</div>
        ) : (
          messages.map(msg => (
            <div key={msg.id} className={`chat-bubble ${msg.sender_type === 'PARENT' ? 'sent' : 'received'}`}>
              <div>{msg.message}</div>
              <span className="chat-time">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          ))
        )}
      </div>

      <div className="chat-input-area">
        <input 
          type="text" 
          className="chat-input" 
          placeholder="Type a message..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
        />
        <button className="chat-send-btn" onClick={sendMessage}>
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default ChatScreen;
