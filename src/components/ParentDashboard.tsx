import { 
  ShieldCheck, Bell, ShieldCheck as SafetyIcon, Lock
} from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import MapComponent from './MapComponent';
import { useBus } from '../context/BusContext';

const ParentDashboard = () => {
  const { alerts, trip, eta, profile } = useBus();

  return (
    <DashboardLayout role="parent" title="Parent Tracking Portal">
      <div className="grid-cols-1">
        
        {/* Tracking Card */}
        <div className="glass-panel animate-fade" style={{ padding: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--primary)', marginBottom: '0.5rem' }}>
               {trip.status === 'running' ? `${profile.relativeName || 'Your Child'} is in Transit` : `${profile.relativeName || 'Your Child'} is Boarded`}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Lock size={14} color="var(--info)" /> Strictly Isolated View: Tracking ID #{profile.id || '984-X'}
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '2rem' }}>
            <div className="stat-card" style={{ background: 'transparent', boxShadow: 'none' }}>
              <div className="stat-content">
                <p className="stat-title">Estimated Arrival (Home)</p>
                <h3 className="stat-value" style={{ color: 'var(--success)' }}>
                   {trip.status === 'running' ? eta : 'In Depot'}
                </h3>
              </div>
            </div>
            <div className="stat-card" style={{ background: 'transparent', boxShadow: 'none' }}>
              <div className="stat-content">
                <p className="stat-title">Trip Status</p>
                <h3 className="stat-value" style={{ color: 'var(--info)' }}>
                   {trip.status.toUpperCase()}
                </h3>
              </div>
            </div>
          </div>
        </div>

        <div className="grid-cols-2" style={{ gridTemplateColumns: 'minmax(0, 3fr) minmax(0, 1fr)' }}>
           {/* Map View */}
           <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontWeight: 800 }}>Student Live Location</h3>
              <div className="badge badge-success animate-pulse" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <SafetyIcon size={16}/>
                 Safety Verified • Unique ID Match
              </div>
            </div>
            <MapComponent location={trip.currentLocation} title="Bus #104 (Student Transit)" />
           </div>

           {/* Alerts & Safety */}
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Emergency Alerts */}
              <div className="glass-panel" style={{ padding: '2rem', background: '#fef2f2', border: '1px solid #fee2e2' }}>
                <h3 style={{ fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#991b1b' }}>
                   <ShieldCheck size={20} /> Safety Status
                </h3>
                <div style={{ background: 'white', padding: '1rem', borderRadius: 'var(--radius-sm)', borderLeft: '4px solid #ef4444' }}>
                   <p style={{ fontWeight: 700, fontSize: '0.875rem' }}>SOS Ready</p>
                   <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Emergency contacts monitored by university administration.</p>
                   <button className="btn btn-primary" style={{ marginTop: '1rem', width: '100%', background: '#ef4444' }}>
                      REPORT ISSUE
                   </button>
                </div>
              </div>

              {/* Notification History */}
              <div className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
                <h3 style={{ fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                   <Bell size={20} color="var(--primary)" /> Notifications
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {alerts.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Nothing to report.</p>
                  ) : (
                    alerts.map((a, idx) => (
                      <div key={idx} style={{ padding: '1rem', background: '#f8fafc', borderLeft: '4px solid var(--primary-light)', borderRadius: '0 var(--radius-sm) var(--radius-sm) 0' }}>
                        <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>{a.message}</p>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Role: {a.type.toUpperCase()}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ParentDashboard;
