import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, Users, Stethoscope, Calendar, CheckCircle2, Clock, MapPin, Building2, HeartPulse } from 'lucide-react';

const AdminFacility = () => {
  const [stats, setStats] = useState({ patients: 0, doctors: 0, appointments: 0, scheduled: 0, completed: 0, cancelled: 0 });
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get('/api/doctors'),
      axios.get('/api/patients')
    ]).then(([docsRes, patientsRes]) => {
      setDoctors(docsRes.data);
      setStats(prev => ({
        ...prev,
        doctors: docsRes.data.length,
        patients: patientsRes.data.length,
      }));
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const activeDoctors = doctors.filter(d => d.status === 'Active');
  const onLeave = doctors.filter(d => d.status === 'On Leave');
  const specializations = [...new Set(doctors.map(d => d.specialization).filter(Boolean))];

  // Group doctors by wing/location
  const wings = doctors.reduce((acc, doc) => {
    const wing = doc.office_location?.split(',')[0] || 'General';
    if (!acc[wing]) acc[wing] = [];
    acc[wing].push(doc);
    return acc;
  }, {});

  if (loading) return (
    <div className="flex h-[70vh] items-center justify-center">
      <div className="w-12 h-12 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Facility Overview</h1>
        <p className="text-slate-500 mt-1">Hospital capacity, departments, and infrastructure at a glance.</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0"><Users size={22} /></div>
          <div><p className="text-sm text-slate-500 font-medium">Total Patients</p><h3 className="text-2xl font-bold text-slate-800">{stats.patients}</h3></div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center shrink-0"><Stethoscope size={22} /></div>
          <div><p className="text-sm text-slate-500 font-medium">Total Doctors</p><h3 className="text-2xl font-bold text-slate-800">{stats.doctors}</h3></div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0"><CheckCircle2 size={22} /></div>
          <div><p className="text-sm text-slate-500 font-medium">Active Doctors</p><h3 className="text-2xl font-bold text-slate-800">{activeDoctors.length}</h3></div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center shrink-0"><HeartPulse size={22} /></div>
          <div><p className="text-sm text-slate-500 font-medium">Departments</p><h3 className="text-2xl font-bold text-slate-800">{specializations.length}</h3></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Departments / Specializations */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-800">Medical Departments</h2>
            <p className="text-sm text-slate-400 mt-0.5">Specializations currently active in the hospital</p>
          </div>
          <div className="p-6 space-y-3">
            {specializations.length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-6">No department data available.</p>
            ) : (
              specializations.map((spec, idx) => {
                const docsInSpec = doctors.filter(d => d.specialization === spec);
                const activeInSpec = docsInSpec.filter(d => d.status === 'Active').length;
                return (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-brand-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center">
                        <HeartPulse size={16} />
                      </div>
                      <span className="font-medium text-slate-700">{spec}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-500">{docsInSpec.length} doctor{docsInSpec.length !== 1 ? 's' : ''}</span>
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">{activeInSpec} active</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Wings / Locations */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-800">Hospital Wings & Locations</h2>
            <p className="text-sm text-slate-400 mt-0.5">Doctor distribution across facility wings</p>
          </div>
          <div className="p-6 space-y-3">
            {Object.entries(wings).length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-6">No location data available.</p>
            ) : (
              Object.entries(wings).map(([wing, docs], idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-purple-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                      <Building2 size={16} />
                    </div>
                    <span className="font-medium text-slate-700">{wing}</span>
                  </div>
                  <span className="px-2.5 py-0.5 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">
                    {docs.length} doctor{docs.length !== 1 ? 's' : ''}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Doctor Availability Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Doctor Availability Schedule</h2>
            <p className="text-sm text-slate-400 mt-0.5">When each doctor is available for appointments</p>
          </div>
          {onLeave.length > 0 && (
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 text-amber-700 text-xs font-bold rounded-full">
              <Clock size={13} /> {onLeave.length} on leave
            </span>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
                <th className="px-6 py-4 font-medium">Doctor</th>
                <th className="px-6 py-4 font-medium">Specialization</th>
                <th className="px-6 py-4 font-medium">Location</th>
                <th className="px-6 py-4 font-medium">Availability</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {doctors.map(doc => {
                const cfg = { Active: 'bg-emerald-100 text-emerald-700', Inactive: 'bg-slate-100 text-slate-500', 'On Leave': 'bg-amber-100 text-amber-700' }[doc.status] || 'bg-slate-100 text-slate-600';
                return (
                  <tr key={doc.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800">{doc.first_name} {doc.last_name}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{doc.experience_years} yrs exp.</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{doc.specialization}</td>
                    <td className="px-6 py-4 text-slate-500 text-sm">
                      <div className="flex items-center gap-1.5"><MapPin size={13} className="text-slate-400" />{doc.office_location || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-sm">{doc.availability_schedule || 'N/A'}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${cfg}`}>{doc.status || 'Active'}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminFacility;
