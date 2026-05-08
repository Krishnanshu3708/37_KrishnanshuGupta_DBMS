import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Activity, Shield, HeartPulse, User, Lock, Mail, Eye, EyeOff } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('Patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setIsLoggingIn(true);

    if (role === 'Patient') {
      try {
        const response = await axios.post('/api/patients/login', { email, password });
        localStorage.setItem('patientName', response.data.first_name);
        localStorage.setItem('patientId', response.data.patientId);
        navigate('/patient');
      } catch (err) {
        setError(err.response?.data?.error || 'Authentication failed. Please check credentials.');
        setIsLoggingIn(false);
      }
    } else if (role === 'Doctor') {
      try {
        const response = await axios.post('/api/doctors/login', { email, password });
        localStorage.setItem('doctorName', `${response.data.first_name} ${response.data.last_name}`);
        localStorage.setItem('doctorId', response.data.doctorId);
        localStorage.setItem('doctorSpec', response.data.specialization);
        navigate('/doctor');
      } catch (err) {
        setError(err.response?.data?.error || 'Validation failed. Ensure your Doctor credentials are correct.');
        setIsLoggingIn(false);
      }
    } else {
        // Fallback for Admin
        setTimeout(() => navigate('/admin'), 1200);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-300/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 animate-pulse-slow pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-300/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 animate-pulse-slow pointer-events-none" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content (Light Mode) */}
        <div className="animate-slide-up">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white shadow-xl shadow-brand-500/30 mb-8 transform transition hover:scale-105 duration-300">
            <Activity size={32} />
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-slate-800 leading-tight mb-6">
            Healthcare <br/>
            <span className="text-gradient">Redefined.</span>
          </h1>
          <p className="text-lg text-slate-500 mb-8 max-w-md">
            Experience a seamless, integrated platform connecting patients, doctors, and administration through a secure authentication system.
          </p>

          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white rounded-xl shadow-sm text-brand-500"><Shield size={24} /></div>
              <div>
                <h3 className="font-semibold text-slate-800">Secure</h3>
                <p className="text-sm text-slate-500">End-to-end encryption</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white rounded-xl shadow-sm text-blue-500"><HeartPulse size={24} /></div>
              <div>
                <h3 className="font-semibold text-slate-800">Patient First</h3>
                <p className="text-sm text-slate-500">Holistic medical care</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form / Login selection (Premium Dark Mode Form) */}
        <div className="bg-slate-900 rounded-3xl p-8 lg:p-12 animate-slide-up shadow-2xl border border-slate-800" style={{ animationDelay: '0.2s' }}>
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-2">System Login</h2>
            <p className="text-slate-400">Authenticate to access the portal</p>
          </div>

          {!isLoggingIn ? (
            <form onSubmit={handleLogin} className="space-y-5">
              {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-lg text-center">{error}</div>}
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Account Role</label>
                <div className="flex bg-slate-800 p-1 rounded-xl">
                  {['Patient', 'Doctor', 'Admin'].map(r => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                        role === r 
                          ? 'bg-brand-600 shadow-md text-white' 
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:bg-slate-800 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 text-sm rounded-xl pl-10 pr-4 py-3 border-transparent transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:bg-slate-800 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 text-sm rounded-xl pl-10 pr-12 py-3 border-transparent transition-all outline-none"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-slate-800 focus:ring-brand-500 text-brand-500 cursor-pointer" />
                  <span className="text-sm text-slate-400">Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-sm text-brand-400 font-medium hover:text-brand-300 transition-colors">Forgot Password?</Link>
              </div>

              <button 
                type="submit"
                className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm py-4 rounded-xl shadow-lg shadow-brand-500/20 transition-all duration-300 mt-4 group flex items-center justify-center gap-2"
              >
                <span>Secure Login</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>

              {role === 'Patient' && (
                <div className="text-center mt-6">
                  <span className="text-slate-400 text-sm">New patient? </span>
                  <a href="/register" className="text-brand-400 text-sm hover:text-brand-300 font-medium transition-colors">Sign up here</a>
                </div>
              )}
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center py-10">
              <div className="w-16 h-16 border-4 border-slate-800 border-t-brand-500 rounded-full animate-spin mb-6"></div>
              <p className="text-lg font-medium text-white">Authenticating...</p>
              <p className="text-sm text-brand-400 mt-2">Establishing secure connection for {role}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Landing;
