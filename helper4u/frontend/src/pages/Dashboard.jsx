import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp, Wallet, CalendarCheck, ClipboardList } from 'lucide-react';

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem('token');
      try {
        const res = await axios.get('http://localhost:5000/api/bookings/my-bookings', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBookings(res.data);
      } catch (err) {
        console.error('Dashboard Fetch Error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const totalSpentOrEarned = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  const paidCount = bookings.filter((b) => b.paymentStatus === 'Paid').length;

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      {/* Header summary */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="glass-panel rounded-3xl p-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden"
      >
        <div className="absolute -left-16 -top-16 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative">
          <span className="text-xs font-bold text-cyan-300 tracking-widest uppercase">{user.role || 'Household'} Workspace</span>
          <h1 className="font-display text-3xl font-bold mt-2 text-white">Hello, {user.name || 'there'}</h1>
          <p className="text-sm text-slate-400 mt-1.5">Manage active engagements, payments and operational metrics.</p>
        </div>

        <div className="relative flex gap-4">
          <div className="glass-card px-5 py-3.5 rounded-2xl text-center min-w-[110px]">
            <span className="text-[11px] text-slate-400 block mb-1">Total Volume</span>
            <span className="font-numeric text-xl font-bold text-mint-400">₹{totalSpentOrEarned}</span>
          </div>
          <div className="glass-card px-5 py-3.5 rounded-2xl text-center min-w-[110px]">
            <span className="text-[11px] text-slate-400 block mb-1">Engagements</span>
            <span className="font-numeric text-xl font-bold text-cyan-300">{bookings.length}</span>
          </div>
        </div>
      </motion.div>

      {/* Stat row */}
      <div className="grid sm:grid-cols-3 gap-5 mb-8">
        {[
          { icon: Wallet, label: 'Paid bookings', value: paidCount, color: 'text-mint-400 bg-mint-500/10 border-mint-500/20' },
          { icon: ClipboardList, label: 'Total bookings', value: bookings.length, color: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/20' },
          { icon: CalendarCheck, label: 'Pending payment', value: bookings.length - paidCount, color: 'text-ember-400 bg-ember-500/10 border-ember-500/20' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 * i }}
            className="glass-card rounded-2xl p-5 flex items-center gap-4"
          >
            <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${s.color}`}>
              <s.icon className="w-5 h-5" />
            </div>
            <div>
              <span className="font-numeric text-2xl font-bold text-white block">{s.value}</span>
              <span className="text-xs text-slate-400">{s.label}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Activity chart */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="glass-card rounded-2xl p-6 mb-8"
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-cyan-300" /> Activity trend
          </h3>
          <span className="text-xs text-slate-500">Real-time aggregate</span>
        </div>
        <div className="h-32 w-full flex items-end gap-2 pt-4 border-b border-white/8 pb-2">
          {[40, 65, 30, 85, 95, 75, 100].map((height, i) => (
            <div
              key={i}
              className="flex-1 bg-gradient-to-t from-brand-500/50 to-cyan-300/60 hover:from-brand-500 hover:to-cyan-300 rounded-t-lg transition-all relative group"
              style={{ height: `${height}%` }}
            >
              <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-ink-900 border border-white/10 text-white text-[10px] py-1 px-2 rounded font-bold transition">
                {height}%
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Records */}
      <h2 className="font-display text-xl font-bold text-white mb-4">Service records</h2>
      {loading ? (
        <div className="text-center py-10 text-slate-400">Loading metrics…</div>
      ) : bookings.length === 0 ? (
        <div className="glass-panel p-10 text-center rounded-2xl text-slate-400">
          No booking engagements registered yet.
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b, i) => (
            <motion.div
              key={b._id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.3) }}
              className="glass-card p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-white">{b.serviceCategory}</span>
                  <span className={`text-xs px-3 py-1 rounded-full font-bold border ${
                    b.paymentStatus === 'Paid'
                      ? 'bg-mint-500/10 text-mint-400 border-mint-500/20'
                      : 'bg-ember-500/10 text-ember-400 border-ember-500/20'
                  }`}>
                    Payment: {b.paymentStatus}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1.5">
                  Billing Mode: <strong className="text-slate-200">{b.billingType === 'per_minute' ? `${b.durationMinutes} Mins Express` : 'Monthly'}</strong>
                </p>
              </div>

              <div className="text-right">
                <span className="font-numeric text-lg font-bold text-white block">₹{b.totalAmount}</span>
                <span className="text-xs text-slate-500 flex items-center gap-1 justify-end mt-0.5">
                  <Calendar className="w-3 h-3" /> {new Date(b.startDate).toLocaleDateString()}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
