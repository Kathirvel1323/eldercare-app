import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Home, 
  Pill, 
  Activity, 
  Calendar, 
  Users, 
  Sparkles, 
  ShieldAlert, 
  Settings
} from 'lucide-react';

export function Navigation() {
  const { activePage, setActivePage, medicines, readAloud, voiceAssistance } = useApp();

  const pendingMedsCount = medicines.filter(m => !m.taken).length;

  const navItems = [
    { id: 'home', label: 'Home', icon: Home, color: 'text-elder-teal', badge: null },
    { id: 'medicines', label: 'Medicines', icon: Pill, color: 'text-elder-amber', badge: pendingMedsCount > 0 ? pendingMedsCount : null },
    { id: 'health', label: 'Health', icon: Activity, color: 'text-elder-sage', badge: null },
    { id: 'appointments', label: 'Appointments', icon: Calendar, color: 'text-elder-blue', badge: 'Today' },
    { id: 'family', label: 'Family', icon: Users, color: 'text-elder-coral', badge: 'New' },
    { id: 'wellness', label: 'Wellness', icon: Sparkles, color: 'text-elder-sage', badge: null },
    { id: 'emergency', label: 'Emergency', icon: ShieldAlert, color: 'text-elder-emergency', badge: null },
    { id: 'settings', label: 'Settings', icon: Settings, color: 'text-elder-muted', badge: null },
  ];

  const handleNavClick = (item) => {
    setActivePage(item.id);
    if (voiceAssistance) {
      readAloud(`Navigating to ${item.label}`);
    }
  };

  if (activePage === 'landing') return null;

  return (
    <>
      {/* DESKTOP / TABLET TOP NAVIGATION BAR */}
      <nav className="hidden md:block bg-white border-b border-elder-border sticky top-16 sm:top-18 z-20 transition-colors shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex space-x-1 py-2 overflow-x-auto no-scrollbar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              const isEmergency = item.id === 'emergency';

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={`flex-1 min-w-[95px] max-w-[140px] flex items-center justify-center py-2 px-3 rounded-xl transition-all font-bold text-xs sm:text-sm relative ${
                    isActive
                      ? isEmergency 
                        ? 'bg-elder-emergency text-white shadow-xs' 
                        : 'bg-elder-teal text-white shadow-xs'
                      : isEmergency
                        ? 'text-elder-emergency bg-elder-emergency-soft/50 hover:bg-elder-emergency-soft border border-elder-emergency/30'
                        : 'text-elder-text hover:bg-elder-cream/80 hover:text-elder-teal'
                  }`}
                  aria-label={`Go to ${item.label}`}
                >
                  <div className="flex items-center space-x-1.5">
                    <Icon className={`w-4 h-4 sm:w-4.5 sm:h-4.5 ${isActive ? 'text-white' : item.color}`} />
                    <span className="tracking-tight">{item.label}</span>
                  </div>

                  {item.badge && !isActive && (
                    <span className="absolute top-1 right-1 px-1.5 py-0.2 text-[9px] font-black bg-elder-coral text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-elder-border shadow-lifted">
        <div className="grid grid-cols-5 gap-1 px-2 py-1.5">
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all relative ${
                  isActive
                    ? 'bg-elder-teal text-white shadow-xs'
                    : 'text-elder-text active:bg-elder-cream'
                }`}
                style={{ minHeight: '52px' }}
                aria-label={item.label}
              >
                <div className="relative">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : item.color}`} />
                  {item.badge && !isActive && (
                    <span className="absolute -top-1 -right-2 px-1 text-[9px] font-bold bg-elder-coral text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={`text-[11px] font-bold mt-0.5 tracking-tight ${isActive ? 'text-white' : 'text-elder-text'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
        {/* Mobile secondary quick switch bar */}
        <div className="flex justify-between items-center px-4 py-1 bg-elder-cream/70 border-t border-elder-border text-[11px] font-bold">
          <button 
            onClick={() => setActivePage('wellness')}
            className={`px-2.5 py-0.5 rounded-lg flex items-center space-x-1 ${activePage === 'wellness' ? 'bg-elder-teal text-white' : 'text-elder-text'}`}
          >
            <Sparkles className="w-3 h-3" />
            <span>Wellness</span>
          </button>
          <button 
            onClick={() => setActivePage('emergency')}
            className={`px-2.5 py-0.5 rounded-lg flex items-center space-x-1 text-elder-emergency font-bold ${activePage === 'emergency' ? 'bg-elder-emergency text-white' : 'bg-red-50'}`}
          >
            <ShieldAlert className="w-3 h-3" />
            <span>Emergency SOS</span>
          </button>
          <button 
            onClick={() => setActivePage('settings')}
            className={`px-2.5 py-0.5 rounded-lg flex items-center space-x-1 ${activePage === 'settings' ? 'bg-elder-teal text-white' : 'text-elder-text'}`}
          >
            <Settings className="w-3 h-3" />
            <span>Settings</span>
          </button>
        </div>
      </nav>
    </>
  );
}
