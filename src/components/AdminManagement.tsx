import { useState } from 'react';
import { 
  Bus, Search, 
  Filter, Plus, Download, MoreVertical,
  Activity, MapPin, Mail, Phone, ArrowUpRight
} from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import { useBus } from '../context/BusContext';
import './AdminManagement.css';

interface ManagementPageProps {
  type: 'students' | 'drivers' | 'staff' | 'buses';
}

const AdminManagement: React.FC<ManagementPageProps> = ({ type }) => {
  const { buses } = useBus();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock Data for Students, Drivers, Staff
  const dataMap: Record<string, any[]> = {
    students: [
      { id: 'STU-101', name: 'Arun V.', email: 'arun@college.net', phone: '9876543210', route: 'Campus Loop A', status: 'Active' },
      { id: 'STU-102', name: 'Meera S.', email: 'meera@college.net', phone: '9123456789', route: 'North Gate', status: 'Active' },
      { id: 'STU-103', name: 'Rahul K.', email: 'rahul@college.net', phone: '9988776655', route: 'City Line', status: 'Suspended' },
      { id: 'STU-104', name: 'Sneha J.', email: 'sneha@college.net', phone: '9888776655', route: 'West Hub', status: 'Active' },
    ],
    drivers: [
      { id: 'DRV-01', name: 'Rahul Kumar', email: 'driver1@college.net', phone: '8877665544', bus: 'KA-01-F-1234', experience: '8 Years', status: 'On Duty' },
      { id: 'DRV-02', name: 'Sameer V.', email: 'driver2@college.net', phone: '8811223344', bus: 'KA-01-F-5678', experience: '5 Years', status: 'Off Duty' },
      { id: 'DRV-03', name: 'Vikas J.', email: 'driver3@college.net', phone: '8800112233', bus: 'KA-01-F-9999', experience: '12 Years', status: 'On Duty' },
    ],
    staff: [
      { id: 'STF-01', name: 'Anita K.', email: 'staff1@college.net', phone: '7766554433', lab: 'Central Lab', duty: 'Morning', status: 'Active' },
      { id: 'STF-02', name: 'Sunil G.', email: 'staff2@college.net', phone: '7711223344', lab: 'Bus Depot', duty: 'Evening', status: 'On Leave' },
    ],
    buses: buses.map(b => ({ ...b, status: 'Active' }))
  };

  const getFilteredData = () => {
    let list = dataMap[type] || [];
    if (searchTerm) {
      list = list.filter((item: any) => 
        item.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.number?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filterStatus !== 'all') {
      list = list.filter((item: any) => item.status?.toLowerCase() === filterStatus.toLowerCase());
    }
    return list;
  };

  const filteredData = getFilteredData();

  return (
    <DashboardLayout role="admin" title={`${type.charAt(0).toUpperCase() + type.slice(1)} Management`}>
      <div className="mgmt-container animate-fade">
        {/* Header Actions */}
        <div className="mgmt-header glass-panel">
           <div className="search-box">
              <Search size={18} />
              <input 
                type="text" 
                placeholder={`Search ${type}...`} 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
           <div className="filter-group">
              <div className="filter-select">
                <Filter size={16} />
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                   <option value="all">All Status</option>
                   <option value="active">Active</option>
                   <option value="suspended">Suspended</option>
                   <option value="on duty">On Duty</option>
                </select>
              </div>
              <button className="btn btn-primary"><Plus size={18} /> Add New</button>
              <button className="icon-btn"><Download size={18} /></button>
           </div>
        </div>

        {/* Data Table */}
        <div className="glass-panel mgmt-table-box">
           <table className="mgmt-table">
              <thead>
                 <tr>
                    <th>ID / OBJECT</th>
                    <th>CONTACT / DETAILS</th>
                    <th>ASSIGNMENT</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                 </tr>
              </thead>
              <tbody>
                 {filteredData.length === 0 ? (
                    <tr>
                       <td colSpan={5} className="no-data">No matching {type} found.</td>
                    </tr>
                 ) : (
                    filteredData.map((item: any, idx: number) => (
                      <tr key={idx}>
                         <td>
                            <div className="table-obj">
                               <div className="obj-icon"><Activity size={18} /></div>
                               <div>
                                  <p className="obj-name">{item.name || item.number}</p>
                                  <p className="obj-id">{item.id}</p>
                               </div>
                            </div>
                         </td>
                         <td>
                            <div className="table-details">
                               <p><Mail size={12} /> {item.email || 'N/A'}</p>
                               <p><Phone size={12} /> {item.phone || 'N/A'}</p>
                            </div>
                         </td>
                         <td>
                            <div className="table-assign">
                               <p><MapPin size={12} /> {item.route || item.bus || item.lab || 'Unassigned'}</p>
                               <span>{item.duty || item.experience || 'Standard'}</span>
                            </div>
                         </td>
                         <td>
                            <span className={`badge ${item.status?.toLowerCase().includes('active') || item.status?.toLowerCase().includes('duty') ? 'badge-success' : 'badge-warning'}`}>
                               {item.status}
                            </span>
                         </td>
                         <td>
                            <button className="icon-btn"><MoreVertical size={16} /></button>
                            <button className="icon-btn"><ArrowUpRight size={16} /></button>
                         </td>
                      </tr>
                    ))
                 )}
              </tbody>
           </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminManagement;
