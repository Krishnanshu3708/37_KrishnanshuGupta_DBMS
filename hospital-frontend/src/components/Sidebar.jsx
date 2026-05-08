import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, Calendar, Pill, CreditCard, Settings, LogOut, Activity } from 'lucide-react';

const Sidebar = ({ role }) => {
  const getLinksForRole = () => {
    switch(role) {
      case 'Patient':
        return [
          { name: 'Dashboard', path: '/patient', icon: <Home size={20} /> },
          { name: 'My Health', path: '/patient/health', icon: <Activity size={20} /> },
          { name: 'Appointments', path: '/patient/appointments', icon: <Calendar size={20} /> },
          { name: 'Prescriptions', path: '/patient/prescriptions', icon: <Pill size={20} /> },
          { name: 'Billing', path: '/patient/billing', icon: <CreditCard size={20} /> },
        ];
      case 'Doctor':
        return [
          { name: 'Dashboard', path: '/doctor', icon: <Home size={20} /> },
          { name: 'Schedule', path: '/doctor/schedule', icon: <Calendar size={20} /> },
          { name: 'Patients', path: '/doctor/patients', icon: <Users size={20} /> },
        ];
      case 'Admin':
        return [
          { name: 'Dashboard', path: '/admin', icon: <Home size={20} /> },
          { name: 'Doctors', path: '/admin/doctors', icon: <Users size={20} /> },
          { name: 'Facility', path: '/admin/facility', icon: <Activity size={20} /> },
        ];
      default:
        return [];
    }
  };

  const links = getLinksForRole();

  return (
    <aside className="w-64 bg-white/90 backdrop-blur-xl border-r border-slate-200 h-screen hidden md:flex flex-col shadow-xl z-10 transition-all duration-300">
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white shadow-lg shadow-brand-500/30">
          <Activity size={24} />
        </div>
        <div>
          <h1 className="font-bold text-lg text-slate-800 leading-tight">Aashra's</h1>
          <p className="text-xs text-brand-600 font-medium">Care System</p>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 mt-4">Menu</p>
        
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 group ${
                isActive 
                ? 'bg-brand-50 text-brand-700' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`${isActive ? 'text-brand-500' : 'text-slate-400 group-hover:text-slate-600'} transition-colors duration-200`}>
                  {link.icon}
                </span>
                <span>{link.name}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-6 bg-brand-500 rounded-full animate-fade-in" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button 
          onClick={() => window.location.href = '/'}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl font-medium text-red-500 hover:bg-red-50 transition-colors duration-200"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
