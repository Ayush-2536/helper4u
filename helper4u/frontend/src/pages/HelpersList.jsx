import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import HelperCard from '../components/HelperCard';
import PaymentModal from '../components/PaymentModal';
import { Search, RefreshCw, SlidersHorizontal } from 'lucide-react';

export default function HelpersList() {
  const [helpers, setHelpers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');
  const [pincode, setPincode] = useState('');
  const [activeBookingForPayment, setActiveBookingForPayment] = useState(null);

  const fetchHelpers = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (category) queryParams.append('category', category);
      if (pincode) queryParams.append('pincode', pincode);

      const res = await axios.get(`http://localhost:5000/api/helpers?${queryParams.toString()}`);
      setHelpers(res.data);
    } catch (err) {
      console.error('Fetch Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHelpers();
  }, [category]);

  const handleBook = async (helper, billingMode, durationMinutes, computedTotal) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in to hire a helper.');
      return;
    }

    try {
      const res = await axios.post(
        'http://localhost:5000/api/bookings',
        {
          helperId: helper._id,
          serviceCategory: helper.category,
          billingType: billingMode,
          durationMinutes: billingMode === 'per_minute' ? durationMinutes : 0,
          ratePerMinute: helper.perMinuteRate,
          startDate: new Date(),
          shiftDuration: billingMode === 'per_minute' ? 'Express' : helper.shiftType,
          totalAmount: billingMode === 'per_minute' ? computedTotal : helper.monthlyRate
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setActiveBookingForPayment(res.data);
    } catch (err) {
      alert('Failed to initiate booking.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <span className="text-xs font-bold tracking-widest text-cyan-300 uppercase">Directory</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">Find verified domestic help</h1>
          <p className="text-sm text-slate-400 mt-2">Select per-minute express service or a full-time monthly placement.</p>
        </div>
      </div>

      {/* Filter panel */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass-panel rounded-2xl p-4 sm:p-5 mb-10 grid sm:grid-cols-3 gap-4"
      >
        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-400 mb-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Service Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="glass-input w-full text-sm rounded-xl p-3"
          >
            <option value="">All Services</option>
            <option value="Maid">Maid &amp; Housekeeping</option>
            <option value="Cook">Chef / Cook</option>
            <option value="Babysitter">Babysitter</option>
            <option value="Nanny">Professional Nanny</option>
            <option value="Caregiver">Elderly Caregiver</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-400 mb-1.5">Filter by Pincode</label>
          <input
            type="text"
            placeholder="e.g. 400001"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            className="glass-input w-full text-sm rounded-xl p-3"
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={fetchHelpers}
            className="btn-primary w-full py-3 rounded-xl text-sm flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" /> Filter Profiles
          </button>
        </div>
      </motion.div>

      {/* Results */}
      {loading ? (
        <div className="text-center py-20 text-slate-400 flex items-center justify-center gap-2">
          <RefreshCw className="w-5 h-5 animate-spin text-cyan-300" /> Querying verified database...
        </div>
      ) : helpers.length === 0 ? (
        <div className="glass-panel p-14 text-center rounded-2xl text-slate-400">
          No helpers matched the specific criteria. Try clearing your filters.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {helpers.map((h, i) => (
            <motion.div
              key={h._id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.4) }}
            >
              <HelperCard helper={h} onBook={handleBook} />
            </motion.div>
          ))}
        </div>
      )}

      {activeBookingForPayment && (
        <PaymentModal
          booking={activeBookingForPayment}
          onClose={() => setActiveBookingForPayment(null)}
          onSuccess={() => {
            fetchHelpers();
          }}
        />
      )}
    </div>
  );
}
