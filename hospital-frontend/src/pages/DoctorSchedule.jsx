import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle, Filter } from 'lucide-react';

const statusColors = {
  Scheduled: 'bg-blue-100 text-blue-700',
  Completed: 'bg-emerald-100 text-emerald-700',
  Cancelled: 'bg-rose-100 text-rose-600',
  'No-Show': 'bg-slate-100 text-slate-500',
};

const DoctorSchedule = () => {
  const { searchTerm = '' } = useOutletContext() || {};
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  const doctorId = localStorage.getItem('doctorId');

  const fetchSchedule = async () => {
    if (!doctorId) { setLoading(false); return; }
    try {
      const res = await axios.get(`/api/doctors/${doctorId}/dashboard`);
      if (res.data.Appointments) {
        setAppointments(res.data.Appointments.map(app => ({
          id: app.id,
          patient: `${app.Patient?.first_name} ${app.Patient?.last_name}`,
          patientId: app.patient_id,
          type: app.notes || 'General Consultation',
          date: new Date(app.appointment_date).toLocaleDateString(),
          time: new Date(app.appointment_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          rawDate: new Date(app.appointment_date),
          status: app.status,
        })).sort((a, b) => b.rawDate - a.rawDate));
      }
    } catch (err) {
      console.error('Failed to fetch schedule:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSchedule(); }, []);

  const handleUpdateStatus = async (appointmentId, newStatus) => {
    try {
      await axios.put(`/api/doctors/${doctorId}/appointments/${appointmentId}/status`, { status: newStatus });
      setAppointments(prev => prev.map(apt =>
        apt.id === appointmentId ? { ...apt, status: newStatus } : apt
      ));
    } catch (err) {
      alert('Could not update status. Please try again.');
    }
  };

  const filtered = appointments
    .filter(a => filter === 'All' || a.status === filter)
    .filter(a =>
      a.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.type.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const tabs = ['All', 'Scheduled', 'Completed', 'Cancelled'];

  if (loading) return (
    <div className="flex h-[70vh] items-center justify-center">
      <div className="w-12 h-12 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Appointment Schedule</h1>
        <p className="text-slate-500 mt-1">Full view of all your appointments and their status.</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', count: appointments.length, color: 'text-slate-800', bg: 'bg-slate-50' },
          { label: 'Scheduled', count: appointments.filter(a => a.status === 'Scheduled').length, color: 'text-blue-700', bg: 'bg-blue-50' },
          { label: 'Completed', count: appointments.filter(a => a.status === 'Completed').length, color: 'text-emerald-700', bg: 'bg-emerald-50' },
          { label: 'Cancelled', count: appointments.filter(a => a.status === 'Cancelled').length, color: 'text-rose-600', bg: 'bg-rose-50' },
        ].map(stat => (
          <div key={stat.label} className={`${stat.bg} rounded-2xl p-5 border border-transparent`}>
            <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            <h3 className={`text-3xl font-bold mt-1 ${stat.color}`}>{stat.count}</h3>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 bg-white p-1.5 rounded-xl border border-slate-100 shadow-sm w-fit">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === tab ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16 px-6">
            <Calendar className="mx-auto h-14 w-14 text-slate-200 mb-4" />
            <h3 className="text-lg font-semibold text-slate-700">No appointments found</h3>
            <p className="text-slate-400 mt-1">{filter !== 'All' ? `No ${filter.toLowerCase()} appointments.` : 'Your schedule is clear.'}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
                  <th className="px-6 py-4 font-medium">Patient</th>
                  <th className="px-6 py-4 font-medium">Reason / Notes</th>
                  <th className="px-6 py-4 font-medium">Date & Time</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(apt => (
                  <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-800">{apt.patient}</td>
                    <td className="px-6 py-4 text-slate-600 text-sm max-w-xs truncate">{apt.type}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-700">{apt.date}</div>
                      <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <Clock size={12} /> {apt.time}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 text-xs font-bold rounded-full ${statusColors[apt.status] || 'bg-slate-100 text-slate-600'}`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {apt.status === 'Scheduled' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleUpdateStatus(apt.id, 'Completed')}
                            className="p-2 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                            title="Mark Completed"
                          >
                            <CheckCircle size={18} />
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(apt.id, 'Cancelled')}
                            className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Cancel"
                          >
                            <XCircle size={18} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorSchedule;
