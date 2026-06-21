import React, { useState } from 'react';
import { ArrowLeft, Bell, BellOff } from 'lucide-react';

export default function PickupDropAlerts({ onBack }) {
  const [alerts, setAlerts] = useState({
    pickupBefore: true,
    pickupBoarded: true,
    dropBefore: true,
    dropReached: true
  });

  const toggleAlert = (key) => {
    setAlerts(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="transport-container">
      <div className="transport-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Pickup/Drop Alerts</h2>
      </div>

      <div style={{backgroundColor: 'white', padding: '16px', borderRadius: '16px'}}>
        <h3 style={{fontSize: '14px', marginBottom: '16px', color: '#111827', borderBottom: '1px solid #e5e7eb', paddingBottom: '8px'}}>Pickup Alerts</h3>
        
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px'}}>
          <div>
            <div style={{fontWeight: '500'}}>5 mins before arrival</div>
            <div style={{fontSize: '12px', color: '#6b7280'}}>Get notified when bus is 5 mins away</div>
          </div>
          <button onClick={() => toggleAlert('pickupBefore')} style={{background: 'none', border: 'none', padding: 0}}>
            {alerts.pickupBefore ? <Bell size={24} color="#10b981" /> : <BellOff size={24} color="#9ca3af" />}
          </button>
        </div>

        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'}}>
          <div>
            <div style={{fontWeight: '500'}}>Student Boarded</div>
            <div style={{fontSize: '12px', color: '#6b7280'}}>Alert when student boards the bus</div>
          </div>
          <button onClick={() => toggleAlert('pickupBoarded')} style={{background: 'none', border: 'none', padding: 0}}>
            {alerts.pickupBoarded ? <Bell size={24} color="#10b981" /> : <BellOff size={24} color="#9ca3af" />}
          </button>
        </div>

        <h3 style={{fontSize: '14px', marginBottom: '16px', color: '#111827', borderBottom: '1px solid #e5e7eb', paddingBottom: '8px'}}>Drop Alerts</h3>

        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px'}}>
          <div>
            <div style={{fontWeight: '500'}}>5 mins before drop</div>
            <div style={{fontSize: '12px', color: '#6b7280'}}>Get notified before reaching stop</div>
          </div>
          <button onClick={() => toggleAlert('dropBefore')} style={{background: 'none', border: 'none', padding: 0}}>
            {alerts.dropBefore ? <Bell size={24} color="#10b981" /> : <BellOff size={24} color="#9ca3af" />}
          </button>
        </div>

        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div>
            <div style={{fontWeight: '500'}}>Student Dropped</div>
            <div style={{fontSize: '12px', color: '#6b7280'}}>Alert when student gets off</div>
          </div>
          <button onClick={() => toggleAlert('dropReached')} style={{background: 'none', border: 'none', padding: 0}}>
            {alerts.dropReached ? <Bell size={24} color="#10b981" /> : <BellOff size={24} color="#9ca3af" />}
          </button>
        </div>
      </div>
    </div>
  );
}
