import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, MapPin, Navigation } from 'lucide-react';
import { fetchLiveLocation, updateLiveLocation, setWsConnected } from '../store/transportSlice';

export default function LiveTracking({ onBack }) {
  const dispatch = useDispatch();
  const { liveLocation, routeDetails, wsConnected } = useSelector((state) => state.transport);
  const { driver } = useSelector((state) => state.transport);
  const wsRef = useRef(null);

  useEffect(() => {
    dispatch(fetchLiveLocation(1));
    
    // Connect to WebSocket
    // Hardcoded bus_id = 1 for the mock data seeded
    const wsUrl = `ws://localhost:4000/api/v1/transport/ws/1`;
    wsRef.current = new WebSocket(wsUrl);

    wsRef.current.onopen = () => {
      console.log('Connected to Live Tracking WS');
      dispatch(setWsConnected(true));
    };

    wsRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log("WS Location Update received:", data);
      dispatch(updateLiveLocation(data));
    };

    wsRef.current.onclose = () => {
      console.log('Disconnected from Live Tracking WS');
      dispatch(setWsConnected(false));
    };

    return () => {
      if (wsRef.current) wsRef.current.close();
    };
  }, [dispatch]);

  // A very basic mock "map" mapping lat/long to percentage for visual effect
  // Default Chennai mock coords approx: lat 13.0, long 80.2
  const mapTop = liveLocation ? ((13.1 - liveLocation.latitude) * 1000) + '%' : '50%';
  const mapLeft = liveLocation ? ((liveLocation.longitude - 80.2) * 1000) + '%' : '50%';

  return (
    <div className="transport-container" style={{paddingBottom: '20px'}}>
      <div className="transport-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Live Bus Tracking</h2>
      </div>

      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '16px'}}>
        <div style={{fontWeight: '600'}}>Bus No: {routeDetails?.bus_number || 'TN 09 AB 1234'}</div>
        <div style={{color: wsConnected ? '#10b981' : '#f59e0b', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px'}}>
          <div style={{width: 8, height: 8, borderRadius: '50%', backgroundColor: wsConnected ? '#10b981' : '#f59e0b'}} />
          {wsConnected ? 'Live' : 'Connecting...'}
        </div>
      </div>

      {/* Mock Map Area */}
      <div className="map-container" style={{position: 'relative', overflow: 'hidden', backgroundColor: '#e5e7eb', height: '350px'}}>
        {/* Simple grid background to look like a map */}
        <div style={{position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)', backgroundSize: '20px 20px'}} />
        
        {/* Bus Marker */}
        <div style={{
          position: 'absolute', 
          top: mapTop, 
          left: mapLeft, 
          transform: 'translate(-50%, -50%)',
          transition: 'all 1s ease-out'
        }}>
          <div style={{
            backgroundColor: '#f59e0b', 
            width: '32px', 
            height: '32px', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            boxShadow: '0 0 0 8px rgba(245, 158, 11, 0.2)'
          }}>
            <Navigation size={16} color="white" />
          </div>
        </div>
      </div>

      <div className="fee-item-card" style={{marginBottom: '16px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '16px'}}>
          <div>
            <div style={{fontSize: '12px', color: '#6b7280'}}>Next Stop</div>
            <div style={{fontWeight: '600'}}>{liveLocation?.next_stop || 'N/A'}</div>
          </div>
          <div style={{textAlign: 'right'}}>
            <div style={{fontSize: '12px', color: '#6b7280'}}>ETA</div>
            <div style={{fontWeight: '600'}}>{liveLocation?.eta_mins || '--'} mins</div>
          </div>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', width: '100%'}}>
          <div>
            <div style={{fontSize: '12px', color: '#6b7280'}}>Current Speed</div>
            <div style={{fontWeight: '600'}}>{liveLocation?.speed || 0} km/h</div>
          </div>
          <div style={{textAlign: 'right'}}>
            <div style={{fontSize: '12px', color: '#6b7280'}}>Last Updated</div>
            <div style={{fontWeight: '600'}}>{liveLocation?.updated_at ? new Date(liveLocation.updated_at).toLocaleTimeString() : 'N/A'}</div>
          </div>
        </div>
      </div>

      {driver && (
        <div className="driver-profile" style={{marginBottom: 0}}>
          <img src={driver.photo_url || "https://ui-avatars.com/api/?name=" + driver.name} alt="Driver" style={{width: 48, height: 48, borderRadius: '50%'}} />
          <div className="driver-info" style={{flex: 1}}>
            <p style={{fontSize: '12px', marginBottom: 2}}>Driver</p>
            <h3 style={{fontSize: '16px'}}>{driver.name}</h3>
          </div>
          <button style={{background: '#e0e7ff', border: 'none', width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5'}}>
            <Navigation size={20} />
          </button>
        </div>
      )}

    </div>
  );
}
