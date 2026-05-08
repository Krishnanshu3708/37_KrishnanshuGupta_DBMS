import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { CreditCard, CheckCircle2, Clock, AlertTriangle, AlertCircle, Receipt } from 'lucide-react';

const paymentStatusConfig = {
  Paid: { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: <CheckCircle2 size={14} /> },
  Pending: { bg: 'bg-amber-100', text: 'text-amber-700', icon: <Clock size={14} /> },
  Partial: { bg: 'bg-blue-100', text: 'text-blue-700', icon: <CreditCard size={14} /> },
  Overdue: { bg: 'bg-rose-100', text: 'text-rose-700', icon: <AlertTriangle size={14} /> },
};

const Billing = () => {
  const { searchTerm = '' } = useOutletContext() || {};
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const patientId = localStorage.getItem('patientId');
    if (!patientId) { setLoading(false); return; }
    axios.get(`/api/patients/${patientId}/billing`)
      .then(res => setBills(res.data))
      .catch(err => setError(err.response?.data?.error || 'Failed to load billing records.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = bills.filter(b =>
    b.Appointment?.Doctor?.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.payment_status?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalOwed = bills.filter(b => b.payment_status !== 'Paid').reduce((acc, b) => acc + parseFloat(b.total_amount || 0) - parseFloat(b.amount_paid || 0), 0);
  const totalPaid = bills.filter(b => b.payment_status === 'Paid').reduce((acc, b) => acc + parseFloat(b.total_amount || 0), 0);

  if (loading) return (
    <div className="flex h-[70vh] items-center justify-center">
      <div className="w-12 h-12 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Billing & Payments</h1>
        <p className="text-slate-500 mt-1">Overview of your invoices and payment history.</p>
      </div>
      {error && (
        <div className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl">
          <AlertCircle size={18} /> {error}
        </div>
      )}
      {!error && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-sm text-slate-500 font-medium mb-1">Total Invoices</p>
              <h3 className="text-3xl font-bold text-slate-800">{bills.length}</h3>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-sm text-slate-500 font-medium mb-1">Amount Paid</p>
              <h3 className="text-3xl font-bold text-emerald-600">₹{totalPaid.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h3>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-sm text-slate-500 font-medium mb-1">Balance Due</p>
              <h3 className="text-3xl font-bold text-amber-600">₹{totalOwed.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h3>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-lg font-bold text-slate-800">Invoice History</h2>
            </div>
            {filtered.length === 0 ? (
              <div className="text-center py-16 px-6">
                <Receipt className="mx-auto h-14 w-14 text-slate-200 mb-4" />
                <h3 className="text-lg font-semibold text-slate-700">No Billing Records</h3>
                <p className="text-slate-400 mt-1">Your billing records will appear here after appointments.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
                      <th className="px-6 py-4 font-medium">Invoice Date</th>
                      <th className="px-6 py-4 font-medium">Doctor</th>
                      <th className="px-6 py-4 font-medium">Consultation</th>
                      <th className="px-6 py-4 font-medium">Total</th>
                      <th className="px-6 py-4 font-medium">Paid</th>
                      <th className="px-6 py-4 font-medium">Method</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filtered.map((bill) => {
                      const cfg = paymentStatusConfig[bill.payment_status] || paymentStatusConfig.Pending;
                      const doc = bill.Appointment?.Doctor;
                      return (
                        <tr key={bill.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4 text-sm text-slate-600">{bill.billing_date ? new Date(bill.billing_date).toLocaleDateString() : 'N/A'}</td>
                          <td className="px-6 py-4">
                            <div className="font-medium text-slate-800">{doc ? `${doc.first_name} ${doc.last_name}` : 'N/A'}</div>
                            <div className="text-xs text-slate-400">{doc?.specialization}</div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-700">₹{parseFloat(bill.consultation_fee || 0).toLocaleString('en-IN')}</td>
                          <td className="px-6 py-4 font-bold text-slate-800">₹{parseFloat(bill.total_amount || 0).toLocaleString('en-IN')}</td>
                          <td className="px-6 py-4 text-sm text-emerald-600 font-medium">₹{parseFloat(bill.amount_paid || 0).toLocaleString('en-IN')}</td>
                          <td className="px-6 py-4 text-sm text-slate-500">{bill.payment_method || 'Cash'}</td>
                          <td className="px-6 py-4">
                            <span className={`flex items-center gap-1.5 w-fit px-3 py-1 text-xs font-bold rounded-full ${cfg.bg} ${cfg.text}`}>
                              {cfg.icon} {bill.payment_status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Billing;
