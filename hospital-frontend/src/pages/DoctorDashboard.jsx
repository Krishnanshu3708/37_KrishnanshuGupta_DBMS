import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { Users, Calendar, Clock, Activity, CheckCircle, XCircle } from 'lucide-react';

const DoctorDashboard = () => {
  const { searchTerm = '' } = useOutletContext() || {};
  const [appointments, setAppointments] = useState([]);
  const [doctorData, setDoctorData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [doctorName, setDoctorName] = useState('Doctor');
  const [specialization, setSpecialization] = useState('Medical Specialist');

  useEffect(() => {
    const storedId = localStorage.getItem('doctorId');
    const storedName = localStorage.getItem('doctorName');
    const storedSpec = localStorage.getItem('doctorSpec');
    
    if (storedName) setDoctorName(storedName);
    if (storedSpec) setSpecialization(storedSpec);

    const fetchDashboardInfo = async () => {
      if (!storedId) {
        setLoading(false);
        return;
      }
      try {
        const response = await axios.get(`/api/doctors/${storedId}/dashboard`);
        setDoctorData(response.data);

        if (response.data.Appointments) {
          const mappedAppointments = response.data.Appointments.map(app => {
            return {
              id: app.id,
              patient: `${app.Patient?.first_name} ${app.Patient?.last_name}`,
              type: app.notes || 'General Consultation',
              date: new Date(app.appointment_date).toLocaleDateString(),
              time: new Date(app.appointment_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              status: app.status
            };
          });
          setAppointments(mappedAppointments);
        }
      } catch (err) {
        console.error("Failed to fetch doctor dashboard:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardInfo();
  }, []);

  const handleUpdateStatus = async (appointmentId, newStatus) => {
    const storedId = localStorage.getItem('doctorId');
    try {
      await axios.put(`/api/doctors/${storedId}/appointments/${appointmentId}/status`, { status: newStatus });
      // Refresh UI by mapping the strict local array, or re-fetch.
      setAppointments(prev => prev.map(apt => 
        apt.id === appointmentId ? { ...apt, status: newStatus } : apt
      ));
    } catch (err) {
      console.error("Failed to update status", err);
      alert("Could not update status. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const todayCount = appointments.filter(a => a.date === new Date().toLocaleDateString() && (a.status === 'Scheduled' || a.status === 'Completed')).length;
  const pendingCount = appointments.filter(a => a.status === 'Scheduled').length;
  const totalPatients = new Set(appointments.map(a => a.patient)).size;

  return (
    <div className="space-y-6 animate-fade-in fade-in-stagger">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Welcome back, {doctorName}!</h1>
          <p className="text-slate-500 mt-1">{specialization} Department</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium mb-1">Total Unique Patients</p>
            <h3 className="text-2xl font-bold text-slate-800">{totalPatients}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center shrink-0">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium mb-1">Today's Appointments</p>
            <h3 className="text-2xl font-bold text-slate-800">{todayCount}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium mb-1">Pending Visits</p>
            <h3 className="text-2xl font-bold text-slate-800">{pendingCount}</h3>
          </div>
        </div>
      </div>

      {/* Upcoming Schedule */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-800">Your Appointment Schedule</h2>
        </div>
        <div className="p-0">
          {appointments.length === 0 ? (
            <div className="text-center py-10 px-6">
              <Calendar className="mx-auto h-12 w-12 text-slate-300 mb-4" />
              <h3 className="text-lg font-medium text-slate-900">No appointments found</h3>
              <p className="text-slate-500">Your schedule is entirely clear right now.</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
                  <th className="px-6 py-4 font-medium">Patient Name</th>
                  <th className="px-6 py-4 font-medium">Type</th>
                  <th className="px-6 py-4 font-medium">Date & Time</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {appointments
                  .filter(apt => apt.patient.toLowerCase().includes(searchTerm.toLowerCase()) || apt.type.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800">{apt.patient}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{apt.type}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-800">{apt.date}</span>
                        <span className="text-sm text-slate-500">{apt.time}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                        apt.status === 'Completed' ? 'bg-emerald-100 text-emerald-600' :
                        apt.status === 'Cancelled' ? 'bg-rose-100 text-rose-600' :
                        'bg-blue-100 text-blue-600'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
