import { 
  Calendar, Clock, Navigation, 
  ArrowRight, Download, Filter, Search 
} from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import './TripHistory.css';

const TripHistory = () => {
  const history = [
    { id: 'TRP-901', date: '2026-03-30', route: 'Campus Hub North', start: '08:30 AM', end: '09:15 AM', duration: '45m', driver: 'Rahul S.', status: 'Completed' },
    { id: 'TRP-892', date: '2026-03-29', route: 'Science Block B', start: '05:15 PM', end: '06:00 PM', duration: '45m', driver: 'Rahul S.', status: 'Completed' },
    { id: 'TRP-881', date: '2026-03-28', route: 'Campus Hub North', start: '08:35 AM', end: '09:10 AM', duration: '35m', driver: 'Vikas J.', status: 'Completed' },
    { id: 'TRP-870', date: '2026-03-27', route: 'Science Block B', start: '05:20 PM', end: '05:55 PM', duration: '35m', driver: 'Vikas J.', status: 'Completed' },
    { id: 'TRP-855', date: '2026-03-26', route: 'Campus Hub North', start: '08:25 AM', end: '09:20 AM', duration: '55m', driver: 'Rahul S.', status: 'Delayed' },
  ];

  return (
    <DashboardLayout role="student" title="Trip History & Archive">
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

        {/* History List */}
        <div className="history-list">
           {history.map((trip, idx) => (
             <div key={trip.id} className="history-card glass-panel hover-scale" style={{ animationDelay: `${idx * 0.1}s` }}>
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
      </div>
    </DashboardLayout>
  );
};

export default TripHistory;
