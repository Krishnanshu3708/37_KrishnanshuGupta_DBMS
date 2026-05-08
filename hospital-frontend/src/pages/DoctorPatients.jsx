import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { Users, Calendar, Activity, AlertCircle, Search } from 'lucide-react';

const DoctorPatients = () => {
  const { searchTerm = '' } = useOutletContext() || {};
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const doctorId = localStorage.getItem('doctorId');
    if (!doctorId) { setLoading(false); return; }

    axios.get(`/api/doctors/${doctorId}/dashboard`)
      .then(res => {
        if (res.data.Appointments) {
          // Extract unique patients from appointment list
          const patientMap = new Map();
          res.data.Appointments.forEach(app => {
            if (app.Patient && !patientMap.has(app.patient_id)) {
              patientMap.set(app.patient_id, {
                id: app.patient_id,
                name: `${app.Patient.first_name} ${app.Patient.last_name}`,
                email: app.Patient.email,
                gender: app.Patient.gender,
                phone: app.Patient.phone,
                visits: res.data.Appointments.filter(a => a.patient_id === app.patient_id).length,
                lastVisit: res.data.Appointments
                  .filter(a => a.patient_id === app.patient_id)
                  .sort((a, b) => new Date(b.appointment_date) - new Date(a.appointment_date))[0]?.appointment_date,
                lastStatus: res.data.Appointments
                  .filter(a => a.patient_id === app.patient_id)
                  .sort((a, b) => new Date(b.appointment_date) - new Date(a.appointment_date))[0]?.status,
              });
            }
          });
          setPatients(Array.from(patientMap.values()));
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.email || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const statusColors = {
    Scheduled: 'bg-blue-100 text-blue-700',
    Completed: 'bg-emerald-100 text-emerald-700',
    Cancelled: 'bg-rose-100 text-rose-600',
    'No-Show': 'bg-slate-100 text-slate-500',
  };

  if (loading) return (
    <div className="flex h-[70vh] items-center justify-center">
      <div className="w-12 h-12 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">My Patients</h1>
        <p className="text-slate-500 mt-1">All patients who have had appointments with you.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center shrink-0">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Total Patients</p>
            <h3 className="text-2xl font-bold text-slate-800">{patients.length}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Total Visits</p>
            <h3 className="text-2xl font-bold text-slate-800">
              {patients.reduce((acc, p) => acc + p.visits, 0)}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Active Patients</p>
            <h3 className="text-2xl font-bold text-slate-800">
              {patients.filter(p => p.lastStatus === 'Scheduled').length}
            </h3>
          </div>
        </div>
      </div>

      {/* Patients Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
          <Users className="mx-auto h-14 w-14 text-slate-200 mb-4" />
          <h3 className="text-lg font-semibold text-slate-700">No Patients Found</h3>
          <p className="text-slate-400 mt-1">
            {searchTerm ? 'No patients match your search.' : 'Patients will appear here once appointments are booked.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(patient => (
            <div key={patient.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md hover:border-brand-200 transition-all">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
                  {patient.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{patient.name}</h3>
                  <p className="text-sm text-slate-400">{patient.gender || 'Gender not specified'}</p>
                </div>
              </div>

              <div className="space-y-2.5 text-sm border-t border-slate-50 pt-4">
                {patient.email && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Email</span>
                    <span className="font-medium text-slate-700 truncate max-w-[160px]">{patient.email}</span>
                  </div>
                )}
                {patient.phone && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Phone</span>
                    <span className="font-medium text-slate-700">{patient.phone}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Visits</span>
                  <span className="font-bold text-slate-800">{patient.visits}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Last Visit</span>
                  <span className="font-medium text-slate-700">
                    {patient.lastVisit ? new Date(patient.lastVisit).toLocaleDateString() : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Last Status</span>
                  <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${statusColors[patient.lastStatus] || 'bg-slate-100 text-slate-600'}`}>
                    {patient.lastStatus || 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DoctorPatients;
