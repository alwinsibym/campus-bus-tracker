import { useState } from 'react';
import { 
  ShieldCheck, 
  History, Trash2, Clock, 
  Radio, Megaphone
} from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import { useBus } from '../context/BusContext';
import './MessageCenter.css';

interface MessageCenterProps {
  mode: 'broadcast' | 'notifications';
  role: 'admin' | 'driver' | 'staff' | 'student' | 'parent';
}

const MessageCenter: React.FC<MessageCenterProps> = ({ mode, role }) => {
  const { alerts, addAlert } = useBus();
  const [msg, setMsg] = useState('');
  const [type, setType] = useState<'traffic' | 'late' | 'early' | 'general'>('general');

  const handleSend = () => {
    if (!msg) return;
    addAlert(type, msg);
    setMsg('');
    alert('Broadcast sent to all users!');
  };

  return (
    <DashboardLayout role={role} title={mode === 'broadcast' ? 'Broadcast Center' : 'Safety Notifications'}>
      <div className="msg-container animate-fade">
        <div className="grid-cols-2" style={{ gridTemplateColumns: mode === 'broadcast' ? '1fr 1.5fr' : '1fr' }}>
           
           {mode === 'broadcast' && (
             <div className="glass-panel broadcast-card" style={{ padding: '2.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '2.5rem' }}>
                   <div className="icon-badge"><Radio size={24} color="var(--primary)" /></div>
                   <h3 style={{ fontWeight: 900 }}>Create Announcement</h3>
                </div>

                <div className="form-fields" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                   <div className="field-group">
                      <label>ALERT TYPE</label>
                      <div className="alert-types">
                         {(['traffic', 'late', 'early', 'general'] as const).map(t => (
                           <button 
                             key={t}
                             onClick={() => setType(t)} 
                             className={`type-chip ${type === t ? 'active' : ''} ${t}`}
                           >
                              {t.toUpperCase()}
                           </button>
                         ))}
                      </div>
                   </div>

                   <div className="field-group">
                      <label>MESSAGE CONTENT</label>
                      <textarea 
                        placeholder="Type your safety alert or routine announcement here..." 
                        value={msg}
                        onChange={(e) => setMsg(e.target.value)}
                        className="msg-textarea"
                      />
                   </div>

                   <button onClick={handleSend} className="btn btn-primary" style={{ height: '4rem', width: '100%', fontSize: '1.125rem' }}>
                      <Megaphone size={20} /> SEND BROADCAST
                   </button>
                </div>
             </div>
           )}

           <div className="glass-panel alert-history" style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                 <h3 style={{ fontWeight: 900, display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <History size={20} color="var(--primary)" /> {mode === 'broadcast' ? 'Recently Sent' : 'Live Alerts Inbox'}
                 </h3>
                 <div className="filter-pill"><Clock size={14} /> Last 24 Hours</div>
              </div>

              <div className="alert-list">
                 {alerts.length === 0 ? (
                    <div className="no-alerts">
                       <ShieldCheck size={48} />
                       <p>All systems nominal. No active alerts.</p>
                    </div>
                 ) : (
                    alerts.map((a, idx) => (
                      <div key={idx} className={`alert-item animate-fade ${a.type}`} style={{ animationDelay: `${idx * 0.1}s` }}>
                         <div className="alert-header">
                            <span className="alert-type-badge">{a.type.toUpperCase()}</span>
                            <span className="alert-time">{new Date(a.timestamp).toLocaleTimeString()}</span>
                         </div>
                         <p className="alert-msg">{a.message}</p>
                         <div className="alert-footer">
                            <span style={{ fontSize: '0.625rem', fontWeight: 800, color: 'var(--text-muted)' }}>ID: #{a.id.slice(0, 4)} • PRIORITY HIGH</span>
                            {mode === 'broadcast' && <button className="icon-btn" style={{ background: 'transparent' }}><Trash2 size={14} /></button>}
                         </div>
                      </div>
                    ))
                 )}
              </div>
           </div>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default MessageCenter;
