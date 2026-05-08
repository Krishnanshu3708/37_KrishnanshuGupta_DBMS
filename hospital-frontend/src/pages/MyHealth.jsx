import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { Activity, Heart, User, Calendar, MapPin, Phone, Mail, Shield, AlertCircle } from 'lucide-react';

const MyHealth = () => {
  const { searchTerm = '' } = useOutletContext() || {};
  const [patientData, setPatientData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const patientId = localStorage.getItem('patientId');
    if (!patientId) { setLoading(false); return; }
    axios.get(`/api/patients/${patientId}/history`)
      .then(res => {
        setPatientData(res.data);
        if (res.data.Appointments) setAppointments(res.data.Appointments);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex h-[70vh] items-center justify-center">
      <div className="w-12 h-12 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
    </div>
  );

  if (!patientData) return (
    <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
      <AlertCircle className="text-slate-300" size={48} />
      <p className="text-slate-500">Unable to load health profile. Please log in again.</p>
    </div>
  );

  const completedVisits = appointments.filter(a => a.status === 'Completed').length;
  const scheduledVisits = appointments.filter(a => a.status === 'Scheduled').length;
  const lastVisit = appointments.find(a => a.status === 'Completed');

  const infoFields = [
    { icon: <User size={18} />, label: 'Full Name', value: `${patientData.first_name} ${patientData.last_name}` },
    { icon: <Calendar size={18} />, label: 'Date of Birth', value: patientData.date_of_birth ? new Date(patientData.date_of_birth).toLocaleDateString() : 'Not provided' },
    { icon: <Heart size={18} />, label: 'Gender', value: patientData.gender || 'Not specified' },
    { icon: <Phone size={18} />, label: 'Phone', value: patientData.phone || 'Not provided' },
    { icon: <Mail size={18} />, label: 'Email', value: patientData.email },
    { icon: <MapPin size={18} />, label: 'Location', value: [patientData.city, patientData.state].filter(Boolean).join(', ') || 'Not provided' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">My Health Profile</h1>
        <p className="text-slate-500 mt-1">Personal details and medical overview.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0"><Activity size={24} /></div>
          <div><p className="text-sm text-slate-500 font-medium">Total Visits</p><h3 className="text-2xl font-bold text-slate-800">{appointments.length}</h3></div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center shrink-0"><Calendar size={24} /></div>
          <div><p className="text-sm text-slate-500 font-medium">Upcoming</p><h3 className="text-2xl font-bold text-slate-800">{scheduledVisits}</h3></div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center shrink-0"><Shield size={24} /></div>
          <div><p className="text-sm text-slate-500 font-medium">Completed</p><h3 className="text-2xl font-bold text-slate-800">{completedVisits}</h3></div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50"><h2 className="text-lg font-bold text-slate-800">Personal Information</h2></div>
          <div className="p-6 space-y-4">
            {infoFields.map((field, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-lg bg-slate-50 text-slate-400 flex items-center justify-center shrink-0">{field.icon}</div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">{field.label}</p>
                  <p className="text-sm font-semibold text-slate-700">{field.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50"><h2 className="text-lg font-bold text-slate-800">Medical History & Notes</h2></div>
          <div className="p-6">
            {patientData.medical_history ? (
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">{patientData.medical_history}</p>
            ) : (
              <div className="text-center py-8 text-slate-400">
                <Shield className="mx-auto mb-3" size={32} />
                <p className="text-sm">No medical history on record.</p>
              </div>
            )}
            {patientData.emergency_contact_name && (
              <div className="mt-6 pt-6 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2"><AlertCircle size={16} className="text-rose-400" /> Emergency Contact</h4>
                <p className="text-sm font-semibold text-slate-700">{patientData.emergency_contact_name}</p>
                <p className="text-sm text-slate-500">{patientData.emergency_contact_phone}</p>
              </div>
            )}
            {lastVisit && (
              <div className="mt-6 pt-6 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-700 mb-2">Last Visit</h4>
                <p className="text-sm text-slate-500">{new Date(lastVisit.appointment_date).toLocaleDateString()}</p>
                <p className="text-sm text-slate-500 mt-0.5">Notes: {lastVisit.notes || 'None'}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyHealth;
