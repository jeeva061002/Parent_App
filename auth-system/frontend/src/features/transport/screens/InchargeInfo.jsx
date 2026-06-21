import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Phone, Mail, Building } from 'lucide-react';
import { fetchInchargeInfo } from '../store/transportSlice';

export default function InchargeInfo({ onBack }) {
  const dispatch = useDispatch();
  const { incharge } = useSelector((state) => state.transport);

  useEffect(() => {
    dispatch(fetchInchargeInfo(1));
  }, [dispatch]);

  return (
    <div className="transport-container">
      <div className="transport-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Transport Incharge</h2>
      </div>

      <div style={{backgroundColor: 'white', padding: '24px 16px', borderRadius: '16px', textAlign: 'center', marginBottom: '24px'}}>
        <div style={{width: 64, height: 64, backgroundColor: '#e0f2fe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px'}}>
          <Building size={32} color="#0284c7" />
        </div>
        <h3 style={{fontSize: '20px', margin: '0 0 4px'}}>{incharge?.name || 'Loading...'}</h3>
        <p style={{color: '#6b7280', margin: 0, fontSize: '14px'}}>Transport Head, School Administration</p>
      </div>

      <div style={{backgroundColor: 'white', padding: '16px', borderRadius: '16px', marginBottom: '16px'}}>
        <div style={{display: 'flex', alignItems: 'center', marginBottom: '24px'}}>
          <div style={{backgroundColor: '#e0f2fe', padding: '8px', borderRadius: '8px', marginRight: '12px'}}>
            <Phone size={20} color="#0284c7" />
          </div>
          <div style={{flex: 1}}>
            <div style={{fontSize: '12px', color: '#6b7280'}}>Emergency Contact</div>
            <div style={{fontWeight: '500'}}>{incharge?.mobile || 'N/A'}</div>
          </div>
          <button style={{backgroundColor: '#e0f2fe', color: '#0284c7', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', border: 'none'}}>Call Now</button>
        </div>

        <div style={{display: 'flex', alignItems: 'center'}}>
          <div style={{backgroundColor: '#fee2e2', padding: '8px', borderRadius: '8px', marginRight: '12px'}}>
            <Mail size={20} color="#dc2626" />
          </div>
          <div style={{flex: 1}}>
            <div style={{fontSize: '12px', color: '#6b7280'}}>Email Address</div>
            <div style={{fontWeight: '500', fontSize: '13px'}}>{incharge?.email || 'N/A'}</div>
          </div>
          <button style={{backgroundColor: '#fee2e2', color: '#dc2626', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', border: 'none'}}>Email</button>
        </div>
      </div>
    </div>
  );
}
