import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { Users, Stethoscope, CheckCircle2, Clock, XCircle, Search, Mail, Phone, MapPin, Award } from 'lucide-react';

const statusConfig = {
  Active: { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: <CheckCircle2 size={13} /> },
  Inactive: { bg: 'bg-slate-100', text: 'text-slate-500', icon: <XCircle size={13} /> },
  'On Leave': { bg: 'bg-amber-100', text: 'text-amber-700', icon: <Clock size={13} /> },
};

const AdminDoctors = () => {
  const { searchTerm = '' } = useOutletContext() || {};
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    axios.get('/api/doctors')
      .then(res => setDoctors(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = doctors
    .filter(d => filter === 'All' || d.status === filter)
    .filter(d =>
      `${d.first_name} ${d.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (d.specialization || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (d.email || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

  const specializations = [...new Set(doctors.map(d => d.specialization).filter(Boolean))];

  if (loading) return (
    <div className="flex h-[70vh] items-center justify-center">
      <div className="w-12 h-12 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Manage Doctors</h1>
        <p className="text-slate-500 mt-1">View and manage all registered doctors in the system.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm text-slate-500 font-medium">Total Doctors</p>
          <h3 className="text-3xl font-bold text-slate-800 mt-1">{doctors.length}</h3>
        </div>
        <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100">
          <p className="text-sm text-emerald-600 font-medium">Active</p>
          <h3 className="text-3xl font-bold text-emerald-700 mt-1">{doctors.filter(d => d.status === 'Active').length}</h3>
        </div>
        <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100">
          <p className="text-sm text-amber-600 font-medium">On Leave</p>
          <h3 className="text-3xl font-bold text-amber-700 mt-1">{doctors.filter(d => d.status === 'On Leave').length}</h3>
        </div>
        <div className="bg-brand-50 p-5 rounded-2xl border border-brand-100">
          <p className="text-sm text-brand-600 font-medium">Specializations</p>
          <h3 className="text-3xl font-bold text-brand-700 mt-1">{specializations.length}</h3>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 bg-white p-1.5 rounded-xl border border-slate-100 shadow-sm w-fit">
        {['All', 'Active', 'On Leave', 'Inactive'].map(tab => (
          <button key={tab} onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === tab ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Doctor Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
          <Stethoscope className="mx-auto h-14 w-14 text-slate-200 mb-4" />
          <h3 className="text-lg font-semibold text-slate-700">No doctors found</h3>
          <p className="text-slate-400 mt-1">{searchTerm ? 'Try a different search term.' : `No doctors with status "${filter}".`}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(doc => {
            const cfg = statusConfig[doc.status] || statusConfig.Active;
            return (
              <div key={doc.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md hover:border-brand-200 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
                      {(doc.first_name || 'D').charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">{doc.first_name} {doc.last_name}</h3>
                      <p className="text-sm text-brand-600 font-medium">{doc.specialization}</p>
                    </div>
                  </div>
                  <span className={`flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-full ${cfg.bg} ${cfg.text}`}>
                    {cfg.icon} {doc.status || 'Active'}
                  </span>
                </div>

                <div className="space-y-2.5 text-sm border-t border-slate-50 pt-4">
                  {doc.email && (
                    <div className="flex items-center gap-2.5 text-slate-600">
                      <Mail size={14} className="text-slate-400 shrink-0" />
                      <span className="truncate">{doc.email}</span>
                    </div>
                  )}
                  {doc.phone && (
                    <div className="flex items-center gap-2.5 text-slate-600">
                      <Phone size={14} className="text-slate-400 shrink-0" />
                      <span>{doc.phone}</span>
                    </div>
                  )}
                  {doc.office_location && (
                    <div className="flex items-center gap-2.5 text-slate-600">
                      <MapPin size={14} className="text-slate-400 shrink-0" />
                      <span>{doc.office_location}</span>
                    </div>
                  )}
                  {doc.experience_years && (
                    <div className="flex items-center gap-2.5 text-slate-600">
                      <Award size={14} className="text-slate-400 shrink-0" />
                      <span>{doc.experience_years} years experience</span>
                    </div>
                  )}
                  {doc.availability_schedule && (
                    <div className="mt-3 px-3 py-2 bg-slate-50 rounded-lg text-xs text-slate-500">
                      <span className="font-semibold text-slate-600">Availability: </span>{doc.availability_schedule}
                    </div>
                  )}
                  {doc.qualifications && (
                    <div className="px-3 py-2 bg-brand-50 rounded-lg text-xs text-brand-700">
                      {doc.qualifications}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminDoctors;
