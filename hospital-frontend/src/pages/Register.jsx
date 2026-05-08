import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Shield, User, Lock, Mail, Phone, Eye, EyeOff } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', email: '',
    password: '', phone: '', gender: 'Male'
  });
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.first_name || !formData.email || !formData.password) {
      setError('Please fill in required fields.');
      return;
    }

    setIsRegistering(true);
    
    try {
      await axios.post('/api/patients/register', formData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed.');
      setIsRegistering(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-300/20 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/4 animate-pulse-slow pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-xl mx-auto px-6 py-12">
        <div className="bg-slate-900 rounded-3xl p-8 lg:p-12 animate-slide-up shadow-2xl border border-slate-800">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-2">Create Patient Account</h2>
            <p className="text-slate-400">Join our secure healthcare portal</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-lg text-center">{error}</div>}
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">First Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} placeholder="First Name" className="w-full bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:bg-slate-800 focus:border-brand-500 text-sm rounded-xl pl-10 pr-4 py-3 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Last Name</label>
                <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} placeholder="Last Name" className="w-full bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:bg-slate-800 focus:border-brand-500 text-sm rounded-xl px-4 py-3 outline-none transition-all" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="patient@example.com" className="w-full bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:bg-slate-800 focus:border-brand-500 text-sm rounded-xl pl-10 pr-4 py-3 outline-none transition-all" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Optional" className="w-full bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:bg-slate-800 focus:border-brand-500 text-sm rounded-xl pl-10 pr-4 py-3 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="w-full bg-slate-800/50 border border-slate-700 text-white focus:bg-slate-800 focus:border-brand-500 text-sm rounded-xl px-4 py-3 outline-none transition-all">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Secure Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" className="w-full bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:bg-slate-800 focus:border-brand-500 text-sm rounded-xl pl-10 pr-12 py-3 outline-none transition-all" />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={isRegistering} className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm py-4 rounded-xl shadow-lg shadow-brand-500/20 transition-all duration-300 mt-6 flex items-center justify-center gap-2">
              {isRegistering ? 'Registering...' : 'Complete Registration'}
            </button>

            <div className="text-center mt-6">
              <span className="text-slate-400 text-sm">Already have an account? </span>
              <Link to="/" className="text-brand-400 text-sm hover:text-brand-300 font-medium transition-colors">Sign in here</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
