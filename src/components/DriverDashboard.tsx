import { useState, useEffect } from 'react';
import { 
  Play, Square, UserPlus, UserMinus, AlertTriangle, 
  Clock, Navigation, CheckCircle2, CloudOff
} from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import MapComponent from './MapComponent';
import { useBus } from '../context/BusContext';

const DriverDashboard = () => {
  const { trip, startTrip, stopTrip, boardStudent, deboardStudent, addAlert, availableSeats, isOffline, offlineQueueCount } = useBus();
  const [timer, setTimer] = useState('00:00:00');

  useEffect(() => {
    let interval: any;
    if (trip.status === 'running' && trip.startTime) {
      interval = setInterval(() => {
        const diff = new Date().getTime() - new Date(trip.startTime!).getTime();
        const hrs = Math.floor(diff / 3600000).toString().padStart(2, '0');
        const mins = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
        const secs = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
        setTimer(`${hrs}:${mins}:${secs}`);
      }, 1000);
    } else {
      setTimer('00:00:00');
    }
    return () => clearInterval(interval);
  }, [trip.status, trip.startTime]);

  const handleAlert = (type: any, msg: string) => {
    addAlert(type, msg);
    alert(`Alert sent: ${msg}`);
  };

  return (
    <DashboardLayout role="driver" title="Driver Command Center">
      <div className="grid-cols-1">
        {/* Status Card */}
        <div className="glass-panel animate-fade" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>
                {trip.status === 'running' ? 'Current Trip Active' : 'Bus is Stationed'}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Route: B-42 University Campus Line</p>
            </div>
            {isOffline && (
              <span className="badge badge-warning" style={{ background: '#fef3c7', color: '#b45309', border: '1px solid #fde68a', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CloudOff size={16} /> Offline Mode - Caching {offlineQueueCount > 0 ? `(${offlineQueueCount} pending)` : ''}
              </span>
            )}
            {trip.status === 'running' ? (
              <span className="badge badge-success animate-pulse">On Route</span>
            ) : (
              <span className="badge badge-warning">Standby</span>
            )}
          </div>

          <div className="grid-cols-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginTop: '2rem' }}>
            <div className="stat-card glass-panel" style={{ background: '#f8fafc' }}>
              <div className="stat-icon" style={{ background: 'var(--primary)15' }}><Clock color="var(--primary)" /></div>
              <div className="stat-content">
                <p className="stat-title">Ride Duration</p>
                <h3 className="stat-value">{timer}</h3>
              </div>
            </div>
            <div className="stat-card glass-panel" style={{ background: '#f8fafc' }}>
               <div className="stat-icon" style={{ background: 'var(--primary)15' }}><Navigation color="var(--primary)" /></div>
              <div className="stat-content">
                <p className="stat-title">Distance Traveled</p>
                <h3 className="stat-value">4.2 KM</h3>
              </div>
            </div>
            <div className="stat-card glass-panel" style={{ background: '#f8fafc' }}>
               <div className="stat-icon" style={{ background: 'var(--primary)15' }}><UserPlus color="var(--primary)" /></div>
              <div className="stat-content">
                <p className="stat-title">Seats Available</p>
                <h3 className="stat-value">{availableSeats}</h3>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {trip.status === 'idle' ? (
              <button onClick={startTrip} className="btn btn-primary" style={{ flex: 1, height: '4rem', fontSize: '1.25rem' }}>
                <Play fill="white" size={24} /> Start Ride
              </button>
            ) : (
              <button onClick={stopTrip} className="btn btn-primary" style={{ flex: 1, height: '4rem', fontSize: '1.25rem', background: 'var(--error)' }}>
                <Square fill="white" size={24} /> Stop Ride
              </button>
            )}
            <button 
              onClick={boardStudent} 
              className="btn btn-accent" 
              style={{ flex: 1, height: '4rem', fontSize: '1.25rem' }}
              disabled={trip.status !== 'running' || availableSeats === 0}
            >
              <UserPlus size={24} /> Board
            </button>
            <button 
              onClick={deboardStudent} 
              className="btn" 
              style={{ flex: 1, height: '4rem', fontSize: '1.25rem', background: '#f1f5f9', color: 'var(--text-primary)' }}
              disabled={trip.status !== 'running' || availableSeats === 40}
            >
              <UserMinus size={24} /> Deboard
            </button>
          </div>
        </div>

        <div className="grid-cols-2">
          {/* Alert Panel */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', fontWeight: 800 }}>Broadcast Alert</h3>
            <div className="grid-cols-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
              <button onClick={() => handleAlert('traffic', 'Heavy Traffic ahead. Expect 10m delay.')} className="btn" style={{ background: '#fef3c7', color: '#92400e', height: '3.5rem' }}>
                <AlertTriangle size={18} /> Heavy Traffic
              </button>
              <button onClick={() => handleAlert('late', 'Bus is running late by 15 mins.')} className="btn" style={{ background: '#fee2e2', color: '#991b1b', height: '3.5rem' }}>
                <AlertTriangle size={18} /> Bus Late
              </button>
              <button onClick={() => handleAlert('early', 'Bus is arriving 5 mins early.')} className="btn" style={{ background: '#d1fae5', color: '#065f46', height: '3.5rem' }}>
                <AlertTriangle size={18} /> Bus Early
              </button>
              <button onClick={() => handleAlert('general', 'Emergency maintenance in progress.')} className="btn" style={{ background: '#eff6ff', color: '#1e40af', height: '3.5rem' }}>
                <AlertTriangle size={18} /> Maintenance
              </button>
              <button onClick={() => handleAlert('general', 'EMERGENCY: SOS Alert Triggered! Immediate Assistance Required.')} className="btn" style={{ background: '#ef4444', color: 'white', height: '3.5rem', gridColumn: 'span 2' }}>
                <AlertTriangle size={18} /> EMERGENCY SOS
              </button>
            </div>
          </div>

          {/* Map Preview */}
          <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontWeight: 800 }}>Live Position</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', fontWeight: 700, fontSize: '0.875rem' }}>
                <CheckCircle2 size={16} /> GPS Active
              </div>
            </div>
            <MapComponent location={trip.currentLocation} title="You Are Here (Bus #104)" zoom={16} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DriverDashboard;
