import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, LogIn, Github, Fingerprint } from 'lucide-react';
import { AccentColor, AuthTab } from '../types';

interface LoginFormProps {
  accent: AccentColor;
  onSwitchTab: (tab: AuthTab) => void;
  onSuccess: (email: string, name: string) => void;
}

export default function LoginForm({ accent, onSwitchTab, onSuccess }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  // Validation, Loading & Progress states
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

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Dynamic Client-side validations
    if (!email) {
      setError('Please enter your email address.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please provide a valid email format.');
      return;
    }
    if (!password) {
      setError('Please enter your account password.');
      return;
    }
    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    // Success login trigger simulation with custom dynamic transitions
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const guestName = email.split('@')[0];
      const capitalizedName = guestName.charAt(0).toUpperCase() + guestName.slice(1);
      onSuccess(email, capitalizedName);
    }, 1800);
  };

  // Mock third-party logins
  const handleSocialMock = (provider: string) => {
    setError(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess(`guest@${provider}.com`, `Aesthetic Traveler (${provider})`);
    }, 1400);
  };

  return (
    <div 
      id="login-form-container"
      className="w-full flex flex-col justify-between py-1 h-full select-none"
      style={{ backfaceVisibility: 'hidden' }}
    >
      {/* 3D Form Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center p-3 mb-3 rounded-2xl bg-neutral-900 border border-neutral-800 shadow-inner group transition-transform duration-500 hover:rotate-12 hover:scale-105">
          <Fingerprint className={`w-8 h-8 ${accentTextColor()} transition-colors duration-300`} />
        </div>
        <h2 className="text-2xl font-bold font-sans text-neutral-100 tracking-tight">
          Welcome Creator
        </h2>
        <p className="text-sm font-light text-neutral-400 mt-1">
          Access your premium dashboard node
        </p>
      </div>

      {/* Actual Form fields */}
      <form onSubmit={handleLogin} className="space-y-4">
        {/* Error Notification Banner */}
        {error && (
          <div className="p-3 text-xs rounded-xl bg-red-950/40 border border-red-900/40 text-red-400 animate-fadeIn mb-2 text-center select-none font-mono">
            {error}
          </div>
        )}

        {/* Email Field Panel */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-neutral-400 font-sans tracking-wide uppercase">
            Email Node
          </label>
          <div className={`relative flex items-center bg-neutral-900/90 border border-neutral-800/80 rounded-xl px-3.5 py-3 transition-all duration-300 ${accentBorderColor()}`}>
            <Mail className="absolute left-3.5 w-5 h-5 text-neutral-500 pointer-events-none" />
            <input
              type="text"
              placeholder="operator@system.io"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full pl-8 bg-transparent text-neutral-200 outline-none placeholder-neutral-600 text-sm font-light"
            />
          </div>
        </div>

        {/* Password Field Panel */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="block text-xs font-semibold text-neutral-400 font-sans tracking-wide uppercase">
              Access Code
            </label>
            <button
              type="button"
              onClick={() => onSwitchTab('forgot')}
              className="text-xs font-medium text-neutral-500 hover:text-neutral-300 cursor-pointer transition-colors duration-200"
            >
              Recover Key?
            </button>
          </div>
          <div className={`relative flex items-center bg-neutral-900/90 border border-neutral-800/80 rounded-xl px-3.5 py-3 transition-all duration-300 ${accentBorderColor()}`}>
            <Lock className="absolute left-3.5 w-5 h-5 text-neutral-500 pointer-events-none" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className="w-full pl-8 pr-10 bg-transparent text-neutral-200 outline-none placeholder-neutral-600 text-sm font-light"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 w-5 h-5 text-neutral-500 hover:text-neutral-300 transition-colors pointer-cursor"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Keep signed in field */}
        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center space-x-2.5 cursor-pointer selection:none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
              disabled={loading}
              className="w-4 h-4 accent-neutral-800 text-neutral-800 rounded bg-neutral-950 border-neutral-800 border focus:ring-0 cursor-pointer"
            />
            <span className="text-xs text-neutral-400 font-light select-none hover:text-neutral-300 transition-colors duration-200">
              Set persistence lock
            </span>
          </label>
        </div>

        {/* Action Trigger Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full relative py-3.5 px-4 rounded-xl font-heading text-sm font-semibold tracking-wide flex items-center justify-center transition-all duration-300 transform active:scale-[0.98] cursor-pointer ${accentButtonBg()} disabled:opacity-50 disabled:pointer-events-none`}
        >
          {loading ? (
            <div className="flex items-center space-x-2">
              <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              <span>Decoding Credentials...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <span>Initiate Sync</span>
              <LogIn className="w-4 h-4" />
            </div>
          )}
        </button>
      </form>

      {/* Third Party Divider */}
      <div className="my-5 flex items-center justify-between select-none">
        <span className="h-px bg-neutral-800/60 w-1/4" />
        <span className="text-[10px] uppercase tracking-widest font-mono text-neutral-500">
          Or Sync Network
        </span>
        <span className="h-px bg-neutral-800/60 w-1/4" />
      </div>

      {/* Social Row */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          type="button"
          onClick={() => handleSocialMock('github')}
          disabled={loading}
          className="flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl border border-neutral-800 hover:border-neutral-700 bg-neutral-900/60 hover:bg-neutral-900/90 text-neutral-300 hover:text-white transition-all text-xs font-medium cursor-pointer"
        >
          <Github className="w-4 h-4" />
          <span>GitHub</span>
        </button>
        <button
          type="button"
          onClick={() => handleSocialMock('google')}
          disabled={loading}
          className="flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl border border-neutral-800 hover:border-neutral-700 bg-neutral-900/60 hover:bg-neutral-900/90 text-neutral-300 hover:text-white transition-all text-xs font-medium cursor-pointer"
        >
          {/* Flat stylized dynamic minimal web icon */}
          <span className="text-sm font-black font-serif leading-none text-neutral-400">G</span>
          <span>Google</span>
        </button>
      </div>

      {/* Switch Tab Option */}
      <div className="text-center">
        <button
          type="button"
          onClick={() => onSwitchTab('register')}
          className="text-xs text-neutral-400 hover:text-neutral-200 font-light transition-colors duration-200 cursor-pointer"
        >
          Don't have a node yet? <span className="font-semibold text-neutral-200 underline underline-offset-2">Inscribe Node</span>
        </button>
      </div>
    </div>
  );
}
