import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bus as BusIcon, Users, ShieldAlert, UserCheck, 
  Plus, Download, FileText, PieChart, Activity, X
} from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import { useBus } from '../context/BusContext';
import './AdminDashboard.css';

const StatCard = ({ title, value, icon: Icon, trend, color = 'var(--primary)' }: any) => (
  <div className="stat-card glass-panel" style={{ flex: 1, minWidth: '220px' }}>
    <div className="stat-icon" style={{ background: `${color}15` }}>
      <Icon size={24} color={color} />
    </div>
    <div className="stat-content">
      <p className="stat-title">{title}</p>
      <h3 className="stat-value">{value}</h3>
      {trend && <p className="stat-trend" style={{ color }}>{trend}</p>}
    </div>
  </div>
);

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { alerts, availableSeats, buses, addBus } = useBus();
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newBus, setNewBus] = useState({ number: '', route: '', capacity: 40, driver: '', staff: '' });

  const downloadReport = (title: string) => {
    alert(`Generating ${title} report... Starting download.`);
  };

  const handleAddBus = (e: React.FormEvent) => {
    e.preventDefault();
    addBus({ id: Date.now().toString(), ...newBus });
    setShowAddModal(false);
    setNewBus({ number: '', route: '', capacity: 40, driver: '', staff: '' });
  };

  return (
    <DashboardLayout role="admin" title="Admin Fleet Intelligence">
      <div className="grid-cols-1">
        
        {showAddModal && (
          <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-panel animate-fade" style={{ background: 'white', width: '90%', maxWidth: '500px', padding: '2.5rem', position: 'relative' }}>
               <button onClick={() => setShowAddModal(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', border: 'none', background: 'none', cursor: 'pointer' }}><X /></button>
               <h3 style={{ fontWeight: 900, marginBottom: '2rem' }}>Add New Fleet Bus</h3>
               <form onSubmit={handleAddBus} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="form-group">
                    <label style={{ display: 'block', fontWeight: 800, fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>BUS NUMBER</label>
                    <input style={{ width: '100%', padding: '0.875rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} required type="text" placeholder="e.g. KA-01-F-1234" value={newBus.number} onChange={e=>setNewBus({...newBus, number: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label style={{ display: 'block', fontWeight: 800, fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>ROUTE NAME</label>
                    <input style={{ width: '100%', padding: '0.875rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} required type="text" placeholder="e.g. North Gate Hub" value={newBus.route} onChange={e=>setNewBus({...newBus, route: e.target.value})} />
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontWeight: 800, fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>CAPACITY</label>
                      <input style={{ width: '100%', padding: '0.875rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} required type="number" value={newBus.capacity} onChange={e=>setNewBus({...newBus, capacity: parseInt(e.target.value)})} />
                    </div>
                    <div className="form-group" style={{ flex: 2 }}>
                      <label style={{ display: 'block', fontWeight: 800, fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>DRIVER</label>
                      <input style={{ width: '100%', padding: '0.875rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} required type="text" value={newBus.driver} onChange={e=>setNewBus({...newBus, driver: e.target.value})} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label style={{ display: 'block', fontWeight: 800, fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>STAFF IN-CHARGE</label>
                    <input style={{ width: '100%', padding: '0.875rem', borderRadius: '8px', border: '1px solid #e2e8f0' }} required type="text" value={newBus.staff} onChange={e=>setNewBus({...newBus, staff: e.target.value})} />
                  </div>
                  <button className="btn btn-primary" style={{ marginTop: '1rem', height: '3.5rem' }}>REGISTER BUS</button>
               </form>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <StatCard title="Active Fleet" value={buses.length} icon={BusIcon} trend="All Systems GO" color="var(--primary)" />
          <StatCard title="In-Bus Students" value={40-availableSeats} icon={Users} trend="Live Tracking" color="var(--success)" />
          <StatCard title="System Health" value="100%" icon={Activity} trend="Servers Online" color="var(--info)" />
          <StatCard title="Emergencies" value={alerts.filter(a=>a.type==='traffic').length} icon={ShieldAlert} trend="Resolved Today" color="var(--error)" />
        </div>

        <div className="grid-cols-2" style={{ gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)' }}>
          <div className="glass-panel" style={{ padding: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
              <h3 style={{ fontWeight: 900, fontSize: '1.5rem' }}>Management Tools</h3>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="btn btn-primary" onClick={() => setShowAddModal(true)} style={{ height: '3rem' }}>
                  <Plus size={18} /> Add New Bus
                </button>
              </div>
            </div>

            <div className="admin-tabs" style={{ display: 'flex', gap: '2rem', borderBottom: '2px solid #f1f5f9', marginBottom: '2rem' }}>
               <button onClick={() => setActiveTab('overview')} className={`tab-btn ${activeTab==='overview' ? 'active' : ''}`} style={{ padding: '1rem', border: 'none', background: 'none', fontWeight: 800, color: activeTab==='overview' ? 'var(--primary)' : '#94a3b8', borderBottom: activeTab==='overview' ? '2px solid var(--primary)' : 'none', cursor: 'pointer', transition: 'all 0.3s' }}>Fleet Overview</button>
               <button onClick={() => setActiveTab('users')} className={`tab-btn ${activeTab==='users' ? 'active' : ''}`} style={{ padding: '1rem', border: 'none', background: 'none', fontWeight: 800, color: activeTab==='users' ? 'var(--primary)' : '#94a3b8', borderBottom: activeTab==='users' ? '2px solid var(--primary)' : 'none', cursor: 'pointer', transition: 'all 0.3s' }}>Manage Personnel</button>
               <button onClick={() => setActiveTab('routes')} className={`tab-btn ${activeTab==='routes' ? 'active' : ''}`} style={{ padding: '1rem', border: 'none', background: 'none', fontWeight: 800, color: activeTab==='routes' ? 'var(--primary)' : '#94a3b8', borderBottom: activeTab==='routes' ? '2px solid var(--primary)' : 'none', cursor: 'pointer', transition: 'all 0.3s' }}>Optimization</button>
            </div>

            <div className="tab-content" style={{ minHeight: '400px' }}>
                {activeTab === 'overview' && (
                   <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {buses.map((bus, idx) => (
                        <div key={idx} className="glass-panel hover-scale" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
                           <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                              <BusIcon color="var(--primary)" />
                              <div>
                                 <p style={{ fontWeight: 800 }}>{bus.number} • {bus.driver}</p>
                                 <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{bus.route} | Capacity: {bus.capacity}</p>
                              </div>
                           </div>
                           <div style={{ textAlign: 'right' }}>
                              <p style={{ fontWeight: 800, color: 'var(--success)' }}>Active</p>
                              <p style={{ fontSize: '0.75rem', color: 'var(--primary-light)', fontWeight: 700 }}>Staff: {bus.staff}</p>
                           </div>
                        </div>
                      ))}
                   </div>
                )}

                {activeTab === 'users' && (
                  <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', padding: '1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <div className="glass-panel" style={{ flex: 1, padding: '1.5rem', textAlign: 'center' }}>
                          <UserCheck size={32} color="var(--primary)" />
                          <h4 style={{ margin: '1rem 0' }}>Drivers</h4>
                          <button onClick={() => navigate('/admin/drivers')} className="btn btn-primary" style={{ width: '100%', fontSize: '0.75rem' }}>VIEW FLEET DRIVERS</button>
                       </div>
                       <div className="glass-panel" style={{ flex: 1, padding: '1.5rem', textAlign: 'center' }}>
                          <Users size={32} color="var(--success)" />
                          <h4 style={{ margin: '1rem 0' }}>Students</h4>
                          <button onClick={() => navigate('/admin/students')} className="btn btn-primary" style={{ width: '100%', fontSize: '0.75rem' }}>MANAGE STUDENTS</button>
                       </div>
                       <div className="glass-panel" style={{ flex: 1, padding: '1.5rem', textAlign: 'center' }}>
                          <ShieldAlert size={32} color="var(--info)" />
                          <h4 style={{ margin: '1rem 0' }}>Staff</h4>
                          <button onClick={() => navigate('/admin/staff')} className="btn btn-primary" style={{ width: '100%', fontSize: '0.75rem' }}>STAFF DIRECTORY</button>
                       </div>
                    </div>
                  </div>
                )}

                {activeTab === 'routes' && (
                  <div className="animate-fade">
                     <div className="glass-panel" style={{ padding: '2rem', background: 'var(--primary)05', border: '1px dashed var(--primary)' }}>
                        <h4 style={{ fontWeight: 800, color: 'var(--primary)' }}>Route Optimization Active</h4>
                        <p style={{ fontSize: '0.875rem', marginTop: '1rem' }}>System is analyzing 12 active routes for peak efficiency...</p>
                        <div style={{ height: '10px', background: 'white', borderRadius: '5px', overflow: 'hidden', marginTop: '1.5rem' }}>
                           <div className="animate-pulse" style={{ width: '75%', height: '100%', background: 'linear-gradient(90deg, var(--primary), var(--primary-light))' }}></div>
                        </div>
                     </div>
                  </div>
                )}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
             <div className="glass-panel" style={{ padding: '2rem' }}>
                <h3 style={{ fontWeight: 900, marginBottom: '2rem' }}>Audit & Reports</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                   <button onClick={() => downloadReport('Students Boarding Log')} className="btn" style={{ background: '#f1f5f9', justifyContent: 'space-between', width: '100%', color: 'var(--text-primary)' }}>
                      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                         <FileText size={18} color="var(--primary)" /> Student Boarding Log
                      </div>
                      <Download size={16} />
                   </button>
                   <button onClick={() => downloadReport('Trip Efficiency Reports')} className="btn" style={{ background: '#f1f5f9', justifyContent: 'space-between', width: '100%', color: 'var(--text-primary)' }}>
                      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                         <PieChart size={18} color="var(--success)" /> Trip Efficiency Reports
                      </div>
                      <Download size={16} />
                   </button>
                </div>
             </div>

             <div className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
                <h3 style={{ fontWeight: 900, marginBottom: '1.5rem' }}>System Feed</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                   {alerts.length === 0 ? (
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>All systems nominal.</p>
                   ) : (
                      alerts.slice(0, 4).map((a, idx) => (
                        <div key={idx} style={{ position: 'relative', paddingLeft: '1.5rem' }}>
                           <div style={{ position: 'absolute', left: 0, top: '4px', width: '8px', height: '8px', background: 'var(--primary-light)', borderRadius: '50%' }}></div>
                           <p style={{ fontSize: '0.875rem', fontWeight: 800 }}>{a.message}</p>
                           <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>{a.type.toUpperCase()} • {new Date(a.timestamp).toLocaleTimeString()}</p>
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

export default AdminDashboard;
