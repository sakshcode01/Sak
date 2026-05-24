import { useState, useEffect } from 'react';
import { Shield, Sparkles, LogOut, Terminal, Cpu, Database, Activity, RefreshCw } from 'lucide-react';
import { AccentColor, UserSession } from '../types';

interface SuccessStateProps {
  accent: AccentColor;
  onChangeAccent: (color: AccentColor) => void;
  session: UserSession;
  onLogout: () => void;
}

export default function SuccessState({ accent, onChangeAccent, session, onLogout }: SuccessStateProps) {
  // Mock live telemetry
  const [latency, setLatency] = useState(12);
  const [uptime, setUptime] = useState(0);
  const [cpuUsage, setCpuUsage] = useState(4.2);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Live counters simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => Math.max(8, Math.min(30, prev + (Math.random() - 0.5) * 4)));
      setCpuUsage(prev => Math.max(1.5, Math.min(18.0, prev + (Math.random() - 0.5) * 2.5)));
      setUptime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const refreshCore = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLatency(9);
    }, 800);
  };

  const getAccentBorder = () => {
    switch (accent) {
      case 'cyan': return 'border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.1)]';
      case 'purple': return 'border-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.1)]';
      case 'emerald': return 'border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.1)]';
      case 'mono':
      default:
        return 'border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)]';
    }
  };

  const getAccentBg = (alpha = 0.1) => {
    switch (accent) {
      case 'cyan': return `rgba(6, 182, 212, ${alpha})`;
      case 'purple': return `rgba(168, 85, 247, ${alpha})`;
      case 'emerald': return `rgba(16, 185, 129, ${alpha})`;
      case 'mono':
      default:
        return `rgba(255, 255, 255, ${alpha})`;
    }
  };

  const getAccentText = () => {
    switch (accent) {
      case 'cyan': return 'text-cyan-400';
      case 'purple': return 'text-purple-400';
      case 'emerald': return 'text-emerald-400';
      case 'mono':
      default:
        return 'text-white';
    }
  };

  const getAccentButtonActive = (type: AccentColor) => {
    if (accent === type) {
      switch (type) {
        case 'cyan': return 'border-cyan-500 bg-cyan-950/40 text-cyan-450';
        case 'purple': return 'border-purple-500 bg-purple-950/40 text-purple-450';
        case 'emerald': return 'border-emerald-500 bg-emerald-950/40 text-emerald-450';
        case 'mono':
        default:
          return 'border-white bg-neutral-900 text-white';
      }
    }
    return 'border-neutral-800 bg-neutral-950/80 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200';
  };

  return (
    <div 
      className={`w-full max-w-xl mx-auto backdrop-blur-2xl bg-black/75 border rounded-2xl p-6 sm:p-8 select-none overflow-hidden transition-all duration-500 ${getAccentBorder()}`}
      id="success-dashboard-outer"
    >
      {/* Upper Layout */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-neutral-800/85 pb-6">
        <div className="flex items-center space-x-4">
          {/* 3D Circular Ambient Avatar */}
          <div className="relative group cursor-help">
            <div className={`absolute -inset-1.5 rounded-full blur-md opacity-40 group-hover:opacity-75 transition-opacity duration-500 animate-pulse`} style={{ backgroundColor: getAccentBg(0.4) }} />
            <div className="relative w-14 h-14 rounded-full bg-neutral-900 border border-neutral-700/60 overflow-hidden flex items-center justify-center font-sans font-bold text-neutral-200 text-lg">
              {session.name ? session.name.substring(0, 2).toUpperCase() : 'OP'}
            </div>
            <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 border-2 border-black flex items-center justify-center" title="Network Connected" />
          </div>

          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start space-x-2">
              <h3 className="text-xl font-bold text-neutral-100 font-sans tracking-tight">
                {session.name || 'Anonymous User'}
              </h3>
              <Shield className={`w-4 h-4 ${getAccentText()}`} title="Credential Verified" />
            </div>
            <p className="text-xs text-neutral-400 font-mono mt-0.5 mt-1">
              Authorized Operational Node: {session.email}
            </p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="flex items-center space-x-1.5 px-3.5 py-2 border border-neutral-800 hover:border-neutral-750 bg-neutral-900/40 hover:bg-neutral-950 text-neutral-400 hover:text-red-400 transition-all rounded-lg text-xs font-semibold cursor-pointer group active:scale-[0.97]"
        >
          <LogOut className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          <span>Exit Workspace</span>
        </button>
      </div>

      {/* Visual Workspace Toggles: Accent Color Selector */}
      <div className="mt-6">
        <div className="flex items-center space-x-2 mb-3">
          <Sparkles className={`w-4 h-4 ${getAccentText()}`} />
          <h4 className="text-xs font-bold font-sans tracking-wider text-neutral-400 uppercase">
            Holographic Accents Configuration
          </h4>
        </div>
        <div className="grid grid-cols-4 gap-2.5">
          <button
            onClick={() => onChangeAccent('mono')}
            className={`py-2 px-1 text-center rounded-xl border text-xs font-medium cursor-pointer transition-all duration-300 ${getAccentButtonActive('mono')}`}
          >
            Slate Mono
          </button>
          <button
            onClick={() => onChangeAccent('cyan')}
            className={`py-2 px-1 text-center rounded-xl border text-xs font-medium cursor-pointer transition-all duration-300 ${getAccentButtonActive('cyan')}`}
          >
            Cyan Neon
          </button>
          <button
            onClick={() => onChangeAccent('purple')}
            className={`py-2 px-1 text-center rounded-xl border text-xs font-medium cursor-pointer transition-all duration-300 ${getAccentButtonActive('purple')}`}
          >
            Cyber Violet
          </button>
          <button
            onClick={() => onChangeAccent('emerald')}
            className={`py-2 px-1 text-center rounded-xl border text-xs font-medium cursor-pointer transition-all duration-300 ${getAccentButtonActive('emerald')}`}
          >
            Emerald Grid
          </button>
        </div>
      </div>

      {/* Real-time System Telemetry Panel */}
      <div className="mt-6 border border-neutral-850/70 bg-neutral-950/40 rounded-xl p-4">
        <div className="flex items-center justify-between pb-3.5 border-b border-neutral-900 mb-3.5 select-none text-neutral-400">
          <div className="flex items-center space-x-2">
            <Terminal className={`w-4 h-4 ${getAccentText()}`} />
            <span className="text-xs font-bold font-sans tracking-wider uppercase">Node Signal Monitors</span>
          </div>
          <button 
            onClick={refreshCore} 
            disabled={isRefreshing}
            className="text-neutral-500 hover:text-neutral-300 transition-colors pointer-cursor"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-cyan-400' : ''}`} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 font-mono text-center select-none">
          <div className="p-2.5 rounded-lg bg-neutral-900/40 border border-neutral-900">
            <div className="flex items-center justify-center space-x-1 text-neutral-500 mb-1">
              <Activity className="w-3.5 h-3.5" />
              <span className="text-[10px] uppercase">Latency</span>
            </div>
            <span className="text-sm font-bold text-neutral-200">
              {isRefreshing ? '---' : `${latency.toFixed(1)} ms`}
            </span>
          </div>

          <div className="p-2.5 rounded-lg bg-neutral-900/40 border border-neutral-900">
            <div className="flex items-center justify-center space-x-1 text-neutral-500 mb-1">
              <Cpu className="w-3.5 h-3.5" />
              <span className="text-[10px] uppercase">Core Load</span>
            </div>
            <span className="text-sm font-bold text-neutral-200">
              {isRefreshing ? '---' : `${cpuUsage.toFixed(1)}%`}
            </span>
          </div>

          <div className="p-2.5 rounded-lg bg-neutral-900/40 border border-neutral-900">
            <div className="flex items-center justify-center space-x-1 text-neutral-500 mb-1">
              <Database className="w-3.5 h-3.5" />
              <span className="text-[10px] uppercase">Sync Secs</span>
            </div>
            <span className="text-sm font-bold text-neutral-200">
              {uptime}s
            </span>
          </div>
        </div>

        {/* CSS Spark Mini Real-time Graph Visualizer */}
        <div className="mt-4">
          <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono mb-1.5 px-0.5">
            <span>NETWORK COORDINATES VECTOR</span>
            <span className={getAccentText()}>SECURE CONNECTION LIVE</span>
          </div>
          <div className="h-8 w-full bg-neutral-900/45 rounded border border-neutral-905 overflow-hidden relative flex items-end">
            {/* Render a pulsing real SVG path dynamically reacting */}
            <svg className="w-full h-full absolute inset-0 text-neutral-800" preserveAspectRatio="none">
              <path
                d={`M 0 20 Q ${Math.abs(Math.sin(uptime/4)*80)} ${Math.abs(Math.cos(uptime/5)*26)} 250 ${Math.abs(Math.sin(uptime/2)*30)} T 600 20`}
                fill="none"
                stroke={getAccentBg(0.18)}
                strokeWidth="1.5"
                className="transition-all duration-1000"
              />
              <path
                d={`M 0 16 C 50 ${Math.abs(Math.cos(uptime/3)*25)}, 150 ${Math.abs(Math.sin(uptime/4)*32)}, 300 16 T 600 16`}
                fill="none"
                stroke={getAccentBg(0.6)}
                strokeWidth="1.5"
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-black/25 to-transparent pointer-none" />
          </div>
        </div>
      </div>

      {/* Holograph system disclaimer */}
      <div className="mt-6 text-center text-[10px] text-neutral-600 font-mono">
        PREVIEW SANDBOX NODE VER: 107259C // SECURE SSL LAYER ACTIVE
      </div>
    </div>
  );
}
