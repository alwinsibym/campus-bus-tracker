import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import StudentDashboard from './components/StudentDashboard';
import DriverDashboard from './components/DriverDashboard';
import StaffDashboard from './components/StaffDashboard';
import ParentDashboard from './components/ParentDashboard';
import Profile from './components/Profile';
import AdminManagement from './components/AdminManagement';
import MessageCenter from './components/MessageCenter';
import TripHistory from './components/TripHistory';
import { BusProvider } from './context/BusContext';
import './App.css';

function App() {
  return (
    <BusProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/buses" element={<AdminManagement type="buses" />} />
          <Route path="/admin/drivers" element={<AdminManagement type="drivers" />} />
          <Route path="/admin/students" element={<AdminManagement type="students" />} />
          <Route path="/admin/staff" element={<AdminManagement type="staff" />} />
          <Route path="/admin/reports" element={<AdminDashboard />} />
          <Route path="/admin/profile" element={<Profile />} />

          {/* Driver Routes */}
          <Route path="/driver" element={<DriverDashboard />} />
          <Route path="/driver/route" element={<DriverDashboard />} />
          <Route path="/driver/alerts" element={<MessageCenter mode="broadcast" role="driver" />} />
          <Route path="/driver/profile" element={<Profile />} />

          {/* Student Routes */}
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/seats" element={<StudentDashboard />} />
          <Route path="/student/history" element={<TripHistory />} />
          <Route path="/student/profile" element={<Profile />} />

          {/* Staff Routes */}
          <Route path="/staff" element={<StaffDashboard />} />
          <Route path="/staff/status" element={<StaffDashboard />} />
          <Route path="/staff/alerts" element={<MessageCenter mode="broadcast" role="staff" />} />
          <Route path="/staff/profile" element={<Profile />} />

          {/* Parent Routes */}
          <Route path="/parent" element={<ParentDashboard />} />
          <Route path="/parent/alerts" element={<MessageCenter mode="notifications" role="parent" />} />
          <Route path="/parent/profile" element={<Profile />} />

          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </BusProvider>
  );
}

export default App;
