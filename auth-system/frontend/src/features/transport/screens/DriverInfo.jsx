import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Phone, Mail, Award, ShieldCheck } from 'lucide-react';
import { fetchDriverInfo } from '../store/transportSlice';

export default function DriverInfo({ onBack }) {
  const dispatch = useDispatch();
  const { driver } = useSelector((state) => state.transport);

  useEffect(() => {
    dispatch(fetchDriverInfo(1));
  }, [dispatch]);

  return (
    <div className="transport-container">
      <div className="transport-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Driver Profile</h2>
      </div>

      <div style={{backgroundColor: 'white', borderRadius: '16px', overflow: 'hidden', marginBottom: '24px'}}>
        <div style={{height: '100px', backgroundColor: '#e0e7ff'}} />
        <div style={{padding: '0 16px 24px', textAlign: 'center', marginTop: '-40px'}}>
          <img src={driver?.photo_url || "https://ui-avatars.com/api/?name=" + driver?.name} alt="Driver" style={{width: 80, height: 80, borderRadius: '50%', border: '4px solid white', backgroundColor: 'white'}} />
          <h3 style={{fontSize: '20px', margin: '8px 0 4px'}}>{driver?.name || 'Loading...'}</h3>
          <span style={{backgroundColor: '#dcfce7', color: '#16a34a', padding: '4px 12px', borderRadius: '100px', fontSize: '12px', fontWeight: '600'}}>Verified Profile</span>
        </div>
      </div>

      <div style={{backgroundColor: 'white', padding: '16px', borderRadius: '16px', marginBottom: '16px'}}>
        <div style={{display: 'flex', alignItems: 'center', marginBottom: '16px'}}>
          <div style={{backgroundColor: '#e0f2fe', padding: '8px', borderRadius: '8px', marginRight: '12px'}}>
            <Phone size={20} color="#0284c7" />
          </div>
          <div style={{flex: 1}}>
            <div style={{fontSize: '12px', color: '#6b7280'}}>Mobile Number</div>
            <div style={{fontWeight: '500'}}>{driver?.mobile || 'N/A'}</div>
          </div>
          <button style={{color: '#0284c7', fontWeight: '600', fontSize: '14px', background: 'none', border: 'none'}}>Call</button>
        </div>

        <div style={{display: 'flex', alignItems: 'center', marginBottom: '16px'}}>
          <div style={{backgroundColor: '#f3e8ff', padding: '8px', borderRadius: '8px', marginRight: '12px'}}>
            <ShieldCheck size={20} color="#9333ea" />
          </div>
          <div>
            <div style={{fontSize: '12px', color: '#6b7280'}}>License Number</div>
            <div style={{fontWeight: '500'}}>{driver?.license_number || 'N/A'}</div>
          </div>
        </div>

        <div style={{display: 'flex', alignItems: 'center'}}>
          <div style={{backgroundColor: '#ffedd5', padding: '8px', borderRadius: '8px', marginRight: '12px'}}>
            <Award size={20} color="#ea580c" />
          </div>
          <div>
            <div style={{fontSize: '12px', color: '#6b7280'}}>Experience</div>
            <div style={{fontWeight: '500'}}>{driver?.experience || 'N/A'}</div>
          </div>
        </div>
      </div>

      <p style={{fontSize: '12px', color: '#6b7280', textAlign: 'center'}}>For complaints, please contact the Transport Incharge.</p>
    </div>
  );
}
