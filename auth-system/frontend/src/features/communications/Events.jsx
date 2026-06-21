import React, { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import axios from 'axios';
import './communications.css';

const Events = ({ onBack }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get('http://localhost:4000/api/v1/communications/events');
      setEvents(response.data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="list-container">
      <header className="comm-header">
        <button onClick={onBack} className="back-btn"><ArrowLeft size={24} /></button>
        <h2>Events Notification</h2>
      </header>

      <div className="list-content">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '20px' }}>Loading...</div>
        ) : events.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '20px' }}>No events available.</div>
        ) : (
          events.map(item => (
            <div key={item.id} className="list-card">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ color: '#ec4899', marginTop: '2px' }}><Calendar size={20} /></div>
                <div style={{ flex: 1 }}>
                  <h3 className="list-card-title">{item.title}</h3>
                  <p className="list-card-desc">{item.description}</p>
                  <div className="list-card-meta">
                    <span style={{ color: '#ec4899', fontWeight: '500' }}>{new Date(item.event_date).toLocaleDateString()} at {new Date(item.event_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {item.location && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={14} /> {item.location}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Events;
