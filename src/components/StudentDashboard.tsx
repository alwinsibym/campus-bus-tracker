
import { 
  Navigation, Clock, Users, ShieldCheck, 
  MapPin, Bell, AlertCircle
} from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import MapComponent from './MapComponent';
import BusSeating from './BusSeating';
import { useBus } from '../context/BusContext';

const StudentDashboard = () => {
  const { trip, availableSeats, alerts, eta } = useBus();

  return (
    <DashboardLayout role="student" title="Student Commute Portal">
      <div className="grid-cols-1">
        
        {/* Real-time Status Card */}
        <div className="glass-panel animate-fade" style={{ padding: '2rem', display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center', background: 'linear-gradient(135deg, white 0%, #f1f5f9 100%)' }}>
          <div style={{ flex: 1, minWidth: '250px' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--primary)', marginBottom: '0.5rem' }}>
              {trip.status === 'running' ? 'Bus is Heading to Campus' : 'Bus is Stationed'}
            </h2>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <span className={`badge ${trip.status === 'running' ? 'badge-success' : 'badge-warning'}`}>
                {trip.status === 'running' ? 'Live Now' : 'Standby'}
              </span>
              <p style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.875rem' }}>Route #42 | Driver: Rahul S.</p>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <div className="stat-pill" style={{ background: 'white', padding: '1rem 1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', textAlign: 'center', minWidth: '120px' }}>
              <Clock size={18} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '0.625rem', fontWeight: 800, color: 'var(--text-muted)' }}>EST. ARRIVAL</p>
              <h4 style={{ fontWeight: 900 }}>{trip.status === 'running' ? eta : 'N/A'}</h4>
            </div>
            <div className="stat-pill" style={{ background: 'white', padding: '1rem 1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', textAlign: 'center', minWidth: '120px' }}>
              <Users size={18} color="var(--success)" style={{ marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '0.625rem', fontWeight: 800, color: 'var(--text-muted)' }}>SEATS LEFT</p>
              <h4 style={{ fontWeight: 900 }}>{availableSeats}</h4>
            </div>
          </div>
        </div>

        <div className="grid-cols-2" style={{ gridTemplateColumns: 'minmax(0, 1.8fr) minmax(0, 1.2fr)' }}>
           {/* Live Tracking Map */}
           <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontWeight: 800, display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                   <Navigation size={20} color="var(--primary)" /> Real-time Fleet Tracking
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', fontWeight: 800, fontSize: '0.75rem' }}>
                   <MapPin size={14} /> LIVE GPS UPDATES
                </div>
              </div>
              <MapComponent 
                location={trip.currentLocation} 
                title="Bus #KA-01-F-1234" 
                zoom={15} 
              />
              
              <div style={{ marginTop: '1.5rem', padding: '1.25rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                 <p style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>Next Stop: Engineering Block (2.1 KM away)</p>
                 <div style={{ height: '6px', background: 'white', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: '65%', height: '100%', background: 'var(--primary-light)' }} className="animate-pulse"></div>
                 </div>
              </div>
           </div>

           {/* Seating & Notifications */}
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                 <h3 style={{ fontWeight: 800, marginBottom: '1rem' }}>Bus Seating Plan</h3>
                 <BusSeating interactive={false} />
              </div>

              <div className="glass-panel" style={{ padding: '1.5rem', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                   <h3 style={{ fontWeight: 800 }}>Safety Alerts</h3>
                   <Bell size={18} color="var(--text-muted)" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                   {alerts.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                         <ShieldCheck size={32} style={{ marginBottom: '1rem', opacity: 0.3 }} />
                         <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>No active alerts. Have a safe trip!</p>
                      </div>
                   ) : (
                      alerts.map((alert, idx) => (
                        <div key={idx} style={{ padding: '1rem', borderRadius: '8px', background: alert.type === 'traffic' ? '#fffbeb' : '#fef2f2', border: `1px solid ${alert.type === 'traffic' ? '#fde68a' : '#fecaca'}`, display: 'flex', gap: '0.75rem' }}>
                           <AlertCircle size={18} color={alert.type === 'traffic' ? '#b45309' : '#b91c1c'} />
                           <div>
                              <p style={{ fontSize: '0.8125rem', fontWeight: 800, color: alert.type === 'traffic' ? '#92400e' : '#991b1b' }}>{alert.message}</p>
                              <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>{alert.type.toUpperCase()} • {new Date(alert.timestamp).toLocaleTimeString()}</p>
                           </div>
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

export default StudentDashboard;
