import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, MapPin, Navigation, Clock, Bell, User, Phone, Map, Shield, ChevronRight } from 'lucide-react';
import { fetchLiveLocation, fetchRouteDetails } from '../store/transportSlice';
import '../components/Transport.css';
import '../../attendance/components/Attendance.css';

export default function TransportDashboard({ onBack, onNavigate }) {
  const dispatch = useDispatch();
  const { liveLocation, routeDetails } = useSelector((state) => state.transport);

  useEffect(() => {
    dispatch(fetchLiveLocation(1));
    dispatch(fetchRouteDetails(1));
  }, [dispatch]);

  return (
    <div className="transport-container">
      <div className="transport-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Transport Tracking</h2>
      </div>

      <div className="transport-summary-card">
        <div className="transport-summary-title">Bus Status</div>
        <div className="transport-summary-value">On the Way</div>
        <div className="transport-summary-stats">
          <div className="transport-stat-box">
            <span className="transport-stat-label">Bus Number</span>
            <span className="transport-stat-value">{routeDetails?.bus_number || 'Loading...'}</span>
          </div>
          <div className="transport-stat-box" style={{textAlign: 'right'}}>
            <span className="transport-stat-label">ETA</span>
            <span className="transport-stat-value">{liveLocation?.eta_mins || '--'} mins</span>
          </div>
        </div>
      </div>

      <div className="menu-list-container">
        {/* Tracking & Routes */}
        <div className="menu-list-group">
          <div className="menu-group-title">Live Tracking & Routes</div>
          
          <button className="menu-list-item" onClick={() => onNavigate('live-tracking')}>
            <div className="menu-item-icon" style={{background: '#e0e7ff', color: '#4f46e5'}}><MapPin size={20} /></div>
            <div className="menu-item-content">
              <span className="menu-item-title">Live Bus Tracking</span>
              <span className="menu-item-desc">Track real-time location</span>
            </div>
            <ChevronRight size={20} className="menu-item-arrow" />
          </button>
          
          <button className="menu-list-item" onClick={() => onNavigate('route-details')}>
            <div className="menu-item-icon" style={{background: '#dcfce7', color: '#16a34a'}}><Navigation size={20} /></div>
            <div className="menu-item-content">
              <span className="menu-item-title">Bus Route Details</span>
              <span className="menu-item-desc">View stops and route info</span>
            </div>
            <ChevronRight size={20} className="menu-item-arrow" />
          </button>

          <button className="menu-list-item" onClick={() => onNavigate('arrival-time')}>
            <div className="menu-item-icon" style={{background: '#ffedd5', color: '#ea580c'}}><Clock size={20} /></div>
            <div className="menu-item-content">
              <span className="menu-item-title">Arrival Time</span>
              <span className="menu-item-desc">Estimated arrival at your stop</span>
            </div>
            <ChevronRight size={20} className="menu-item-arrow" />
          </button>
        </div>

        {/* Alerts & Safety */}
        <div className="menu-list-group">
          <div className="menu-group-title">Alerts & Safety</div>
          
          <button className="menu-list-item" onClick={() => onNavigate('pickup-drop-alerts')}>
            <div className="menu-item-icon" style={{background: '#fee2e2', color: '#dc2626'}}><Bell size={20} /></div>
            <div className="menu-item-content">
              <span className="menu-item-title">Pickup/Drop Alerts</span>
              <span className="menu-item-desc">Get notified on pickup & drop</span>
            </div>
            <ChevronRight size={20} className="menu-item-arrow" />
          </button>

          <button className="menu-list-item" onClick={() => onNavigate('geo-fence-alerts')}>
            <div className="menu-item-icon" style={{background: '#dbeafe', color: '#2563eb'}}><Shield size={20} /></div>
            <div className="menu-item-content">
              <span className="menu-item-title">Geo-fence Alerts</span>
              <span className="menu-item-desc">Alerts for safe zones</span>
            </div>
            <ChevronRight size={20} className="menu-item-arrow" />
          </button>
        </div>

        {/* Info Contacts */}
        <div className="menu-list-group">
          <div className="menu-group-title">Contacts</div>
          
          <button className="menu-list-item" onClick={() => onNavigate('driver-info')}>
            <div className="menu-item-icon" style={{background: '#f3e8ff', color: '#9333ea'}}><User size={20} /></div>
            <div className="menu-item-content">
              <span className="menu-item-title">Driver Info</span>
              <span className="menu-item-desc">Driver details and contact</span>
            </div>
            <ChevronRight size={20} className="menu-item-arrow" />
          </button>

          <button className="menu-list-item" onClick={() => onNavigate('incharge-info')}>
            <div className="menu-item-icon" style={{background: '#e0f2fe', color: '#0284c7'}}><Phone size={20} /></div>
            <div className="menu-item-content">
              <span className="menu-item-title">Transport Incharge</span>
              <span className="menu-item-desc">Contact person for transport</span>
            </div>
            <ChevronRight size={20} className="menu-item-arrow" />
          </button>
        </div>
      </div>
    </div>
  );
}
