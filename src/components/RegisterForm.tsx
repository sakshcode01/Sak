import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, UserPlus, ShieldAlert } from 'lucide-react';
import { AccentColor, AuthTab } from '../types';

interface RegisterFormProps {
  accent: AccentColor;
  onSwitchTab: (tab: AuthTab) => void;
  onSuccess: (email: string, name: string) => void;
}

export default function RegisterForm({ accent, onSwitchTab, onSuccess }: RegisterFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // States
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Styling helper for active accent states
  const accentBorderColor = () => {
    switch (accent) {
      case 'cyan': return 'focus-within:border-cyan-500/80 focus-within:ring-1 focus-within:ring-cyan-500/30';
      case 'purple': return 'focus-within:border-purple-500/80 focus-within:ring-1 focus-within:ring-purple-500/30';
      case 'emerald': return 'focus-within:border-emerald-500/80 focus-within:ring-1 focus-within:ring-emerald-500/30';
      case 'mono':
      default:
        return 'focus-within:border-white/80 focus-within:ring-1 focus-within:ring-white/30';
    }
  };

  const accentButtonBg = () => {
    switch (accent) {
      case 'cyan': return 'bg-cyan-500 hover:bg-cyan-400 text-black shadow-[0_0_20px_rgba(6,182,212,0.3)]';
      case 'purple': return 'bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]';
      case 'emerald': return 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-[0_0_20px_rgba(16,185,129,0.3)]';
      case 'mono':
      default:
        return 'bg-white hover:bg-neutral-200 text-black shadow-[0_0_20px_rgba(255,255,255,0.15)]';
    }
  };

  const accentTextColor = () => {
    switch (accent) {
      case 'cyan': return 'text-cyan-400 group-hover:text-cyan-300';
      case 'purple': return 'text-purple-400 group-hover:text-purple-300';
      case 'emerald': return 'text-emerald-400 group-hover:text-emerald-300';
      case 'mono':
      default:
        return 'text-white/80 group-hover:text-white';
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation checks
    if (!name.trim()) {
      setError('Please choose a display moniker/username.');
      return;
    }
    if (!email) {
      setError('Please provide your operational email.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Email form is not valid.');
      return;
    }
    if (!password) {
      setError('Security access key must be assigned.');
      return;
    }
    if (password.length < 6) {
      setError('Security code must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Access codes do not align.');
      return;
    }
    if (!agreeTerms) {
      setError('Please acknowledge our sandbox operations treaty.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess(email, name);
    }, 1800);
  };

  return (
    <div 
      id="register-form-container"
      className="w-full flex flex-col justify-between py-1 h-full select-none"
      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }} 
    >
      {/* Form Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center p-3 mb-3 rounded-2xl bg-neutral-900 border border-neutral-800 shadow-inner group transition-transform duration-500 hover:rotate-12 hover:scale-105">
          <UserPlus className={`w-8 h-8 ${accentTextColor()} transition-colors duration-300`} />
        </div>
        <h2 className="text-2xl font-bold font-sans text-neutral-100 tracking-tight">
          Inscribe Node
        </h2>
        <p className="text-sm font-light text-neutral-400 mt-1">
          Inscribe your credentials across the network
        </p>
      </div>

      <form onSubmit={handleRegister} className="space-y-3.5">
        {/* Error Flag Alert */}
        {error && (
          <div className="p-3 text-xs rounded-xl bg-red-950/40 border border-red-900/40 text-red-400 animate-fadeIn mb-1 text-center font-mono select-none">
            {error}
          </div>
        )}

        {/* Name Field */}
        <div className="space-y-1">
          <label className="block text-xs font-semibold text-neutral-400 font-sans tracking-wide uppercase">
            User Moniker
          </label>
          <div className={`relative flex items-center bg-neutral-900/90 border border-neutral-800/80 rounded-xl px-3.5 py-2.5 transition-all duration-300 ${accentBorderColor()}`}>
            <User className="absolute left-3.5 w-4.5 h-4.5 text-neutral-500 pointer-events-none" />
            <input
              type="text"
              placeholder="NeonRider"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
              className="w-full pl-8 bg-transparent text-neutral-200 outline-none placeholder-neutral-600 text-sm font-light"
            />
          </div>
        </div>

        {/* Email Field */}
        <div className="space-y-1">
          <label className="block text-xs font-semibold text-neutral-400 font-sans tracking-wide uppercase">
            Comms Address
          </label>
          <div className={`relative flex items-center bg-neutral-900/90 border border-neutral-800/80 rounded-xl px-3.5 py-2.5 transition-all duration-300 ${accentBorderColor()}`}>
            <Mail className="absolute left-3.5 w-4.5 h-4.5 text-neutral-500 pointer-events-none" />
            <input
              type="text"
              placeholder="rider@neon.io"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full pl-8 bg-transparent text-neutral-200 outline-none placeholder-neutral-600 text-sm font-light"
            />
          </div>
        </div>

        {/* Passwords Flex Row */}
        <div className="grid grid-cols-2 gap-3">
          {/* Main Password */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-neutral-400 font-sans tracking-wide uppercase">
              Security Code
            </label>
            <div className={`relative flex items-center bg-neutral-900/90 border border-neutral-800/80 rounded-xl px-3.5 py-2.5 transition-all duration-300 ${accentBorderColor()}`}>
              <Lock className="absolute left-3.5 w-4.5 h-4.5 text-neutral-500 pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                className="w-full pl-8 bg-transparent text-neutral-200 outline-none placeholder-neutral-600 text-sm font-light"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-neutral-400 font-sans tracking-wide uppercase">
              Verify Code
            </label>
            <div className={`relative flex items-center bg-neutral-900/90 border border-neutral-800/80 rounded-xl px-3.5 py-2.5 transition-all duration-300 ${accentBorderColor()}`}>
              <Lock className="absolute left-3.5 w-4.5 h-4.5 text-neutral-500 pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
                className="w-full pl-8 bg-transparent text-neutral-200 outline-none placeholder-neutral-600 text-sm font-light"
              />
            </div>
          </div>
        </div>

        {/* Global show passwords switch & terms */}
        <div className="flex flex-col space-y-2 pt-1 selection:none">
          <label className="flex items-center space-x-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
              disabled={loading}
              className="w-4 h-4 accent-neutral-850 rounded bg-neutral-950 border-neutral-800 border cursor-pointer"
            />
            <span className="text-xs text-neutral-400 font-light select-none hover:text-neutral-300 transition-colors">
              Reveal access security key
            </span>
          </label>

          <label className="flex items-start space-x-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={() => setAgreeTerms(!agreeTerms)}
              disabled={loading}
              className="w-4 h-4 mt-0.5 accent-neutral-850 rounded bg-neutral-950 border-neutral-800 border cursor-pointer"
            />
            <span className="text-xs text-neutral-400 font-light select-none leading-relaxed hover:text-neutral-300 transition-colors">
              Agree with sandbox operations and cookie privacy rules
            </span>
          </label>
        </div>

        {/* Submit Register Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full relative py-3.5 px-4 rounded-xl font-sans text-sm font-semibold tracking-wide flex items-center justify-center transition-all duration-300 transform active:scale-[0.98] cursor-pointer ${accentButtonBg()} disabled:opacity-50 disabled:pointer-events-none mt-2`}
        >
          {loading ? (
            <div className="flex items-center space-x-2">
              <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              <span>Attaching Node Key...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <span>Write Signature</span>
              <UserPlus className="w-4 h-4" />
            </div>
          )}
        </button>
      </form>

      {/* Switch Tab Option */}
      <div className="text-center pt-5">
        <button
          type="button"
          onClick={() => onSwitchTab('login')}
          className="text-xs text-neutral-400 hover:text-neutral-200 font-light transition-colors duration-200 cursor-pointer"
        >
          Already holding key? <span className="font-semibold text-neutral-200 underline underline-offset-2">Synapse Sync</span>
        </button>
      </div>
    </div>
  );
}
