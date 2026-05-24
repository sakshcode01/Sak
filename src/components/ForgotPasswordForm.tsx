import React, { useState } from 'react';
import { Mail, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { AccentColor, AuthTab } from '../types';

interface ForgotPasswordFormProps {
  accent: AccentColor;
  onSwitchTab: (tab: AuthTab) => void;
}

export default function ForgotPasswordForm({ accent, onSwitchTab }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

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
      case 'cyan': return 'text-cyan-400';
      case 'purple': return 'text-purple-400';
      case 'emerald': return 'text-emerald-400';
      case 'mono':
      default:
        return 'text-white/80';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email) {
      setError('Please provide your recovery email.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Email structure unrecognized.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <div 
      id="forgot-form-container"
      className="w-full flex flex-col justify-between py-1 h-full select-none"
    >
      {/* Form Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center p-3 mb-3 rounded-2xl bg-neutral-900 border border-neutral-800 shadow-inner group transition-transform duration-500 hover:rotate-12 hover:scale-105">
          <ShieldCheck className={`w-8 h-8 ${accentTextColor()} transition-colors duration-300`} />
        </div>
        <h2 className="text-2xl font-bold font-sans text-neutral-100 tracking-tight">
          Recover Key
        </h2>
        <p className="text-sm font-light text-neutral-400 mt-1">
          Relink your operational account coordinates
        </p>
      </div>

      {!success ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 text-xs rounded-xl bg-red-950/40 border border-red-900/40 text-red-400 animate-fadeIn mb-1 text-center font-mono">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-neutral-400 font-sans tracking-wide uppercase">
              Operational Comms Email
            </label>
            <div className={`relative flex items-center bg-neutral-900/90 border border-neutral-800/80 rounded-xl px-3.5 py-3 transition-all duration-300 ${accentBorderColor()}`}>
              <Mail className="absolute left-3.5 w-5 h-5 text-neutral-500 pointer-events-none" />
              <input
                type="text"
                placeholder="reboot@system.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="w-full pl-8 bg-transparent text-neutral-200 outline-none placeholder-neutral-600 text-sm font-light"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full relative py-3.5 px-4 rounded-xl font-heading text-sm font-semibold tracking-wide flex items-center justify-center transition-all duration-300 transform active:scale-[0.98] cursor-pointer ${accentButtonBg()} disabled:opacity-50 disabled:pointer-events-none mt-4`}
          >
            {loading ? (
              <div className="flex items-center space-x-2">
                <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                <span>Broadcasting Signals...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <span>Transmit Recovery Signal</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            )}
          </button>
        </form>
      ) : (
        <div className="text-center py-6 px-4 bg-neutral-900/30 border border-neutral-800/60 rounded-2xl animate-fadeIn space-y-4 select-none">
          <p className="text-sm text-neutral-300 font-light leading-relaxed">
            A secure holographic transmission has been directed to <span className={`font-mono text-xs ${accentTextColor()}`}>{email}</span>.
          </p>
          <p className="text-xs text-neutral-500">
            Recheck your hyper-inbox and load your credentials node key.
          </p>
        </div>
      )}

      {/* Return to Login */}
      <div className="text-center pt-8">
        <button
          type="button"
          onClick={() => onSwitchTab('login')}
          className="text-xs text-neutral-400 hover:text-neutral-200 font-light flex items-center justify-center space-x-1.5 mx-auto transition-colors duration-200 cursor-pointer group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>Go back to synapse alignment</span>
        </button>
      </div>
    </div>
  );
}
