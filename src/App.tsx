import React, { useState, useEffect } from 'react';
import { Layers, HelpCircle, Activity, Sparkles, User, Fingerprint } from 'lucide-react';
import { AccentColor, AuthTab, UserSession } from './types';
import ThreeDGrid from './components/ThreeDGrid';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ForgotPasswordForm from './components/ForgotPasswordForm';
import SuccessState from './components/SuccessState';

export default function App() {
  const [accent, setAccent] = useState<AccentColor>('cyan');
  const [activeTab, setActiveTab] = useState<AuthTab>('login');
  const [session, setSession] = useState<UserSession | null>(null);

  // Screen mouse coordinates for both 3D perspective grid and card tilt
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Set initial mouse position back to center on mount
  useEffect(() => {
    setMousePosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  }, []);

  // Handle high-precision tilt on cursor hovering coordinates
  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    setMousePosition({ x: clientX, y: clientY });

    // Find center coordinates of the card to calculate relative tilt offsets
    const cardElement = document.getElementById('tilt-card');
    if (!cardElement) return;

    const rect = cardElement.getBoundingClientRect();
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;

    // Relative distance calculation
    const dx = clientX - cardCenterX;
    const dy = clientY - cardCenterY;

    // Interpolate tilt parameters (Max degrees ~ 12deg to avoid screen clipping)
    const tiltX = -(dy / (window.innerHeight / 2)) * 12;
    const tiltY = (dx / (window.innerWidth / 2)) * 12;

    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Smooth magnetic snapping return back to zero angles
    setTilt({ x: 0, y: 0 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Callback on mock login success
  const handleAuthSuccess = (email: string, name: string) => {
    const defaultAvatars = ['OP', 'CR', 'NE', 'ZE'];
    setSession({
      email,
      name,
      avatar: defaultAvatars[Math.floor(Math.random() * defaultAvatars.length)],
      role: 'Administrator Node',
      joinDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    });
  };

  const handleLogout = () => {
    setSession(null);
    setActiveTab('login');
  };

  // Selector configs for theme details
  const getAccentText = () => {
    switch (accent) {
      case 'cyan': return 'text-cyan-400';
      case 'purple': return 'text-purple-400';
      case 'emerald': return 'text-emerald-400';
      case 'mono':
      default:
        return 'text-white/90';
    }
  };

  const getAccentGlow = () => {
    switch (accent) {
      case 'cyan': return 'box-shadow-cyan';
      case 'purple': return 'box-shadow-purple';
      case 'emerald': return 'box-shadow-emerald';
      case 'mono':
      default:
        return 'box-shadow-mono';
    }
  };

  return (
    <div 
      className="relative min-h-screen w-full bg-[#020202] text-zinc-100 overflow-hidden pt-4 pb-12 flex flex-col justify-between font-sans selection:bg-neutral-800 selection:text-white"
      onMouseMove={handleMouseMove}
    >
      {/* 3D Background Atmosphere Glows (Vantablack Sleek depth) */}
      <div className="absolute w-[600px] h-[600px] bg-indigo-900/5 rounded-full blur-[140px] -top-48 -left-48 pointer-events-none z-0"></div>
      <div className="absolute w-[400px] h-[400px] bg-purple-900/5 rounded-full blur-[120px] -bottom-24 -right-24 pointer-events-none z-0"></div>

      {/* Floating Geometric Wireframe Panels for 3D Perspective Depth */}
      <div className="absolute top-[15%] right-[10%] w-32 h-32 border border-white/5 rotate-[25deg] shadow-[20px_20px_40px_rgba(0,0,0,0.8)] pointer-events-none z-0 rounded-lg"></div>
      <div className="absolute bottom-[20%] left-[8%] w-48 h-48 border border-white/5 -rotate-[12deg] shadow-[-20px_20px_50px_rgba(0,0,0,0.9)] pointer-events-none z-0 rounded-2xl"></div>

      {/* Dynamic Canvas 3D Floor Perspective Grid Background */}
      <ThreeDGrid accent={accent} mousePosition={mousePosition} />

      {/* Modern High-End Top Header Menu */}
      <header className="relative w-full z-10 max-w-7xl mx-auto px-6 pt-4 flex items-center justify-between">
        <div className="flex items-center space-x-2.5 group cursor-help select-none">
          <div className="relative">
            <div className="absolute -inset-1 rounded-lg bg-current opacity-25 blur-sm transition-opacity group-hover:opacity-40" />
            <div className="relative p-2 rounded-lg bg-black border border-zinc-800/80 flex items-center justify-center">
              <Layers className={`w-5 h-5 ${getAccentText()} transition-colors duration-300`} />
            </div>
          </div>
          <div>
            <div className="text-sm font-bold tracking-widest text-white leading-none">NEXUS</div>
            <div className="text-[10px] font-mono tracking-widest text-zinc-500 mt-1 uppercase leading-none">Dimensional Core</div>
          </div>
        </div>

        {/* Minimalist interactive theme visualizer indicators */}
        <div className="flex items-center space-x-5 text-xs text-zinc-400 select-none">
          <div className="hidden sm:flex items-center space-x-2.5 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] uppercase text-zinc-650">Node Sync Live</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono text-zinc-600">ACCENT //</span>
            <span className={`text-[10px] font-mono font-bold tracking-wider uppercase ${getAccentText()}`}>
              {accent}
            </span>
          </div>
        </div>
      </header>

      {/* Core 3D Interactive Card Board */}
      <main className="relative flex-1 py-12 flex items-center justify-center z-10 px-4 sm:px-6">
        
        {session ? (
          <div className="w-full max-w-xl animate-fadeIn">
            <SuccessState 
              accent={accent} 
              onChangeAccent={setAccent} 
              session={session} 
              onLogout={handleLogout} 
            />
          </div>
        ) : (
          /* Card Space with perspective constraints */
          <div className="w-full max-w-md md:max-w-[800px] perspective-1000">
            <div
              id="tilt-card"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="relative w-full preserve-3d transition-all duration-300 ease-out select-none"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                height: window.innerWidth >= 768 ? '550px' : (activeTab === 'register' ? '580px' : '530px'),
                transition: isHovered ? 'none' : 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), height 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              
              {/* Card Hologram back glow effect */}
              <div 
                className="absolute inset-x-4 -inset-y-2 rounded-2xl opacity-15 blur-2.5xl pointer-events-none transition-all duration-500 ease-out z-0"
                style={{
                  backgroundColor: 
                    accent === 'cyan' ? '#06b6d4' : 
                    accent === 'purple' ? '#a855f7' : 
                    accent === 'emerald' ? '#10b981' : '#ffffff',
                  transform: 'translateZ(-50px)',
                }}
              />

              {/* Tilted Form Solid Body with CSS 3D Double-Sided flip properties */}
              <div 
                className="absolute inset-0 preserve-3d transition-transform duration-700 ease-out h-full w-full"
                style={{
                  transform: `rotateY(${activeTab === 'register' ? 180 : 0}deg)`,
                }}
              >
                
                {/* SIDE A: LOGIN FORM & FORGOT PASSWORD PANEL */}
                <div 
                  className="absolute inset-0 backface-hidden rounded-2xl bg-[#080808] border border-white/5 overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,1)] grid grid-cols-1 md:grid-cols-12 h-full w-full"
                  style={{ transform: 'translateZ(0px)' }}
                >
                  {/* LEFT PANE: BRANDING */}
                  <div className="hidden md:flex md:col-span-5 p-10 flex-col justify-between bg-gradient-to-b from-[#0c0c0c] to-[#050505] border-r border-white/5 relative h-full">
                    {/* Subtle micro reflection */}
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-700/20 to-transparent" />
                    
                    <div className="relative">
                      <div className="flex items-center gap-3 mb-10 select-none">
                        <div className="w-8 h-8 bg-zinc-100 flex items-center justify-center rounded-sm">
                          <div className="w-4 h-4 bg-black rotate-45" />
                        </div>
                        <span className="text-lg font-bold tracking-widest uppercase text-white font-sans">Nebulon</span>
                      </div>
                      
                      <h1 className="text-3xl font-light leading-tight mb-4 text-white">
                        Access the <br/>
                        <span className={`font-medium italic transition-colors duration-300 ${getAccentText()}`}>Dimension</span>
                      </h1>
                      
                      <p className="text-zinc-500 text-xs leading-relaxed max-w-[220px]">
                        Experience the next generation of spatial computing interfaces with our encrypted node access.
                      </p>
                    </div>

                    <div className="space-y-3 relative">
                      <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-zinc-500 font-bold">
                        <span className="w-6 h-[1px] bg-zinc-800"></span>
                        System Status: Operational
                      </div>
                      <div className="text-[10px] text-zinc-650 font-mono">
                        NODE_ID: 0x882_VANTABLACK
                      </div>
                    </div>
                  </div>

                  {/* RIGHT PANE: LOGIN FORM / FORGOT PASSWORD */}
                  <div className="col-span-1 md:col-span-12 md:pl-0 flex flex-col h-full bg-[#0a0a0a] p-6 sm:p-8 justify-center relative md:col-start-6">
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-700/10 to-transparent" />
                    <div className="relative h-full flex flex-col justify-between" style={{ transform: 'translateZ(30px)' }}>
                      {activeTab === 'forgot' ? (
                        <ForgotPasswordForm 
                          accent={accent}
                          onSwitchTab={setActiveTab}
                        />
                      ) : (
                        <LoginForm 
                          accent={accent}
                          onSwitchTab={setActiveTab}
                          onSuccess={handleAuthSuccess}
                        />
                      )}
                    </div>
                  </div>
                </div>

                {/* SIDE B: REGISTER FORM */}
                <div 
                  className="absolute inset-0 backface-hidden rounded-2xl bg-[#080808] border border-white/5 overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,1)] grid grid-cols-1 md:grid-cols-12 h-full w-full"
                  style={{ transform: 'rotateY(180deg) translateZ(0px)' }}
                >
                  {/* LEFT PANE of back face: Register Form (takes visually right column space of 3D rotated view) */}
                  <div className="col-span-1 md:col-span-7 flex flex-col h-full bg-[#0a0a0a] p-6 sm:p-8 justify-center relative">
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-700/10 to-transparent" />
                    <div className="relative h-full flex flex-col justify-between" style={{ transform: 'translateZ(30px)' }}>
                      <RegisterForm 
                        accent={accent}
                        onSwitchTab={setActiveTab}
                        onSuccess={handleAuthSuccess}
                      />
                    </div>
                  </div>

                  {/* RIGHT PANE of back face: Branding Pane */}
                  <div className="hidden md:flex md:col-span-5 p-10 flex-col justify-between bg-gradient-to-b from-[#0c0c0c] to-[#050505] border-l border-white/5 relative h-full">
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-700/20 to-transparent" />
                    
                    <div className="relative">
                      <div className="flex items-center gap-3 mb-10 select-none">
                        <div className="w-8 h-8 bg-zinc-100 flex items-center justify-center rounded-sm">
                          <div className="w-4 h-4 bg-black rotate-45" />
                        </div>
                        <span className="text-lg font-bold tracking-widest uppercase text-white font-sans">Nebulon</span>
                      </div>
                      
                      <h1 className="text-3xl font-light leading-tight mb-4 text-white">
                        Access the <br/>
                        <span className={`font-medium italic transition-colors duration-300 ${getAccentText()}`}>Dimension</span>
                      </h1>
                      
                      <p className="text-zinc-500 text-xs leading-relaxed max-w-[220px]">
                        Experience the next generation of spatial computing interfaces with our encrypted node access.
                      </p>
                    </div>

                    <div className="space-y-3 relative">
                      <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-zinc-500 font-bold">
                        <span className="w-6 h-[1px] bg-zinc-800"></span>
                        System Status: Operational
                      </div>
                      <div className="text-[10px] text-zinc-650 font-mono">
                        NODE_ID: 0x882_VANTABLACK
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}
      </main>

      {/* Floating 3D Overlaid Pill Badge from Sleek Interface Theme */}
      <div className="hidden lg:flex absolute bottom-10 right-10 w-48 h-12 bg-white/5 border border-white/10 backdrop-blur-md rounded-full items-center justify-center gap-4 px-6 z-10 pointer-events-none">
         <div className="flex -space-x-1.5">
            <div className="w-5 h-5 rounded-full bg-zinc-800 border-2 border-[#020202] flex items-center justify-center text-[7px] font-bold text-zinc-400">N</div>
            <div className="w-5 h-5 rounded-full bg-zinc-700 border-2 border-[#020202] flex items-center justify-center text-[7px] font-bold text-zinc-400">B</div>
            <div className="w-5 h-5 rounded-full bg-zinc-600 border-2 border-[#020202] flex items-center justify-center text-[7px] font-bold text-zinc-400">S</div>
         </div>
         <span className="text-[10px] text-zinc-400 font-medium uppercase tracking-tighter italic">Secure Cloud</span>
      </div>

      {/* Modern Tactile Footer */}
      <footer className="relative w-full z-10 max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between text-zinc-500 text-xs select-none gap-4">
        <div className="font-mono text-[10px] tracking-wide text-center sm:text-left select-none text-zinc-650">
          NEXUS SYST_LOG_OK // ALL VECTOR COORDS ALIGNED
        </div>
        <div className="flex items-center space-x-6">
          <button 
            type="button"
            onClick={() => {
              alert("Nexus Access Node: To navigate workspace screens, use the color customizers to change dimensions or flip cards vertically.");
            }}
            className="hover:text-zinc-300 font-light transition-colors flex items-center space-x-1 cursor-help"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Interactive Guide</span>
          </button>
          <span className="text-[#151515]">|</span>
          <span className="font-semibold text-zinc-550">Dim-Matrix Sandbox © 2026</span>
        </div>
      </footer>
    </div>
  );
}
