import React, { useState } from 'react';
import { ShieldCheck, Star, Clock, MapPin, Briefcase, Zap, CheckCircle2 } from 'lucide-react';

export default function HelperCard({ helper, onBook }) {
  const [mins, setMins] = useState(60);
  const [billingMode, setBillingMode] = useState('per_minute');

  const rate = helper?.perMinuteRate || 2.5;
  const perMinCost = Math.round(mins * rate);

  return (
    <div className="glass-card rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-glow-brand hover:-translate-y-1 flex flex-col justify-between group">
      <div>
        {/* Profile Avatar Header */}
        <div className="relative h-52 overflow-hidden bg-slate-900">
          <img
            src={helper?.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600'}
            alt={helper?.userId?.name || 'Helper Profile'}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />

          {/* Badge & Rating overlay */}
          <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
            <span className="px-3 py-1 rounded-full bg-ink-900/80 backdrop-blur-md border border-white/8 text-[11px] font-bold text-cyan-300">
              {helper?.category || 'Housekeeping'}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-ink-900/80 backdrop-blur-md border border-white/8 text-xs font-bold text-amber-300 flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-300" /> {helper?.rating || 4.8}
            </span>
          </div>

          <div className="absolute bottom-3 left-4 right-4">
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-xl text-white">{helper?.userId?.name || 'Domestic Helper'}</h3>
              {helper?.isVerified && (
                <ShieldCheck className="w-5 h-5 text-cyan-400 fill-cyan-400/20" title="Identity Verified" />
              )}
            </div>
            <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Pincode: {helper?.userId?.pincode || '400001'}
            </p>
          </div>
        </div>

        {/* Card Body & Dynamic Controls */}
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 bg-ink-800/70 p-3 rounded-2xl border border-white/8">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-cyan-400" />
              <span><strong>{helper?.experienceYears || 2} yrs</strong> Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-400" />
              <span><strong>{helper?.shiftType || 'Flexible'}</strong></span>
            </div>
          </div>

          {/* Billing Selector */}
          <div>
            <div className="flex bg-ink-900 p-1 rounded-xl text-xs font-bold border border-white/8 mb-3">
              <button
                type="button"
                onClick={() => setBillingMode('per_minute')}
                className={`flex-1 py-1.5 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                  billingMode === 'per_minute'
                    ? 'bg-gradient-to-r from-brand-500 to-cyan-400 text-ink-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Zap className="w-3.5 h-3.5" /> Per-Min Express
              </button>
              <button
                type="button"
                onClick={() => setBillingMode('flat')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  billingMode === 'flat'
                    ? 'bg-gradient-to-r from-brand-500 to-cyan-400 text-ink-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Monthly Contract
              </button>
            </div>

            {billingMode === 'per_minute' ? (
              <div className="p-3.5 rounded-2xl bg-cyan-950/30 border border-cyan-500/20 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-cyan-300">Duration: {mins} mins</span>
                  <span className="font-black text-cyan-400 text-base">₹{perMinCost}</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="240"
                  step="15"
                  value={mins}
                  onChange={(e) => setMins(Number(e.target.value))}
                  className="w-full accent-cyan-400 h-1.5 bg-ink-700 rounded-lg cursor-pointer"
                />
                <p className="text-[10px] text-slate-400">Rate: ₹{rate}/min — Meter stops on completion</p>
              </div>
            ) : (
              <div className="p-3.5 rounded-2xl bg-ink-800/80 border border-white/8">
                <span className="text-[11px] text-slate-400 block">Full Placement (Monthly)</span>
                <span className="text-xl font-black text-white">₹{helper?.monthlyRate || 8500}</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Includes standard daily coverage & support</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card Action Button */}
      <div className="p-5 pt-0">
        <button
          onClick={() => onBook(helper, billingMode, mins, perMinCost)}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-400 hover:brightness-110 text-ink-950 font-extrabold text-sm transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:-translate-y-0.5"
        >
          Book Helper Now
        </button>
      </div>
    </div>
  );
}