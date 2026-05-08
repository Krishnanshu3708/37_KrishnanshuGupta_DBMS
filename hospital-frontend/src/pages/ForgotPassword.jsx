import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    
    // Simulate sending recovery email
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-300/20 rounded-full blur-3xl animate-pulse-slow pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md bg-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-800 animate-slide-up">
        {isSuccess ? (
          <div className="text-center py-6 animate-fade-in">
            <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shrink-0">
              <CheckCircle size={40} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">Check your inbox</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              We've sent password recovery instructions to <br/>
              <span className="text-white font-medium">{email}</span>.
            </p>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 font-medium transition-colors"
            >
              <ArrowLeft size={16} /> Back to Login
            </Link>
          </div>
        ) : (
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white font-medium transition-colors mb-8 text-sm">
              <ArrowLeft size={16} /> Back
            </Link>
            
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-2">Reset Password</h2>
              <p className="text-slate-400">Enter your email and we'll send you a link to reset your password.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your registered email"
                    required
                    className="w-full bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:bg-slate-800 focus:border-brand-500 text-sm rounded-xl pl-10 pr-4 py-3 outline-none transition-all"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-600 hover:bg-brand-500 disabled:opacity-70 text-white font-bold text-sm py-4 rounded-xl shadow-lg shadow-brand-500/20 transition-all duration-300 flex items-center justify-center"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  'Send Recovery Link'
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
