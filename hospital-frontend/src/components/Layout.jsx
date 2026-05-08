import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Bell, Search, User } from 'lucide-react';

const Header = ({ role, searchTerm, setSearchTerm }) => {
  const doctorName = localStorage.getItem('doctorName') || 'Doctor';
  const patientName = localStorage.getItem('patientName') || 'Patient';
  const displayName = role === 'Doctor' ? doctorName : role === 'Patient' ? patientName : 'Admin';

  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-20 transition-all duration-300">
      <div className="flex items-center gap-4 w-96 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={role === 'Doctor' ? "Search patients or notes..." : "Search doctors or department..."} 
          className="w-full bg-slate-100/50 border-transparent focus:bg-white focus:border-brand-300 focus:ring-2 focus:ring-brand-200 text-sm rounded-full pl-10 pr-4 py-2 transition-all duration-300 outline-none"
        />
      </div>
      
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors duration-200 rounded-full hover:bg-slate-100">
          <Bell size={20} />
          <span className="absolute top-1 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
        </button>
        
        <div className="h-8 w-px bg-slate-200 mx-2"></div>
        
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-semibold border-2 border-transparent group-hover:border-brand-200 transition-all duration-200">
            {displayName.replace('Dr. ', '').charAt(0)}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800 leading-none mb-1">{displayName}</p>
            <p className="text-xs text-brand-600 font-medium leading-none">{role} Portal</p>
          </div>
        </div>
      </div>
    </header>
  );
};

const Layout = ({ role = 'Patient' }) => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="flex bg-slate-50 min-h-screen overflow-hidden">
      <Sidebar role={role} />
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-300/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-300/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>
        
        <Header role={role} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <div className="flex-1 overflow-y-auto p-6 relative z-10 scroll-smooth">
          <Outlet context={{ searchTerm }} />
        </div>
      </main>
    </div>
  );
};

export default Layout;
