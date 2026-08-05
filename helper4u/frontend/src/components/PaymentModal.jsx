import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Wallet, Smartphone, ShieldCheck, CheckCircle2, X } from 'lucide-react';

export default function PaymentModal({ booking, onClose, onSuccess }) {
  const [method, setMethod] = useState('Card');
  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState('');

  const handlePay = async () => {
    setProcessing(true);
    setError('');
    const token = localStorage.getItem('token');
    try {
      const res = await axios.post(
        'http://localhost:5000/api/payments/checkout',
        {
          bookingId: booking._id,
          paymentMethod: method,
          amount: booking.totalAmount
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        setCompleted(true);
        setTimeout(() => {
          onSuccess();
          onClose();
        }, 1600);
      }
    } catch (err) {
      setError('Payment processing error in simulation gateway.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] bg-ink-950/70 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel rounded-3xl max-w-md w-full p-6 shadow-card relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-white transition-colors" aria-label="Close">
            <X className="w-5 h-5" />
          </button>

          {completed ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-mint-500/10 border border-mint-500/30 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-mint-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">Payment escrowed</h3>
              <p className="text-sm text-slate-400 mt-2">Transaction confirmed. Funds are held safely until the service is complete.</p>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-2 mb-5">
                <ShieldCheck className="w-5 h-5 text-cyan-300" />
                <h3 className="font-display text-lg font-bold text-white">Helper4U Escrow Checkout</h3>
              </div>

              <div className="bg-ink-800/70 p-4 rounded-2xl mb-6 border border-white/8">
                <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                  <span>Service Category</span>
                  <span className="font-semibold text-slate-200">{booking.serviceCategory}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-400 mb-3">
                  <span>Billing Metric</span>
                  <span className="font-semibold text-cyan-300">
                    {booking.billingType === 'per_minute' ? `${booking.durationMinutes} mins @ ₹${booking.ratePerMinute}/min` : 'Flat Rate Contract'}
                  </span>
                </div>
                <div className="border-t border-white/8 pt-3 flex justify-between items-center">
                  <span className="text-sm font-bold text-slate-300">Total Payable</span>
                  <span className="font-numeric text-xl font-bold text-white">₹{booking.totalAmount}</span>
                </div>
              </div>

              <p className="text-xs font-semibold text-slate-400 mb-2.5">Select Payment Method</p>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { id: 'Card', icon: CreditCard, label: 'Credit/Debit' },
                  { id: 'UPI', icon: Smartphone, label: 'UPI Instant' },
                  { id: 'Wallet', icon: Wallet, label: 'Wallet' }
                ].map((m) => {
                  const Icon = m.icon;
                  const active = method === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMethod(m.id)}
                      className={`p-3 rounded-xl border text-center flex flex-col items-center gap-1.5 transition-all ${
                        active
                          ? 'border-brand-400/60 bg-brand-500/10 text-white font-bold shadow-glow-brand'
                          : 'border-white/10 text-slate-400 hover:border-white/20 hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs">{m.label}</span>
                    </button>
                  );
                })}
              </div>

              {error && (
                <div className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/20 rounded-lg px-3 py-2 mb-4">
                  {error}
                </div>
              )}

              <button
                onClick={handlePay}
                disabled={processing}
                className="btn-primary w-full py-3.5 rounded-xl disabled:opacity-50"
              >
                {processing ? 'Authorizing payment…' : `Pay ₹${booking.totalAmount} safely`}
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
