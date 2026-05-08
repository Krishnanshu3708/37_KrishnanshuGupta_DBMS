import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import MyHealth from './pages/MyHealth';
import AppointmentsList from './pages/AppointmentsList';
import Prescriptions from './pages/Prescriptions';
import Billing from './pages/Billing';
import DoctorSchedule from './pages/DoctorSchedule';
import DoctorPatients from './pages/DoctorPatients';
import AdminDoctors from './pages/AdminDoctors';
import AdminFacility from './pages/AdminFacility';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Patient Routes */}
        <Route path="/patient" element={<Layout role="Patient" />}>
          <Route index element={<PatientDashboard />} />
          <Route path="health" element={<MyHealth />} />
          <Route path="appointments" element={<AppointmentsList />} />
          <Route path="prescriptions" element={<Prescriptions />} />
          <Route path="billing" element={<Billing />} />
          <Route path="*" element={<PatientDashboard />} />
        </Route>

        {/* Doctor Routes */}
        <Route path="/doctor" element={<Layout role="Doctor" />}>
          <Route index element={<DoctorDashboard />} />
          <Route path="schedule" element={<DoctorSchedule />} />
          <Route path="patients" element={<DoctorPatients />} />
          <Route path="*" element={<DoctorDashboard />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<Layout role="Admin" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="doctors" element={<AdminDoctors />} />
          <Route path="facility" element={<AdminFacility />} />
          <Route path="*" element={<AdminDashboard />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
