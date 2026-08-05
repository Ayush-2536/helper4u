import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck, Zap, Users, CreditCard, Sparkles, Clock, Star, ArrowRight,
  CheckCircle2, Bell, Calendar, TrendingUp, Wallet, ChefHat, Baby, Home as HomeIcon,
  HeartPulse, Sparkle, Sprout, UserCheck, LayoutDashboard, MapPin
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

function Reveal({ children, className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

const SERVICES = [
  { icon: HomeIcon, name: 'Housekeeping', desc: 'Daily tidying, deep cleans, laundry.', color: 'from-brand-500/20 to-brand-500/0', ring: 'text-brand-400' },
  { icon: ChefHat, name: 'Cooking', desc: 'Home-style meals, meal prep, diet-specific.', color: 'from-ember-400/20 to-ember-400/0', ring: 'text-ember-400' },
  { icon: Baby, name: 'Babysitting', desc: 'Trusted, background-checked sitters.', color: 'from-rose-400/20 to-rose-400/0', ring: 'text-rose-400' },
  { icon: Users, name: 'Nanny', desc: 'Full-time, live-in or live-out care.', color: 'from-violet-400/20 to-violet-400/0', ring: 'text-violet-400' },
  { icon: HeartPulse, name: 'Elder Care', desc: 'Companionship and daily assistance.', color: 'from-mint-400/20 to-mint-400/0', ring: 'text-mint-400' },
  { icon: Sparkle, name: 'Deep Cleaning', desc: 'Move-in, festival & seasonal resets.', color: 'from-cyan-400/20 to-cyan-400/0', ring: 'text-cyan-300' },
];

const STEPS = [
  { title: 'Register', desc: 'Create a household or helper account in under two minutes.' },
  { title: 'Find a helper', desc: 'Filter by service, pincode and shift to see verified matches.' },
  { title: 'Choose a plan', desc: 'Pick per-minute express help or a monthly placement.' },
  { title: 'Book the service', desc: 'Confirm a start time — funds move into escrow immediately.' },
  { title: 'Helper accepts', desc: 'Your helper confirms availability and the job is locked in.' },
  { title: 'Rate the visit', desc: 'Funds release on completion; leave a review for the record.' },
];

const FEATURES = [
  { icon: Zap, title: 'Per-minute metering', desc: 'Need 30 minutes of help, not a full day? Pay only for active working time — the meter stops the moment the job ends.', span: 'md:row-span-2', accent: 'text-brand-400 bg-brand-500/10 border-brand-500/20' },
  { icon: ShieldCheck, title: 'Police-verified profiles', desc: 'Every helper clears an identity and background check before going live on the platform.', span: '', accent: 'text-mint-400 bg-mint-500/10 border-mint-500/20' },
  { icon: CreditCard, title: 'Escrow-protected payments', desc: 'Money sits in escrow until both sides confirm the job is done.', span: '', accent: 'text-violet-400 bg-violet-500/10 border-violet-500/20' },
  { icon: LayoutDashboard, title: 'Real-time dashboard', desc: 'Track every booking, payment and rating from one workspace.', span: 'md:col-span-2', accent: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/20' },
  { icon: Bell, title: 'Live status alerts', desc: 'Know the moment a helper accepts, starts, or wraps a job.', span: '', accent: 'text-ember-400 bg-ember-500/10 border-ember-500/20' },
  { icon: UserCheck, title: 'Availability you can trust', desc: 'Helpers set live status — Available, Busy, or On Leave.', span: '', accent: 'text-rose-400 bg-rose-500/10 border-rose-500/20' },
];

const TESTIMONIALS = [
  { name: 'Priya Nair', role: 'Household, Bandra', quote: "I booked a cook for 90 minutes before a dinner party and paid exactly for that — no daily minimum, no haggling.", rating: 5 },
  { name: 'Arvind Mehta', role: 'Household, Andheri', quote: 'The escrow flow made the first booking feel safe. Payment only released once the visit was actually done.', rating: 5 },
  { name: 'Sunita Devi', role: 'Helper, Housekeeping', quote: 'I set my own hourly availability and get monthly placements through the app now, on top of quick express jobs.', rating: 4.9 },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="relative max-w-6xl mx-auto px-6 pt-16 sm:pt-20 pb-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            className="lg:col-span-7 space-y-8"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-brand-500/25 text-cyan-300 text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span>VERIFIED HELP, BILLED TO THE MINUTE</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-white">
              Trusted home help,
              <br />
              <span className="text-gradient">metered like a taxi.</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-slate-400 text-lg sm:text-xl max-w-xl leading-relaxed">
              Book background-verified cooks, maids and nannies on demand. Pay strictly for active working minutes, or lock in a monthly placement — every rupee held in escrow until the job is done.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-2">
              <Link to="/helpers" className="btn-primary px-8 py-4 rounded-2xl text-base flex items-center gap-2">
                <Zap className="w-5 h-5 fill-ink-950" /> Explore Helpers
              </Link>
              <Link to="/register" className="btn-ghost px-8 py-4 rounded-2xl text-base font-bold flex items-center gap-2">
                Become a Helper <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-6 pt-8 border-t border-white/8">
              <div>
                <h4 className="font-numeric text-3xl font-bold text-white">20K+</h4>
                <p className="text-xs text-slate-400 font-medium mt-1">Happy households</p>
              </div>
              <div>
                <h4 className="font-numeric text-3xl font-bold text-cyan-300">100%</h4>
                <p className="text-xs text-slate-400 font-medium mt-1">Identity verified</p>
              </div>
              <div>
                <h4 className="font-numeric text-3xl font-bold text-violet-300">4.9★</h4>
                <p className="text-xs text-slate-400 font-medium mt-1">Average rating</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Floating dashboard preview */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute -inset-6 bg-aurora-a rounded-[2.5rem] blur-2xl animate-pulse-glow pointer-events-none" />

            <div className="relative glass-panel rounded-3xl p-5 shadow-card animate-float">
              <div className="relative h-56 rounded-2xl overflow-hidden mb-4 group">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
                  alt="Verified helper profile"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-display font-bold text-lg text-white">Anita Roy</h3>
                      <ShieldCheck className="w-4 h-4 text-cyan-300" />
                    </div>
                    <p className="text-xs text-cyan-300 font-medium">Housekeeping &amp; Culinary</p>
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-ink-950/80 border border-white/10 text-xs font-bold text-ember-300 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-ember-300" /> 4.95
                  </div>
                </div>
              </div>

              {/* live meter card */}
              <div className="p-4 rounded-2xl bg-ink-800/80 border border-white/8 space-y-3 mb-3">
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-cyan-300" /> Live session meter
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-mint-500/10 text-mint-400 border border-mint-500/20 font-bold text-[10px] flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-mint-400 animate-ticker" /> LIVE
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="font-numeric text-3xl font-bold text-white">45</span>
                    <span className="text-sm font-semibold text-slate-400 ml-1">mins</span>
                  </div>
                  <span className="font-numeric text-2xl font-bold text-cyan-300">₹112.50</span>
                </div>
                <div className="meter-track">
                  <div className="meter-fill" style={{ width: '68%' }} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-ink-800/80 border border-white/8">
                  <span className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold"><Wallet className="w-3.5 h-3.5 text-violet-300" /> Escrow</span>
                  <span className="text-sm font-bold text-white block mt-1">Funds secured</span>
                </div>
                <div className="p-3 rounded-xl bg-ink-800/80 border border-white/8">
                  <span className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold"><Calendar className="w-3.5 h-3.5 text-ember-300" /> Next visit</span>
                  <span className="text-sm font-bold text-white block mt-1">Tomorrow, 9 AM</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-white/8">
        <Reveal className="max-w-2xl mb-12">
          <span className="text-xs font-bold tracking-widest text-cyan-300 uppercase">Services</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">One platform, every kind of home help</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.05}>
              <div className={`group relative overflow-hidden glass-card rounded-2xl p-6 h-full bg-gradient-to-br ${s.color}`}>
                <div className={`w-12 h-12 rounded-xl bg-ink-800 border border-white/10 flex items-center justify-center mb-5 ${s.ring} group-hover:scale-110 transition-transform`}>
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-1.5">{s.name}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
                <Link to="/helpers" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  Browse {s.name.toLowerCase()} helpers <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Feature masonry */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-white/8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest text-cyan-300 uppercase">Why Helper4U</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">Engineered for total confidence</h2>
          <p className="text-slate-400 text-sm mt-3">Background checks and escrow automation, combined into one booking flow.</p>
        </Reveal>

        <div className="grid md:grid-cols-3 auto-rows-[9rem] gap-5">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05} className={f.span}>
              <div className="glass-card rounded-2xl p-6 h-full flex flex-col">
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${f.accent}`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-white mb-1.5">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-white/8">
        <Reveal className="max-w-2xl mb-14">
          <span className="text-xs font-bold tracking-widest text-cyan-300 uppercase">How it works</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">From registration to review, in six steps</h2>
        </Reveal>

        <div className="relative">
          <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="relative">
                  <div className="w-12 h-12 rounded-full glass-panel border border-brand-500/30 flex items-center justify-center font-numeric font-bold text-cyan-300 mb-4 relative z-10">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h4 className="font-display font-bold text-white text-sm mb-1">{s.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Become a helper */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-white/8">
        <div className="grid lg:grid-cols-2 gap-10 items-center glass-panel rounded-3xl p-8 sm:p-12 overflow-hidden relative">
          <div className="absolute -right-24 -top-24 w-72 h-72 bg-ember-500/10 rounded-full blur-3xl" />
          <Reveal>
            <span className="text-xs font-bold tracking-widest text-ember-300 uppercase">For helpers</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">Turn your schedule into weekly earnings</h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              Set your own hours, take express jobs between placements, and get verified once to unlock every booking on the platform.
            </p>
            <ul className="space-y-3 mb-8">
              {['Flexible working hours', 'Weekly payouts, no waiting on invoices', 'Free professional verification & training', 'Grow from express jobs into monthly placements'].map((b) => (
                <li key={b} className="flex items-center gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-mint-400 shrink-0" /> {b}
                </li>
              ))}
            </ul>
            <Link to="/register" className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl">
              Apply as a Helper <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <div className="glass-card rounded-2xl p-6">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">This week's earnings</span>
              <div className="flex items-end justify-between mt-2 mb-4">
                <span className="font-numeric text-4xl font-bold text-white">₹6,240</span>
                <span className="flex items-center gap-1 text-mint-400 text-xs font-bold"><TrendingUp className="w-3.5 h-3.5" /> +18%</span>
              </div>
              <div className="flex items-end gap-2 h-20">
                {[40, 65, 30, 85, 95, 75, 100].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-brand-500/70 to-cyan-300/70" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-white/8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest text-cyan-300 uppercase">Testimonials</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">Households and helpers, both covered</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className="glass-card rounded-2xl p-6 h-full flex flex-col">
                <div className="flex items-center gap-1 mb-4 text-ember-300">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className={`w-4 h-4 ${idx < Math.round(t.rating) ? 'fill-ember-300' : 'opacity-20'}`} />
                  ))}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-white/8">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-brand-500 to-violet-500 flex items-center justify-center text-xs font-bold text-white">
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl glass-panel p-10 sm:p-14 text-center">
            <div className="absolute inset-0 bg-aurora-b opacity-60 pointer-events-none" />
            <div className="relative">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">Ready for help you can actually trust?</h2>
              <p className="text-slate-400 max-w-xl mx-auto mb-8">Book your first verified helper in minutes, or apply to start earning on your own schedule.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/helpers" className="btn-primary px-8 py-4 rounded-2xl flex items-center gap-2">
                  <Zap className="w-5 h-5 fill-ink-950" /> Find a Helper
                </Link>
                <Link to="/register" className="btn-ghost px-8 py-4 rounded-2xl font-bold flex items-center gap-2">
                  Become a Helper <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
