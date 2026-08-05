import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LogIn, ShieldCheck } from "lucide-react";

// Replace this with your actual Render backend URL
const API_URL = "https://helper4u-v2sr.onrender.com";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(`${API_URL}/api/auth/login`, {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/dashboard");
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Login failed. Please verify credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-16 relative">
      <div className="absolute inset-0 bg-aurora-c opacity-40 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative max-w-md w-full glass-panel rounded-3xl p-8 shadow-card"
      >
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-500 to-violet-500 flex items-center justify-center mb-6 shadow-glow-brand">
          <LogIn className="w-6 h-6 text-white" />
        </div>

        <h2 className="font-display text-2xl font-bold text-white mb-1">
          Sign in to Helper4U
        </h2>

        <p className="text-sm text-slate-400 mb-6">
          Book verified help or manage your active engagements.
        </p>

        {error && (
          <div className="bg-rose-500/10 text-rose-300 border border-rose-500/20 text-sm p-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">
              Email Address
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="glass-input w-full text-sm rounded-xl p-3"
              placeholder="you@email.com"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">
              Password
            </label>

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="glass-input w-full text-sm rounded-xl p-3"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3.5 rounded-xl text-sm disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="flex items-center gap-1.5 justify-center text-xs text-slate-500 mt-6">
          <ShieldCheck className="w-3.5 h-3.5 text-mint-400" />
          Your data is encrypted end to end.
        </p>

        <p className="text-center text-sm text-slate-400 mt-4">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-cyan-300 font-semibold hover:text-cyan-200"
          >
            Register here
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
