import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, Twitter, Instagram, Linkedin, ShieldCheck } from 'lucide-react';

const COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'Find Helpers', to: '/helpers' },
      { label: 'Become a Helper', to: '/register' },
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'How pricing works', to: '/#pricing' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Housekeeping', to: '/helpers' },
      { label: 'Cooking', to: '/helpers' },
      { label: 'Babysitting & Nanny', to: '/helpers' },
      { label: 'Elder care', to: '/helpers' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Helper4U', to: '/' },
      { label: 'Trust & verification', to: '/' },
      { label: 'Support', to: '/' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <Link to="/" className="flex items-center gap-2.5 font-display font-extrabold text-lg mb-4">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-500 via-violet-500 to-rose-400 flex items-center justify-center text-ink-950 text-xs font-black">
                H4U
              </span>
              <span className="text-white">Helper<span className="text-gradient">4U</span></span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Background-verified household help, billed by the minute or the month, with every payment held in escrow until the work is done.
            </p>
            <div className="flex items-center gap-2 mt-5 text-xs font-semibold text-mint-400">
              <ShieldCheck className="w-4 h-4" /> Identity checks on every profile
            </div>
            <div className="flex items-center gap-3 mt-6">
              {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg btn-ghost flex items-center justify-center text-slate-400 hover:text-white"
                  aria-label="Social link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 grid grid-cols-3 gap-6">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="text-sm text-slate-400 hover:text-white transition-colors">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">Stay in the loop</h4>
            <p className="text-sm text-slate-400 mb-3">Occasional notes on new cities and features. No spam.</p>
            <form className="flex items-center gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="you@email.com"
                className="glass-input flex-1 min-w-0 text-sm rounded-lg px-3 py-2.5"
              />
              <button type="submit" className="btn-primary rounded-lg px-3.5 py-2.5 text-sm shrink-0">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Helper4U. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-slate-300">Privacy</a>
            <a href="#" className="hover:text-slate-300">Terms</a>
            <a href="#" className="hover:text-slate-300">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
