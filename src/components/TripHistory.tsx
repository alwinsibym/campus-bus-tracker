import { useState } from 'react';
import { 
  Calendar, Clock, Navigation, 
  ArrowRight, Download, Filter, Search, Map
} from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import MapComponent from './MapComponent';
import { useBus } from '../context/BusContext';
import './TripHistory.css';

const TripHistory = () => {
  const { role } = useBus();
  const history = [
    { id: 'TRP-901', date: '2026-03-30', route: 'Campus Hub North', start: '08:30 AM', end: '09:15 AM', duration: '45m', driver: 'Rahul S.', status: 'Completed' },
    { id: 'TRP-892', date: '2026-03-29', route: 'Science Block B', start: '05:15 PM', end: '06:00 PM', duration: '45m', driver: 'Rahul S.', status: 'Completed' },
    { id: 'TRP-881', date: '2026-03-28', route: 'Campus Hub North', start: '08:35 AM', end: '09:10 AM', duration: '35m', driver: 'Vikas J.', status: 'Completed' },
    { id: 'TRP-870', date: '2026-03-27', route: 'Science Block B', start: '05:20 PM', end: '05:55 PM', duration: '35m', driver: 'Vikas J.', status: 'Completed' },
    { id: 'TRP-855', date: '2026-03-26', route: 'Campus Hub North', start: '08:25 AM', end: '09:20 AM', duration: '55m', driver: 'Rahul S.', status: 'Delayed' },
  ];

  const [selectedTrip, setSelectedTrip] = useState(history[0]);

  return (
    <DashboardLayout role={role || 'admin'} title="Trip History & Archive">
      <div className="history-container animate-fade">
        
        {/* Analytics Summary */}
        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
           <div className="glass-panel stat-box" style={{ flex: 1, minWidth: '200px', padding: '1.5rem' }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)' }}>TOTAL TRIPS</p>
              <h2 style={{ fontSize: '2rem', fontWeight: 900 }}>42</h2>
           </div>
           <div className="glass-panel stat-box" style={{ flex: 1, minWidth: '200px', padding: '1.5rem' }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)' }}>ON-TIME %</p>
              <h2 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--success)' }}>94%</h2>
           </div>
           <div className="glass-panel stat-box" style={{ flex: 1, minWidth: '200px', padding: '1.5rem' }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)' }}>TIME SAVED</p>
              <h2 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--primary)' }}>12.5h</h2>
           </div>
        </div>

        {/* Toolbar */}
        <div className="history-toolbar glass-panel">
           <div className="search-pill">
              <Search size={18} />
              <input type="text" placeholder="Search by route or date..." />
           </div>
           <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="icon-btn-text"><Filter size={18} /> Filters</button>
              <button className="btn btn-primary"><Download size={18} /> Export Log</button>
           </div>
        </div>

        {/* Main Interface Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '1.5rem' }}>
          
          {/* History List */}
          <div className="history-list">
           {history.map((trip, idx) => (
             <div 
                key={trip.id} 
                className={`history-card glass-panel hover-scale ${selectedTrip.id === trip.id ? 'active' : ''}`} 
                onClick={() => setSelectedTrip(trip)}
                style={{ animationDelay: `${idx * 0.1}s`, cursor: 'pointer', border: selectedTrip.id === trip.id ? '2px solid var(--primary)' : '1px solid rgba(255,255,255,0.2)' }}
             >
                <div className="card-main">
                   <div className="trip-id-box">
                      <Navigation size={20} color="var(--primary)" />
                      <div>
                         <p style={{ fontSize: '0.625rem', fontWeight: 800, color: 'var(--text-muted)' }}>TRIP ID</p>
                         <p style={{ fontWeight: 800 }}>{trip.id}</p>
                      </div>
                   </div>
                   
                   <div className="route-info">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                         <span className="dot"></span>
                         <h4 style={{ fontWeight: 900 }}>{trip.route}</h4>
                      </div>
                      <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginLeft: '1.5rem' }}>Driver: {trip.driver}</p>
                   </div>

                   <div className="time-info">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                         <div style={{ textAlign: 'center' }}>
                            <p style={{ fontSize: '0.625rem', fontWeight: 800, color: 'var(--text-muted)' }}>DEPARTURE</p>
                            <p style={{ fontWeight: 800 }}>{trip.start}</p>
                         </div>
                         <ArrowRight size={16} color="#cbd5e1" />
                         <div style={{ textAlign: 'center' }}>
                            <p style={{ fontSize: '0.625rem', fontWeight: 800, color: 'var(--text-muted)' }}>ARRIVAL</p>
                            <p style={{ fontWeight: 800 }}>{trip.end}</p>
                         </div>
                      </div>
                   </div>

                   <div className="duration-info">
                      <Clock size={16} color="var(--text-muted)" />
                      <span style={{ fontWeight: 800 }}>{trip.duration}</span>
                   </div>

                   <div className="status-info">
                      <span className={`badge ${trip.status === 'Completed' ? 'badge-success' : 'badge-warning'}`}>
                         {trip.status}
                      </span>
                   </div>
                </div>

                <div className="card-footer">
                   <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700 }}>
                      <Calendar size={14} /> {new Date(trip.date).toDateString()}
                   </div>
                   <button className="text-btn">View Log Details</button>
                </div>
             </div>
           ))}
         </div>

          {/* Map Replay Panel */}
          <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontWeight: 800 }}>Route Replay: {selectedTrip.id}</h3>
                <span className="badge badge-info" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                   <Map size={14} /> GPS ARCHIVE
                </span>
             </div>
             <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                Verified Path Adherence • Driver: {selectedTrip.driver}
             </p>
             <MapComponent 
                location={{ lat: 12.9716 + (Math.random() * 0.01), lng: 77.5946 + (Math.random() * 0.01) }} 
                title={`Archived Route: ${selectedTrip.id}`} 
                zoom={14} 
             />
             <div style={{ marginTop: '1.5rem', background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
               <h4 style={{ fontWeight: 800, fontSize: '0.875rem', marginBottom: '0.5rem' }}>System Audit Check</h4>
               <ul style={{ fontSize: '0.75rem', color: 'var(--text-muted)', paddingLeft: '1rem' }}>
                 <li>Bi-directional Attendance: 100% Match</li>
                 <li>Speed Limit Violations: None</li>
                 <li>Route Deviations: 0 km</li>
               </ul>
             </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TripHistory;
