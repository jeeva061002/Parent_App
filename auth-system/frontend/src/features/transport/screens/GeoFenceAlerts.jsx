import React, { useState } from 'react';
import { ArrowLeft, Shield, Bell, MapPin } from 'lucide-react';

export default function GeoFenceAlerts({ onBack }) {
  const [geoFenceEnabled, setGeoFenceEnabled] = useState(true);

  return (
    <div className="transport-container">
      <div className="transport-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Geo-fence Alerts</h2>
      </div>

      <div style={{backgroundColor: 'white', padding: '16px', borderRadius: '16px', marginBottom: '24px'}}>
        <div style={{display: 'flex', alignItems: 'flex-start', marginBottom: '16px'}}>
          <div style={{backgroundColor: '#e0e7ff', padding: '12px', borderRadius: '12px', marginRight: '16px'}}>
            <Shield size={24} color="#4f46e5" />
          </div>
          <div style={{flex: 1}}>
            <h3 style={{margin: '0 0 4px', fontSize: '16px'}}>Safe Zone Geo-fencing</h3>
            <p style={{margin: 0, fontSize: '13px', color: '#6b7280', lineHeight: '1.4'}}>
              Receive critical alerts if the school bus deviates more than 1 km from its designated route.
            </p>
          </div>
        </div>

        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f9fafb', padding: '16px', borderRadius: '12px'}}>
          <div style={{fontWeight: '500'}}>Enable Geo-fence Alerts</div>
          <div 
            onClick={() => setGeoFenceEnabled(!geoFenceEnabled)}
            style={{
              width: '44px', height: '24px', borderRadius: '12px', 
              backgroundColor: geoFenceEnabled ? '#10b981' : '#d1d5db', 
              position: 'relative', cursor: 'pointer', transition: 'all 0.2s'
            }}
          >
            <div style={{
              width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%',
              position: 'absolute', top: '2px', left: geoFenceEnabled ? '22px' : '2px', transition: 'all 0.2s'
            }} />
          </div>
        </div>
      </div>

      <div style={{backgroundColor: 'white', padding: '16px', borderRadius: '16px'}}>
        <h3 style={{fontSize: '14px', marginBottom: '16px', color: '#111827'}}>Recent Geo-fence Activity</h3>
        
        <div style={{display: 'flex', alignItems: 'flex-start', borderBottom: '1px solid #f3f4f6', paddingBottom: '16px', marginBottom: '16px'}}>
          <div style={{marginTop: '2px', marginRight: '12px'}}><MapPin size={16} color="#10b981" /></div>
          <div>
            <div style={{fontSize: '14px', fontWeight: '500'}}>Bus returned to safe zone</div>
            <div style={{fontSize: '12px', color: '#6b7280'}}>Today, 08:15 AM</div>
          </div>
        </div>

        <div style={{display: 'flex', alignItems: 'flex-start'}}>
          <div style={{marginTop: '2px', marginRight: '12px'}}><Bell size={16} color="#ef4444" /></div>
          <div>
            <div style={{fontSize: '14px', fontWeight: '500'}}>Bus deviated from route</div>
            <div style={{fontSize: '12px', color: '#6b7280'}}>Today, 08:12 AM</div>
            <div style={{fontSize: '12px', color: '#ef4444', marginTop: '4px'}}>Deviation &gt; 1km detected near Kilpauk</div>
          </div>
        </div>
      </div>
    </div>
  );
}
