import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft } from 'lucide-react';
import { fetchRouteDetails } from '../store/transportSlice';

export default function RouteDetails({ onBack }) {
  const dispatch = useDispatch();
  const { routeDetails } = useSelector((state) => state.transport);

  useEffect(() => {
    if (!routeDetails) {
      dispatch(fetchRouteDetails(1));
    }
  }, [dispatch, routeDetails]);

  return (
    <div className="transport-container">
      <div className="transport-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Bus Route Details</h2>
      </div>

      <div style={{backgroundColor: 'white', padding: '16px', borderRadius: '16px', marginBottom: '24px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
          <span style={{fontWeight: '600'}}>Bus No: {routeDetails?.bus_number}</span>
          <span style={{color: '#10b981', fontWeight: '600'}}>On the Way</span>
        </div>
        <div style={{color: '#6b7280', fontSize: '14px'}}>
          Route: {routeDetails?.route_name}
        </div>
      </div>

      <div style={{backgroundColor: 'white', padding: '24px 16px', borderRadius: '16px'}}>
        <div className="timeline-container">
          {routeDetails?.stops.map((stop, index) => {
            // Logic to determine classes
            const isReached = stop.is_reached;
            const isNext = !isReached && (index === 0 || routeDetails.stops[index-1].is_reached);
            
            return (
              <div key={index} className={`timeline-item ${isReached ? 'reached' : ''} ${isNext ? 'next' : ''}`}>
                <div style={{display: 'flex', justifyContent: 'space-between'}}>
                  <div className="timeline-content">
                    <h4 style={{color: isReached ? '#6b7280' : '#111827'}}>{stop.stop_name}</h4>
                    {isNext && <span style={{backgroundColor: '#e0e7ff', color: '#4f46e5', fontSize: '11px', padding: '2px 8px', borderRadius: '100px', fontWeight: '600', marginTop: '4px', display: 'inline-block'}}>Next Stop</span>}
                  </div>
                  <div style={{color: isReached ? '#9ca3af' : '#4b5563', fontSize: '13px', fontWeight: '500'}}>
                    {stop.arrival_time}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{display: 'flex', justifyContent: 'space-between', padding: '16px', marginTop: '16px'}}>
        <div style={{textAlign: 'center', flex: 1}}>
          <div style={{fontSize: '12px', color: '#6b7280', marginBottom: '4px'}}>Total Distance</div>
          <div style={{fontWeight: '700'}}>{routeDetails?.total_distance || '12.5 km'}</div>
        </div>
        <div style={{width: '1px', backgroundColor: '#e5e7eb'}} />
        <div style={{textAlign: 'center', flex: 1}}>
          <div style={{fontSize: '12px', color: '#6b7280', marginBottom: '4px'}}>Total Duration</div>
          <div style={{fontWeight: '700'}}>{routeDetails?.total_duration || '40 mins'}</div>
        </div>
      </div>
    </div>
  );
}
