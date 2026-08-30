import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Heart, 
  ShieldAlert, 
  Volume2, 
  VolumeX, 
  Sun, 
  Moon, 
  Type, 
  Users, 
  User
} from 'lucide-react';

export function Header() {
  const { 
    activePage, 
    setActivePage, 
    fontSize, 
    setFontSize, 
    highContrast, 
    setHighContrast,
    voiceAssistance,
    setVoiceAssistance,
    currentMode,
    setCurrentMode,
    setEmergencyModalOpen,
    readAloud
  } = useApp();

  const cycleFontSize = () => {
    if (fontSize === 'standard') {
      setFontSize('large');
    } else if (fontSize === 'large') {
      setFontSize('xlarge');
    } else {
      setFontSize('standard');
    }
  };

  const getFontSizeLabel = () => {
    if (fontSize === 'standard') return 'A Regular';
    if (fontSize === 'large') return 'A+ Large';
    return 'A++ Max';
  };

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-elder-border transition-colors shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-18">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setActivePage('landing')}
              className="flex items-center space-x-2.5 group focus:outline-none focus:ring-2 focus:ring-elder-teal/30 rounded-xl p-1 text-left"
              aria-label="ElderCare Home"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-elder-teal to-elder-teal-dark flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
                <Heart className="w-5 h-5 fill-current text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-elder-text leading-none">
                    Elder<span className="text-elder-teal">Care</span>
                  </span>
                  <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-elder-sage-soft text-elder-sage-dark border border-elder-sage/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-elder-sage mr-1 animate-pulse"></span>
                    Connected
                  </span>
                </div>
                <p className="text-[11px] text-elder-muted font-semibold leading-tight">Digital Companion for Seniors</p>
              </div>
            </button>
          </div>

          {/* Quick Controls */}
          <div className="flex items-center space-x-2">
            
            {/* View Mode Switcher (Senior vs Caregiver) */}
            <div className="hidden md:flex items-center bg-elder-cream/70 p-1 rounded-xl border border-elder-border">
              <button
                onClick={() => {
                  setCurrentMode('senior');
                  if (activePage === 'caregiver' || activePage === 'landing') setActivePage('home');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-all ${
                  currentMode === 'senior' && activePage !== 'caregiver'
                    ? 'bg-elder-teal text-white shadow-xs'
                    : 'text-elder-text hover:bg-white/60'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Senior View</span>
              </button>
              <button
                onClick={() => {
                  setCurrentMode('caregiver');
                  setActivePage('caregiver');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-all ${
                  currentMode === 'caregiver' || activePage === 'caregiver'
                    ? 'bg-elder-coral text-white shadow-xs'
                    : 'text-elder-text hover:bg-white/60'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Caregiver Hub</span>
              </button>
            </div>

            {/* Font Size Scaler */}
            <button
              onClick={cycleFontSize}
              className="flex items-center space-x-1 px-2.5 py-1.5 sm:px-3 sm:py-2 bg-white border border-elder-border rounded-xl text-elder-text hover:border-elder-teal transition-all text-xs sm:text-sm font-bold shadow-xs active:scale-95"
              title="Change Text Size"
              aria-label="Change Text Size"
            >
              <Type className="w-4 h-4 text-elder-teal" />
              <span>{getFontSizeLabel()}</span>
            </button>

            {/* Voice Assistant Switch */}
            <button
              onClick={() => {
                const nextState = !voiceAssistance;
                setVoiceAssistance(nextState);
                if (nextState) {
                  readAloud('Voice assistant is active.');
                }
              }}
              className={`p-2 sm:px-2.5 sm:py-2 rounded-xl border transition-all flex items-center space-x-1 text-xs font-bold shadow-xs active:scale-95 ${
                voiceAssistance 
                  ? 'bg-elder-teal-soft border-elder-teal text-elder-teal-dark' 
                  : 'bg-white border-elder-border text-elder-muted'
              }`}
              title={voiceAssistance ? "Voice Assistant is ON" : "Voice Assistant is OFF"}
              aria-label="Toggle Voice Assistant"
            >
              {voiceAssistance ? (
                <>
                  <Volume2 className="w-4 h-4 text-elder-teal" />
                  <span className="hidden lg:inline">Voice On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-elder-muted" />
                  <span className="hidden lg:inline">Voice Off</span>
                </>
              )}
            </button>

            {/* High Contrast Toggle */}
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`p-2 rounded-xl border transition-all shadow-xs active:scale-95 ${
                highContrast 
                  ? 'bg-yellow-400 border-black text-black font-bold' 
                  : 'bg-white border-elder-border text-elder-text hover:border-elder-teal'
              }`}
              title="Toggle High Contrast"
              aria-label="Toggle High Contrast"
            >
              {highContrast ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-elder-muted" />}
            </button>

            {/* Primary EMERGENCY SOS BUTTON */}
            <button
              onClick={() => setEmergencyModalOpen(true)}
              className="px-3.5 py-2 sm:px-4 sm:py-2 bg-elder-emergency hover:bg-elder-emergency-dark text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-sm flex items-center space-x-1.5 animate-pulse-slow active:scale-95 transition-all"
              aria-label="Emergency SOS button"
            >
              <ShieldAlert className="w-4 h-4 fill-white" />
              <span>SOS HELP</span>
            </button>

          </div>
        </div>
      </div>
    </header>
  );
}
