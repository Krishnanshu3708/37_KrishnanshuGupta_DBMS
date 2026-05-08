import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Activity, Stethoscope, Calendar, CheckCircle2, Clock, XCircle, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ patients: 0, doctors: 0 });
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get('/api/doctors'),
      axios.get('/api/patients'),
    ]).then(([docsRes, patientsRes]) => {
      setDoctors(docsRes.data);
      setStats({
        patients: patientsRes.data.length,
        doctors: docsRes.data.length,
      });
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const activeDoctors = doctors.filter(d => d.status === 'Active').length;
  const specializations = [...new Set(doctors.map(d => d.specialization).filter(Boolean))];

  const StatCard = ({ icon: Icon, label, value, colorClass, sub }) => (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass}`}>
          <Icon size={24} />
        </div>
        <TrendingUp size={16} className="text-emerald-400" />
      </div>
      <h3 className="text-slate-500 text-sm font-medium mb-1">{label}</h3>
      <p className="text-3xl font-bold text-slate-800">{loading ? '—' : value}</p>
      {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Hospital Administration</h1>
        <p className="text-slate-500 mt-1">Live system overview and analytics.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard icon={Users} label="Registered Patients" value={stats.patients} sub="Total in database" colorClass="bg-blue-50 text-blue-600" />
        <StatCard icon={Stethoscope} label="Total Doctors" value={stats.doctors} sub={`${activeDoctors} currently active`} colorClass="bg-brand-50 text-brand-600" />
        <StatCard icon={Activity} label="Departments" value={specializations.length} sub="Medical specializations" colorClass="bg-purple-50 text-purple-600" />
        <StatCard icon={CheckCircle2} label="Active Doctors" value={activeDoctors} sub="Available for appointments" colorClass="bg-emerald-50 text-emerald-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2">
        {/* Doctor Status Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-800">Doctor Status Overview</h2>
          </div>
          <div className="p-6 space-y-4">
            {[
              { label: 'Active', count: doctors.filter(d => d.status === 'Active').length, color: 'bg-emerald-500', icon: <CheckCircle2 size={16} className="text-emerald-600" />, bg: 'bg-emerald-50' },
              { label: 'On Leave', count: doctors.filter(d => d.status === 'On Leave').length, color: 'bg-amber-400', icon: <Clock size={16} className="text-amber-600" />, bg: 'bg-amber-50' },
              { label: 'Inactive', count: doctors.filter(d => d.status === 'Inactive').length, color: 'bg-slate-400', icon: <XCircle size={16} className="text-slate-500" />, bg: 'bg-slate-50' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-4">
                <div className={`w-9 h-9 rounded-lg ${item.bg} flex items-center justify-center shrink-0`}>{item.icon}</div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm font-medium text-slate-700">{item.label}</span>
                    <span className="text-sm font-bold text-slate-800">{item.count}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full transition-all duration-700`}
                      style={{ width: doctors.length > 0 ? `${(item.count / doctors.length) * 100}%` : '0%' }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Specialization List */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-800">Medical Specializations</h2>
          </div>
          <div className="p-6">
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map(i => <div key={i} className="h-10 bg-slate-100 rounded-xl animate-pulse" />)}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2">
                {specializations.map((spec, i) => (
                  <div key={i} className="flex items-center justify-between px-4 py-2.5 bg-slate-50 rounded-xl">
                    <span className="text-sm font-medium text-slate-700">{spec}</span>
                    <span className="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">
                      {doctors.filter(d => d.specialization === spec).length} Dr.
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
