import { 
  Users, UserPlus, AlertCircle, RefreshCw
} from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import BusSeating from './BusSeating';
import { useBus } from '../context/BusContext';

const StaffDashboard = () => {
  const { availableSeats, boardStudent, trip } = useBus();

  return (
    <DashboardLayout role="staff" title="Waitlist & Boarding Control">
      <div className="grid-cols-1">
        {/* Boarding Actions */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>Live Boarding Feed</h2>
            <p style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Active Bus: {trip.busId || 'BUS-01'}</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
             <div className="stat-badge" style={{ background: '#f0f9ff', color: '#0369a1', padding: '0.75rem 1.25rem', borderRadius: '12px', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Users size={18} /> <span style={{ fontWeight: 800 }}>Available: {availableSeats}</span>
             </div>
             <button 
                onClick={boardStudent} 
                className={`btn btn-primary ${availableSeats === 0 ? 'disabled' : ''}`}
                disabled={availableSeats === 0}
             >
                <UserPlus size={18} /> Board Next Student
             </button>
          </div>
        </div>

        <div className="grid-cols-2" style={{ gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1.8fr)' }}>
          {/* Seating Layout Map */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', padding: '0 1rem' }}>
               <h3 style={{ fontWeight: 800 }}>Seating Visualization</h3>
               <button className="icon-btn" onClick={() => window.location.reload()}><RefreshCw size={16} /></button>
            </div>
            <BusSeating interactive={true} />
          </div>

          {/* Student Waiting List */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', fontWeight: 800 }}>Boarding Queue</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { name: 'Arun V.', id: 'STU-421', status: 'Waiting' },
                { name: 'Meera S.', id: 'STU-109', status: 'Waiting' },
                { name: 'Rahul K.', id: 'STU-882', status: 'On Board', boarded: true },
                { name: 'Sneha J.', id: 'STU-001', status: 'On Board', boarded: true },
              ].map((student, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid #f1f5f9' }}>
                   <div>
                      <p style={{ fontWeight: 800 }}>{student.name}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{student.id}</p>
                   </div>
                   <span className={`badge ${student.boarded ? 'badge-success' : 'badge-warning'}`}>{student.status}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '2rem', padding: '1rem', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '12px', display: 'flex', gap: '0.75rem' }}>
               <AlertCircle color="#b45309" size={20} />
               <p style={{ fontSize: '0.75rem', color: '#b45309', fontWeight: 600 }}>Please verify Student ID cards before confirming boarding.</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StaffDashboard;
