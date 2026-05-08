import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { Calendar, Clock, Plus, X } from 'lucide-react';

const statusColors = {
  Scheduled: 'bg-blue-100 text-blue-700',
  Completed: 'bg-emerald-100 text-emerald-700',
  Cancelled: 'bg-rose-100 text-rose-600',
  'No-Show': 'bg-slate-100 text-slate-600',
};

const AppointmentsList = () => {
  const { searchTerm = '' } = useOutletContext() || {};
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [doctor, setDoctor] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const patientId = localStorage.getItem('patientId');

  const fetchData = async () => {
    if (!patientId) { setLoading(false); return; }
    try {
      const [histRes, docsRes] = await Promise.all([
        axios.get(`/api/patients/${patientId}/history`),
        axios.get('/api/doctors')
      ]);
      if (histRes.data.Appointments) {
        setAppointments(histRes.data.Appointments.map(app => ({
          id: app.id,
          doctor: `${app.Doctor?.first_name} ${app.Doctor?.last_name}`,
          spec: app.Doctor?.specialization || 'General',
          date: new Date(app.appointment_date).toLocaleDateString(),
          time: new Date(app.appointment_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: app.status,
          notes: app.notes
        })).sort((a, b) => b.id - a.id));
      }
      setAvailableDoctors(docsRes.data);
      if (docsRes.data.length > 0) setDoctor(docsRes.data[0].id.toString());
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleBook = async (e) => {
    e.preventDefault();
    setBookingError('');
    setIsSubmitting(true);
    try {
      await axios.post(`/api/patients/${patientId}/appointments`, {
        doctor_id: doctor, appointment_date: date, appointment_time: time, reason_for_visit: reason
      });
      setShowBookingModal(false);
      setDate(''); setTime(''); setReason('');
      await fetchData();
    } catch (err) {
      setBookingError(err.response?.data?.error || 'Booking failed.');
    } finally { setIsSubmitting(false); }
  };

  const filtered = appointments
    .filter(a => filter === 'All' || a.status === filter)
    .filter(a => a.doctor.toLowerCase().includes(searchTerm.toLowerCase()) || a.spec.toLowerCase().includes(searchTerm.toLowerCase()));

  if (loading) return (
    <div className="flex h-[70vh] items-center justify-center">
      <div className="w-12 h-12 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">My Appointments</h1>
          <p className="text-slate-500 mt-1">Complete history and upcoming schedule.</p>
        </div>
        <button onClick={() => setShowBookingModal(true)} className="bg-brand-600 hover:bg-brand-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-lg shadow-brand-500/20 flex items-center gap-2">
          <Plus size={18} /> Book Appointment
        </button>
      </div>

      <div className="flex gap-2 bg-white p-1.5 rounded-xl border border-slate-100 shadow-sm w-fit">
        {['All', 'Scheduled', 'Completed', 'Cancelled'].map(tab => (
          <button key={tab} onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === tab ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16 px-6">
            <Calendar className="mx-auto h-14 w-14 text-slate-200 mb-4" />
            <h3 className="text-lg font-semibold text-slate-700">No appointments found</h3>
            <p className="text-slate-400 mt-1">{filter !== 'All' ? `No ${filter.toLowerCase()} appointments.` : "You haven't booked any appointments yet."}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
                  <th className="px-6 py-4 font-medium">Doctor</th>
                  <th className="px-6 py-4 font-medium">Reason</th>
                  <th className="px-6 py-4 font-medium">Date & Time</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(apt => (
                  <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800">{apt.doctor}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{apt.spec}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-sm max-w-xs truncate">{apt.notes || 'General Consultation'}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-700">{apt.date}</div>
                      <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5"><Clock size={12} />{apt.time}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 text-xs font-bold rounded-full ${statusColors[apt.status] || 'bg-slate-100 text-slate-600'}`}>{apt.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-slate-900/40 p-4 animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-slate-100 overflow-hidden animate-slide-up">
            <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-xl font-bold text-slate-800">Book New Appointment</h2>
              <button onClick={() => setShowBookingModal(false)} className="p-2 bg-slate-200 hover:bg-slate-300 rounded-full text-slate-600 transition-colors"><X size={18} /></button>
            </div>
            <form onSubmit={handleBook} className="p-6 space-y-5">
              {bookingError && <div className="bg-red-50 text-red-500 text-sm p-3 rounded-lg border border-red-100 text-center">{bookingError}</div>}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Select Doctor</label>
                <select value={doctor} onChange={e => setDoctor(e.target.value)} className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-500 text-slate-800 text-sm rounded-xl px-4 py-3 outline-none transition-all cursor-pointer" required>
                  <option value="" disabled>Choose a doctor...</option>
                  {availableDoctors.map(doc => (<option key={doc.id} value={doc.id}>{doc.first_name} {doc.last_name} ({doc.specialization})</option>))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Date</label>
                  <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3 outline-none transition-all" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Time Slot</label>
                  <select value={time} onChange={e => setTime(e.target.value)} className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3 outline-none transition-all cursor-pointer" required>
                    <option value="" disabled>Select a time...</option>
                    <option value="09:00:00">09:00 AM</option><option value="09:30:00">09:30 AM</option>
                    <option value="10:00:00">10:00 AM</option><option value="10:30:00">10:30 AM</option>
                    <option value="11:00:00">11:00 AM</option><option value="11:30:00">11:30 AM</option>
                    <option value="13:00:00">01:00 PM</option><option value="13:30:00">01:30 PM</option>
                    <option value="14:00:00">02:00 PM</option><option value="14:30:00">02:30 PM</option>
                    <option value="15:00:00">03:00 PM</option><option value="15:30:00">03:30 PM</option>
                    <option value="16:00:00">04:00 PM</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Reason for Visit</label>
                <textarea value={reason} onChange={e => setReason(e.target.value)} rows="3" className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3 outline-none transition-all resize-none" placeholder="Briefly describe your symptoms..." />
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm py-4 rounded-xl shadow-lg shadow-brand-500/20 transition-all">
                {isSubmitting ? 'Processing...' : 'Confirm Booking'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentsList;
