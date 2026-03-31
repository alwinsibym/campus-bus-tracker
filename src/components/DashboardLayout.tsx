import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Bus, LayoutDashboard, MapPin, Users, 
  Bell, Settings, LogOut, Menu, X,
  UserCheck, ClipboardList, ShieldAlert
} from 'lucide-react';
import { useBus } from '../context/BusContext';
import './DashboardLayout.css';

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: 'admin' | 'driver' | 'staff' | 'student' | 'parent';
  title: string;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, role, title }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { alerts } = useBus();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = {
    admin: [
      { path: '/admin', icon: LayoutDashboard, label: 'Overview' },
      { path: '/admin/buses', icon: Bus, label: 'Fleet Management' },
      { path: '/admin/drivers', icon: UserCheck, label: 'Drivers' },
      { path: '/admin/students', icon: Users, label: 'Students' },
      { path: '/admin/reports', icon: ClipboardList, label: 'Reports' },
    ],
    driver: [
      { path: '/driver', icon: LayoutDashboard, label: 'Ride Control' },
      { path: '/driver/route', icon: MapPin, label: 'Live Route' },
      { path: '/driver/alerts', icon: ShieldAlert, label: 'Send Alert' },
    ],
    staff: [
      { path: '/staff', icon: LayoutDashboard, label: 'Boarding' },
      { path: '/staff/status', icon: Bus, label: 'Bus Status' },
      { path: '/staff/alerts', icon: Bell, label: 'Broadcast' },
    ],
    student: [
      { path: '/student', icon: MapPin, label: 'Live Track' },
      { path: '/student/seats', icon: Bus, label: 'Seats' },
      { path: '/student/history', icon: ClipboardList, label: 'Trips' },
    ],
    parent: [
      { path: '/parent', icon: MapPin, label: 'Tracking' },
      { path: '/parent/alerts', icon: Bell, label: 'Notifications' },
    ],
  };

  const currentMenu = menuItems[role] || [];

  return (
    <div className="dash-container">
      {/* Mobile Top Header */}
      <header className="dash-mobile-header">
        <button onClick={() => setIsSidebarOpen(true)} className="menu-toggle">
          <Menu size={24} />
        </button>
        <div className="logo-section">
          <Bus size={24} className="logo-icon" />
          <span>SmartTrack</span>
        </div>
        <div className="header-right">
          <div className="notif-badge">
            <Bell size={20} />
            {alerts.length > 0 && <span className="badge-count">{alerts.length}</span>}
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside className={`dash-sidebar ${isSidebarOpen ? 'open' : ''} ${isCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-box">
             <Bus size={32} color="white" />
          </div>
          {!isCollapsed && (
            <div className="logo-text">
              <h3>SmartTrack</h3>
              <p>Fleet Intelligence</p>
            </div>
          )}
          <div className="sidebar-toggles">
            <button onClick={() => setIsCollapsed(!isCollapsed)} className="lg-visible collapse-btn">
               {isCollapsed ? <Menu size={20} /> : <X size={20} />}
            </button>
            <button onClick={() => setIsSidebarOpen(false)} className="close-sidebar lg-hidden">
              <X size={24} />
            </button>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-group">
            <p className="nav-label">Main Menu</p>
            {currentMenu.map((item) => (
              <button
                key={item.path}
                onClick={() => { navigate(item.path); setIsSidebarOpen(false); }}
                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                title={isCollapsed ? item.label : ''}
              >
                <item.icon size={20} />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            ))}
          </div>

          <div className="nav-divider"></div>

          <div className="nav-group">
            <p className="nav-label">Account</p>
            <button className="nav-item" onClick={()=>navigate('/profile')} title={isCollapsed ? 'Profile' : ''}><Settings size={20} /> {!isCollapsed && <span>Profile Settings</span>}</button>
            <button onClick={() => navigate('/')} className="nav-item logout" title={isCollapsed ? 'Sign Out' : ''}>
              <LogOut size={20} /> {!isCollapsed && <span>Sign Out</span>}
            </button>
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="avatar">{role.charAt(0).toUpperCase()}</div>
            {!isCollapsed && (
                <div className="user-meta">
                  <p className="user-name">{role.charAt(0).toUpperCase() + role.slice(1)}</p>
                  <p className="user-role">ID: ST-0422</p>
                </div>
            )}
          </div>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)}></div>}

      {/* Content Area */}
      <main className="dash-main">
        <header className="dash-topbar lg-visible">
          <div className="header-title">
            <h1>{title}</h1>
            <p>Welcome back, {role}!</p>
          </div>
          <div className="header-actions">
            <div className="search-bar lg-visible">
              <input type="text" placeholder="Quick search..." />
            </div>
            <button className="icon-btn notif-btn">
              <Bell size={20} />
              {alerts.length > 0 && <span className="pulse-dot"></span>}
            </button>
            <div className="top-user-avatar">{role.charAt(0).toUpperCase()}</div>
          </div>
        </header>

        <div className="dash-content">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
