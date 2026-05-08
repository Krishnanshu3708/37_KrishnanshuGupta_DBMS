import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { Pill, Clock, CheckCircle2, XCircle, AlertCircle, RefreshCw } from 'lucide-react';

const statusConfig = {
  Active: { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: <CheckCircle2 size={14} /> },
  Expired: { bg: 'bg-slate-100', text: 'text-slate-500', icon: <Clock size={14} /> },
  Cancelled: { bg: 'bg-rose-100', text: 'text-rose-600', icon: <XCircle size={14} /> },
};

const Prescriptions = () => {
  const { searchTerm = '' } = useOutletContext() || {};
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const patientId = localStorage.getItem('patientId');
    if (!patientId) { setLoading(false); return; }
    axios.get(`/api/patients/${patientId}/prescriptions`)
      .then(res => setPrescriptions(res.data))
      .catch(err => setError(err.response?.data?.error || 'Failed to load prescriptions.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = prescriptions.filter(p =>
    p.medication_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.Doctor?.first_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="flex h-[70vh] items-center justify-center">
      <div className="w-12 h-12 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">My Prescriptions</h1>
        <p className="text-slate-500 mt-1">All medications prescribed by your doctors.</p>
      </div>

      {error && (
        <div className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl">
          <AlertCircle size={18} /> {error}
        </div>
      )}

      {!error && filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
          <Pill className="mx-auto h-14 w-14 text-slate-200 mb-4" />
          <h3 className="text-lg font-semibold text-slate-700">No Prescriptions Found</h3>
          <p className="text-slate-400 mt-1">Your doctor will add prescriptions after your appointments.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((rx) => {
            const cfg = statusConfig[rx.status] || statusConfig.Active;
            return (
              <div key={rx.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md hover:border-brand-200 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center">
                      <Pill size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">{rx.medication_name}</h3>
                      <p className="text-sm text-slate-500">{rx.dosage} · {rx.frequency}</p>
                    </div>
                  </div>
                  <span className={`flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full ${cfg.bg} ${cfg.text}`}>
                    {cfg.icon} {rx.status}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-slate-600 border-t border-slate-50 pt-4">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Duration</span>
                    <span className="font-medium">{rx.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Prescribed By</span>
                    <span className="font-medium">{rx.Doctor?.first_name} {rx.Doctor?.last_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Date</span>
                    <span className="font-medium">{rx.prescription_date ? new Date(rx.prescription_date).toLocaleDateString() : 'N/A'}</span>
                  </div>
                  {rx.refills_remaining > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Refills Left</span>
                      <span className="flex items-center gap-1 font-medium text-brand-600">
                        <RefreshCw size={13} /> {rx.refills_remaining}
                      </span>
                    </div>
                  )}
                  {rx.instructions && (
                    <div className="mt-3 p-3 bg-amber-50 rounded-lg text-amber-700 text-xs">
                      <strong>Instructions:</strong> {rx.instructions}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Prescriptions;
