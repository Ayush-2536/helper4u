import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, UserPlus, Home, HeartHandshake } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState('household');
  const [avatarFile, setAvatarFile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    pincode: '',
    category: 'Maid',
    perMinuteRate: 2.5,
    monthlyRate: 8500
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    data.append('role', role);
    if (avatarFile) data.append('avatar', avatarFile);

    try {
      const res = await axios.post('https://helper4u-v2sr.onrender.com/api/auth/register', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const field = "glass-input w-full text-sm rounded-xl p-3";
  const label = "block text-xs font-semibold text-slate-400 mb-1.5";

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-16 relative">
      <div className="absolute inset-0 bg-aurora-a opacity-40 pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-xl w-full glass-panel rounded-3xl p-8 shadow-card"
      >
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-500 to-violet-500 flex items-center justify-center mb-6 shadow-glow-brand">
          <UserPlus className="w-6 h-6 text-white" />
        </div>
        <h2 className="font-display text-2xl font-bold text-white mb-1">Create your Helper4U account</h2>
        <p className="text-sm text-slate-400 mb-6">Hire trusted help, or list your services and start earning.</p>

        {/* Role tabs */}
        <div className="flex bg-ink-900 p-1 rounded-xl mb-6 border border-white/8">
          <button
            type="button"
            onClick={() => setRole('household')}
            className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              role === 'household' ? 'bg-gradient-to-r from-brand-500 to-cyan-400 text-ink-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Home className="w-3.5 h-3.5" /> Hire Helpers
          </button>
          <button
            type="button"
            onClick={() => setRole('helper')}
            className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              role === 'helper' ? 'bg-gradient-to-r from-brand-500 to-cyan-400 text-ink-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <HeartHandshake className="w-3.5 h-3.5" /> Join as Helper
          </button>
        </div>

        {error && (
          <div className="bg-rose-500/10 text-rose-300 border border-rose-500/20 text-sm p-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={label}>Full Name</label>
            <input
              type="text" required value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={field}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={label}>Email</label>
              <input
                type="email" required value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={field}
              />
            </div>
            <div>
              <label className={label}>Phone</label>
              <input
                type="text" required value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={field}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={label}>Password</label>
              <input
                type="password" required value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className={field}
              />
            </div>
            <div>
              <label className={label}>Pincode</label>
              <input
                type="text" required value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                className={field}
              />
            </div>
          </div>

          <div>
            <label className={label}>Profile avatar</label>
            <label className="flex items-center gap-3 glass-input rounded-xl p-3 cursor-pointer text-xs text-slate-400 hover:border-white/20 transition-colors">
              <Upload className="w-4 h-4 text-cyan-300 shrink-0" />
              <span className="truncate">{avatarFile ? avatarFile.name : 'Choose an image file…'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setAvatarFile(e.target.files[0])}
                className="hidden"
              />
            </label>
          </div>

          {role === 'helper' && (
            <div className="border-t border-white/8 pt-4 mt-4 space-y-4">
              <h4 className="font-bold text-sm text-slate-200">Helper operational pricing</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={label}>Per-min rate (₹)</label>
                  <input
                    type="number" step="0.5" value={formData.perMinuteRate}
                    onChange={(e) => setFormData({ ...formData, perMinuteRate: e.target.value })}
                    className={field}
                  />
                </div>
                <div>
                  <label className={label}>Monthly placement rate (₹)</label>
                  <input
                    type="number" value={formData.monthlyRate}
                    onChange={(e) => setFormData({ ...formData, monthlyRate: e.target.value })}
                    className={field}
                  />
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3.5 rounded-xl text-sm mt-2 disabled:opacity-50"
          >
            {loading ? 'Creating account…' : 'Complete Registration'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
