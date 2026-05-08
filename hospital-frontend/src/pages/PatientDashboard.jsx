import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { Calendar, Clock, User, Activity, FileText, ChevronRight, AlertCircle, Plus, X } from 'lucide-react';

const PatientDashboard = () => {
  const { searchTerm = '' } = useOutletContext() || {};
  const [appointments, setAppointments] = useState([]);
  const [patientData, setPatientData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [patientName, setPatientName] = useState('Patient');
  const [availableDoctors, setAvailableDoctors] = useState([]);

  // Form states
  const [doctor, setDoctor] = useState(''); 
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchHistory = async (storedId) => {
    try {
      const response = await axios.get(`/api/patients/${storedId}/history`);
      setPatientData(response.data);
      
      if (response.data.Appointments) {
        const mappedAppointments = response.data.Appointments.map(app => {
           return {
             id: app.id,
             doctor: `${app.Doctor?.first_name} ${app.Doctor?.last_name}`,
             spec: app.Doctor?.specialization || 'General',
             date: new Date(app.appointment_date).toLocaleDateString(),
             time: new Date(app.appointment_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
             status: app.status
           };
        });
        setAppointments(mappedAppointments.sort((a,b) => b.id - a.id));
      }
    } catch (err) {
      console.error("Failed to fetch history:", err);
    }
  };

  useEffect(() => {
    const storedId = localStorage.getItem('patientId');
    const storedName = localStorage.getItem('patientName');
    if (storedName) setPatientName(storedName);

    const loadInitialData = async () => {
      if (!storedId) { setLoading(false); return; }
      
      await fetchHistory(storedId);

      // Fetch dynamic doctors list for the booking modal dropdown
      try {
        const docsRes = await axios.get('/api/doctors');
        setAvailableDoctors(docsRes.data);
        if (docsRes.data.length > 0) {
            setDoctor(docsRes.data[0].id.toString());
        }
      } catch(err) {
        console.error("Failed to fetch doctors list", err);
      }

      setLoading(false);
    };

    loadInitialData();
  }, []);

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    setBookingError('');
    setIsSubmitting(true);
    const storedId = localStorage.getItem('patientId');

    try {
        await axios.post(`/api/patients/${storedId}/appointments`, {
            doctor_id: doctor,
            appointment_date: date,
            appointment_time: time,
            reason_for_visit: reason
        });
        
        setShowBookingModal(false);
        // Instant Re-query to refresh the UI cleanly
        await fetchHistory(storedId);
        
        // Reset form variables
        setDate(''); setTime(''); setReason('');
    } catch (err) {
        setBookingError(err.response?.data?.error || "We encountered an issue booking your appointment.");
    } finally {
        setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const upcomingCount = appointments.filter(a => a.status === 'Scheduled').length;
  const completedCount = appointments.filter(a => a.status === 'Completed').length;
  const healthStat = patientData?.gender ? patientData.gender : "O+";

  return (
    <div className="space-y-6 animate-fade-in fade-in-stagger relative">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Welcome back, {patientName}!</h1>
          <p className="text-slate-500 mt-1">Here's your health overview for today.</p>
        </div>
        <button 
          onClick={() => setShowBookingModal(true)}
          className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-lg shadow-brand-500/20 flex items-center gap-2"
        >
          <Plus size={18} /> Book Appointment
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium mb-1">Upcoming Visits</p>
            <h3 className="text-2xl font-bold text-slate-800">{upcomingCount}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium mb-1">Past Appointments</p>
            <h3 className="text-2xl font-bold text-slate-800">{completedCount}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium mb-1">Gender / Details</p>
            <h3 className="text-2xl font-bold text-slate-800">{healthStat}</h3>
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-800">Your Appointments</h2>
        </div>
        <div className="p-6">
          {appointments.length === 0 ? (
            <div className="text-center py-10">
              <Calendar className="mx-auto h-12 w-12 text-slate-300 mb-4" />
              <h3 className="text-lg font-medium text-slate-900">No appointments found</h3>
              <p className="text-slate-500 mb-4">You don't have any appointments scheduled yet.</p>
              <button 
                onClick={() => setShowBookingModal(true)}
                className="text-brand-600 font-medium hover:text-brand-700"
              >
                Book your first appointment
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments
                .filter(apt => apt.doctor.toLowerCase().includes(searchTerm.toLowerCase()) || apt.spec.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((apt) => (
                <div key={apt.id} className="flex flex-col md:flex-row items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-brand-200 hover:shadow-md transition-all group gap-4">
                  <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                      <User size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">{apt.doctor}</h4>
                      <p className="text-sm text-slate-500">{apt.spec}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between w-full md:w-auto gap-8">
                    <div className="flex gap-4 text-sm font-medium text-slate-600 bg-slate-50 px-4 py-2 rounded-lg">
                      <span className="flex items-center gap-1.5"><Calendar size={16} className="text-brand-500"/> {apt.date}</span>
                      <span className="flex items-center gap-1.5"><Clock size={16} className="text-brand-500"/> {apt.time}</span>
                    </div>
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                      apt.status === 'Scheduled' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Booking Modal Overlap Layer */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-slate-900/40 p-4 animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-slate-100 overflow-hidden animate-slide-up">
            
            <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-xl font-bold text-slate-800">Book New Appointment</h2>
              <button onClick={() => setShowBookingModal(false)} className="p-2 bg-slate-200 hover:bg-slate-300 rounded-full text-slate-600 transition-colors">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleBookAppointment} className="p-6 space-y-5">
              {bookingError && <div className="bg-red-50 text-red-500 text-sm p-3 rounded-lg border border-red-100 text-center">{bookingError}</div>}
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Select Medical Specialist</label>
                <select 
                  value={doctor} 
                  onChange={(e) => setDoctor(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-200 text-slate-800 text-sm rounded-xl px-4 py-3 outline-none transition-all"
                  required
                >
                  <option value="" disabled>Choose a doctor...</option>
                  {availableDoctors.map(doc => (
                    <option key={doc.id} value={doc.id}>{doc.first_name} {doc.last_name} ({doc.specialization})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Date</label>
                  <input 
                    type="date" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-200 text-slate-800 text-sm rounded-xl px-4 py-3 outline-none transition-all"
                    required 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Time Slot</label>
                  <select 
                    value={time} 
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-200 text-slate-800 text-sm rounded-xl px-4 py-3 outline-none transition-all cursor-pointer"
                    required 
                  >
                    <option value="" disabled>Select a time...</option>
                    <option value="09:00:00">09:00 AM</option>
                    <option value="09:30:00">09:30 AM</option>
                    <option value="10:00:00">10:00 AM</option>
                    <option value="10:30:00">10:30 AM</option>
                    <option value="11:00:00">11:00 AM</option>
                    <option value="11:30:00">11:30 AM</option>
                    <option value="13:00:00">01:00 PM</option>
                    <option value="13:30:00">01:30 PM</option>
                    <option value="14:00:00">02:00 PM</option>
                    <option value="14:30:00">02:30 PM</option>
                    <option value="15:00:00">03:00 PM</option>
                    <option value="15:30:00">03:30 PM</option>
                    <option value="16:00:00">04:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Reason for Visit (Optional)</label>
                <textarea 
                  value={reason} 
                  onChange={(e) => setReason(e.target.value)}
                  rows="3"
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-200 text-slate-800 text-sm rounded-xl px-4 py-3 outline-none transition-all resize-none"
                  placeholder="Can you briefly describe your symptoms?"
                ></textarea>
              </div>

              <div className="pt-2">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm py-4 rounded-xl shadow-lg shadow-brand-500/20 transition-all"
                >
                  {isSubmitting ? 'Processing Request...' : 'Confirm Request'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default PatientDashboard;
