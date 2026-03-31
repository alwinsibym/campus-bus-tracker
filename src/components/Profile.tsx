import React, { useState } from 'react';
import { 
  User, Mail, Phone, MapPin, 
  Droplet, Shield, Edit3, Save, Camera 
} from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import { useBus } from '../context/BusContext';
import './Profile.css';

const Profile = () => {
  const { profile, updateProfile, role } = useBus();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profile);

  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <DashboardLayout role={role || 'student'} title="Personal Profile Profile">
      <div className="profile-container glass-panel animate-fade">
        <div className="profile-header">
           <div className="profile-avatar-box">
              <img src={profile.profileImage} alt="Profile" className="profile-img" />
              {isEditing && (
                <button className="change-avatar-btn"><Camera size={14} /></button>
              )}
           </div>
           <div className="profile-title-box">
              <h2>{profile.name}</h2>
              <p className="profile-role-badge">{role?.toUpperCase()}</p>
           </div>
           <button 
             onClick={() => isEditing ? handleSave() : setIsEditing(true)} 
             className={`btn ${isEditing ? 'btn-accent' : 'btn-primary'}`}
             style={{ marginLeft: 'auto', gap: '0.5rem' }}
           >
              {isEditing ? <><Save size={18} /> Save Changes</> : <><Edit3 size={18} /> Edit Profile</>}
           </button>
        </div>

        <div className="profile-grid">
           {/* Section 1: Basic Info */}
           <div className="profile-section">
              <h3><User size={18} /> Basic Information</h3>
              <div className="info-fields">
                 <div className="field">
                    <label>FULL NAME</label>
                    <input name="name" disabled={!isEditing} value={formData.name} onChange={handleChange} />
                 </div>
                 <div className="field">
                    <label>EMAIL ADDRESS</label>
                    <input name="emailId" disabled={!isEditing} value={formData.emailId} onChange={handleChange} />
                    <Mail className="field-icon" size={16} />
                 </div>
                 <div className="field">
                    <label>PRIMARY CONTACT</label>
                    <input name="contact" disabled={!isEditing} value={formData.contact} onChange={handleChange} />
                    <Phone className="field-icon" size={16} />
                 </div>
                 <div className="field">
                    <label>ALTERNATE NUMBER</label>
                    <input name="alternateNumber" disabled={!isEditing} value={formData.alternateNumber} onChange={handleChange} />
                 </div>
              </div>
           </div>

           {/* Section 2: Health & Safety */}
           <div className="profile-section">
              <h3><Droplet size={18} /> Health & Safety</h3>
              <div className="info-fields">
                 <div className="field">
                    <label>BLOOD TYPE</label>
                    <input name="bloodType" disabled={!isEditing} value={formData.bloodType} onChange={handleChange} />
                    <Droplet className="field-icon" size={16} />
                 </div>
                 <div className="field">
                    <label>EMERGENCY CONTACT NAME</label>
                    <input name="emergencyContactName" disabled={!isEditing} value={formData.emergencyContactName} onChange={handleChange} />
                 </div>
                 <div className="field">
                    <label>EMERGENCY CONTACT NUMBER</label>
                    <input name="emergencyContactNumber" disabled={!isEditing} value={formData.emergencyContactNumber} onChange={handleChange} />
                    <Phone className="field-icon" size={16} />
                 </div>
              </div>
           </div>

           {/* Section 3: Role Specific (Family) */}
           <div className="profile-section">
              <h3><Shield size={18} /> {role === 'student' ? 'Parent Information' : 'Relative Information'}</h3>
              <div className="info-fields">
                 {role === 'student' ? (
                   <>
                     <div className="field">
                        <label>PARENT NAME</label>
                        <input name="parentName" disabled={!isEditing} value={formData.parentName || ''} onChange={handleChange} />
                     </div>
                     <div className="field">
                        <label>PARENT CONTACT</label>
                        <input name="parentNumber" disabled={!isEditing} value={formData.parentNumber || ''} onChange={handleChange} />
                     </div>
                   </>
                 ) : (
                    <>
                      <div className="field">
                        <label>RELATIVE NAME</label>
                        <input name="relativeName" disabled={!isEditing} value={formData.relativeName || ''} onChange={handleChange} />
                     </div>
                     <div className="field">
                        <label>RELATIVE CONTACT</label>
                        <input name="relativeNumber" disabled={!isEditing} value={formData.relativeNumber || ''} onChange={handleChange} />
                     </div>
                    </>
                 )}
              </div>
           </div>

           {/* Section 4: Address */}
           <div className="profile-section full-width">
              <h3><MapPin size={18} /> Permanent Address</h3>
              <div className="info-fields">
                <textarea 
                  name="address" 
                  disabled={!isEditing} 
                  value={formData.address} 
                  onChange={handleChange}
                  style={{ width: '100%', height: '80px', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
              </div>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
