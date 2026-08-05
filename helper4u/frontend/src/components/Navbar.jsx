import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, User, LogOut, Menu, X, Zap } from 'lucide-react';

const BASE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/helpers', label: 'Find Helpers' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const user = JSON.parse((typeof window !== 'undefined' && localStorage.getItem('user')) || '{}');

  // Dashboard only makes sense once you're signed in
  const LINKS = token ? [...BASE_LINKS, { to: '/dashboard', label: 'Dashboard' }] : BASE_LINKS;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div
        className={`max-w-6xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled ? 'glass-panel shadow-card' : 'bg-transparent border border-transparent'
        }`}
      >
        <div className="h-16 px-4 sm:px-5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 font-display font-extrabold text-lg tracking-tight shrink-0">
            <span className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-500 via-violet-500 to-rose-400 flex items-center justify-center text-ink-950 text-xs font-black shadow-glow-brand">
              H4U
            </span>
            <span className="text-white">
              Helper<span className="text-gradient">4U</span>
            </span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-semibold">
            {LINKS.map((l) => {
              const active = location.pathname === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`relative px-3.5 py-2 rounded-lg transition-colors ${
                    active ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {l.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute left-3.5 right-3.5 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-brand-400 to-violet-400"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Auth area */}
          <div className="hidden md:flex items-center gap-3">
            {token ? (
              <>
                <span className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-300">
                  <User className="w-4 h-4 text-cyan-300" />
                  <span className="max-w-[110px] truncate">{user.name || 'Account'}</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-rose-400 text-sm font-semibold transition-colors px-2"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-300 hover:text-white font-semibold text-sm px-3 py-2">
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="btn-primary flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm"
                >
                  <Zap className="w-4 h-4 fill-ink-950" /> Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl btn-ghost"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden border-t border-white/10"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {LINKS.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={`px-3 py-2.5 rounded-lg text-sm font-semibold ${
                      location.pathname === l.to ? 'text-white bg-white/5' : 'text-slate-400'
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
                <div className="h-px bg-white/10 my-2" />
                {token ? (
                  <button onClick={handleLogout} className="flex items-center gap-2 px-3 py-2.5 text-rose-400 text-sm font-semibold">
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                ) : (
                  <>
                    <Link to="/login" className="px-3 py-2.5 text-slate-300 text-sm font-semibold">Sign In</Link>
                    <Link to="/register" className="btn-primary text-center mt-1 px-4 py-2.5 rounded-xl text-sm">Get Started</Link>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="max-w-6xl mx-auto mt-2 px-1">
        <div className="meter-track opacity-40">
          <div className="meter-fill" />
        </div>
      </div>
    </header>
  );
}
