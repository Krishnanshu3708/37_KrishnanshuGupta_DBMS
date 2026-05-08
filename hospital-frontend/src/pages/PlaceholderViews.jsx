import React from 'react';
import { Activity, Calendar, Pill, CreditCard, Clock } from 'lucide-react';

const ComingSoon = ({ title, icon: Icon, description }) => (
  <div className="flex flex-col items-center justify-center h-[70vh] animate-fade-in text-center px-4">
    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-6 shadow-inner">
      <Icon size={40} />
    </div>
    <h1 className="text-3xl font-bold text-slate-800 mb-2">{title}</h1>
    <p className="text-slate-500 max-w-md mx-auto mb-8">
      {description}
    </p>
    <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-50 text-brand-600 rounded-full text-sm font-semibold border border-brand-100 shadow-sm animate-pulse-slow">
      <Clock size={16} />
      <span>Feature Under Development</span>
    </div>
  </div>
);

export const MyHealth = () => (
  <ComingSoon 
    title="My Health Profile" 
    icon={Activity} 
    description="Your comprehensive health overview, vitals tracking, and medical history will be available here soon."
  />
);

export const AppointmentsList = () => (
  <ComingSoon 
    title="Manage Appointments" 
    icon={Calendar} 
    description="An extended view of all past, upcoming, and cancelled appointments with rescheduling capabilities."
  />
);

export const Prescriptions = () => (
  <ComingSoon 
    title="Digital Prescriptions" 
    icon={Pill} 
    description="Access your active medication list, dosage instructions, and securely request refills directly from your doctors."
  />
);

export const Billing = () => (
  <ComingSoon 
    title="Billing & Insurance" 
    icon={CreditCard} 
    description="View detailed invoices, manage insurance claims, and process secure payments for your healthcare services."
  />
);
