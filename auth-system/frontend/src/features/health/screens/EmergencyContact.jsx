import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, Phone, Plus } from 'lucide-react';
import '../styles/Health.css';

export default function EmergencyContact({ onBack }) {
  const { data, status } = useSelector((state) => state.health);

  if (status !== 'succeeded' || !data) {
    return <div className="health-page slide-in">Loading...</div>;
  }

  const { emergencyContacts } = data;
  const primaryContact = emergencyContacts.find(c => c.isPrimary);
  const otherContacts = emergencyContacts.filter(c => !c.isPrimary);

  return (
    <div className="health-page slide-in">
      <div className="health-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <div className="header-title">Emergency Contact</div>
        <div style={{ width: 40 }} />
      </div>

      <div className="contact-card" style={{ border: '1px solid #fbcfe8' }}>
        <div className="contact-avatar">
          {primaryContact.name.charAt(0)}
        </div>
        <div className="contact-info">
          <div className="contact-relation" style={{ color: '#ec4899', fontSize: '12px', fontWeight: '600' }}>Primary Contact</div>
          <h3 className="contact-name">{primaryContact.name}</h3>
          <div className="contact-relation">{primaryContact.relation}</div>
          <div className="contact-phone" style={{ fontWeight: '600' }}>{primaryContact.phone}</div>
        </div>
        <button className="contact-call-btn" style={{ background: '#ec4899', color: 'white' }}>
          <Phone size={20} />
        </button>
      </div>

      <div className="section-label">Other Contacts</div>

      {otherContacts.map((contact, idx) => (
        <div className="contact-card" key={idx}>
          <div className="contact-avatar">
            {contact.name.charAt(0)}
          </div>
          <div className="contact-info">
            <h3 className="contact-name">{contact.name}</h3>
            <div className="contact-relation">{contact.relation}</div>
            <div className="contact-phone">{contact.phone}</div>
          </div>
          <button className="contact-call-btn">
            <Phone size={20} />
          </button>
        </div>
      ))}

      <div style={{marginTop: '24px'}}>
        <button className="action-btn">
          <Plus size={20} />
          Add New Contact
        </button>
      </div>
    </div>
  );
}
