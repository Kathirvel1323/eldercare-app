import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldAlert, 
  PhoneCall, 
  X, 
  MapPin, 
  Heart, 
  CheckCircle, 
  Users, 
  Battery
} from 'lucide-react';
import { playChime } from '../../utils/audio';

export function EmergencyModal() {
  const { 
    emergencyModalOpen, 
    setEmergencyModalOpen, 
    profile, 
    familyMembers, 
    setActiveCallModal, 
    showToast, 
    readAloud, 
    soundEffects 
  } = useApp();

  const [stage, setStage] = useState('countdown');
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (!emergencyModalOpen) {
      setStage('countdown');
      setCountdown(5);
      return;
    }

    if (soundEffects) playChime('alert');
    readAloud('Emergency mode activated. Calling emergency services in 5 seconds. Tap cancel if this was a mistake.');

    let timer;
    if (stage === 'countdown' && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(c => c - 1);
        if (soundEffects && countdown > 1) playChime('alert');
      }, 1000);
    } else if (stage === 'countdown' && countdown === 0) {
      setStage('alerting');
      readAloud('Emergency services and your family have been notified. Live location shared.');
    }

    return () => clearTimeout(timer);
  }, [emergencyModalOpen, countdown, stage]);

  if (!emergencyModalOpen) return null;

  const cancelEmergency = () => {
    if (soundEffects) playChime('click');
    setEmergencyModalOpen(false);
    showToast('Emergency SOS Cancelled', 'No emergency calls were made.', 'info');
  };

  const instantCall = () => {
    setStage('alerting');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white border-2 border-red-500 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col my-4">
        
        {/* Top Emergency Banner */}
        <div className="bg-elder-emergency text-white p-4 text-center relative">
          <button 
            onClick={cancelEmergency}
            className="absolute top-3 right-3 p-1.5 rounded-xl bg-black/20 hover:bg-black/40 text-white"
            aria-label="Close Emergency Modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-1.5">
            <ShieldAlert className="w-6 h-6 text-white fill-current" />
          </div>

          <h2 className="text-xl sm:text-2xl font-black tracking-tight">
            EMERGENCY ASSISTANCE
          </h2>
          <p className="text-red-100 font-semibold text-xs mt-0.5">
            24/7 Priority Medical & Family Alert System
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-4">

          {stage === 'countdown' && (
            <div className="text-center space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
                <p className="text-red-900 text-sm font-bold">
                  Calling Emergency Dispatch & Alerting Family in:
                </p>
                <div className="my-2 text-5xl font-black text-elder-emergency animate-bounce">
                  {countdown}
                </div>
                <p className="text-xs text-red-700 font-medium">
                  Seconds remaining to cancel
                </p>
              </div>

              {/* Cancel Button */}
              <button
                onClick={cancelEmergency}
                className="w-full py-3.5 px-4 rounded-2xl bg-stone-200 hover:bg-stone-300 text-elder-text font-black text-lg border-2 border-stone-400 active:scale-95 transition-all"
              >
                ✕ CANCEL (MISTAKE)
              </button>

              {/* Immediate Call */}
              <button
                onClick={instantCall}
                className="w-full py-3 px-4 rounded-2xl bg-elder-emergency hover:bg-elder-emergency-dark text-white font-bold text-sm flex items-center justify-center space-x-1.5"
              >
                <PhoneCall className="w-4 h-4 fill-white" />
                <span>DON'T WAIT — CALL NOW</span>
              </button>
            </div>
          )}

          {stage === 'alerting' && (
            <div className="space-y-4">
              
              <div className="bg-emerald-50 border border-emerald-400 rounded-2xl p-3.5 flex items-start space-x-2.5">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-black text-emerald-950">
                    Emergency Alert Dispatched!
                  </h4>
                  <p className="text-xs font-semibold text-emerald-800">
                    Emergency services (112) connected. Live GPS & Profile transmitted.
                  </p>
                </div>
              </div>

              <div className="bg-elder-cream/80 border border-elder-border rounded-xl p-3 flex items-center justify-between text-xs font-bold text-elder-text">
                <div className="flex items-center space-x-1.5">
                  <MapPin className="w-4 h-4 text-elder-coral animate-pulse" />
                  <span>GPS: {profile.location}</span>
                </div>
                <div className="flex items-center space-x-1 text-elder-muted">
                  <Battery className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Battery {profile.batteryLevel}%</span>
                </div>
              </div>

              {/* One-Tap Family Dials */}
              <div>
                <h4 className="text-xs font-bold text-elder-text mb-2 flex items-center space-x-1.5">
                  <Users className="w-4 h-4 text-elder-teal" />
                  <span>Direct Family Calls:</span>
                </h4>
                
                <div className="grid grid-cols-2 gap-2">
                  {familyMembers.slice(0, 2).map((member) => (
                    <button
                      key={member.id}
                      onClick={() => {
                        setEmergencyModalOpen(false);
                        setActiveCallModal({ isOpen: true, type: 'audio', contact: member });
                      }}
                      className="p-3 rounded-xl bg-white border border-elder-border hover:border-elder-teal shadow-xs flex items-center space-x-2 text-left"
                    >
                      <img 
                        src={member.avatar} 
                        alt={member.name} 
                        className="w-8 h-8 rounded-full object-cover border border-elder-teal"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-elder-text text-xs truncate">
                          {member.name}
                        </p>
                        <p className="text-[10px] text-elder-muted">
                          {member.relation}
                        </p>
                      </div>
                      <PhoneCall className="w-3.5 h-3.5 text-elder-teal flex-shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Medical ID Snapshot */}
              <div className="bg-white border border-red-200 rounded-2xl p-3.5 shadow-xs space-y-2">
                <div className="flex items-center justify-between border-b border-elder-border pb-1.5">
                  <span className="font-black text-elder-emergency text-xs flex items-center space-x-1">
                    <Heart className="w-4 h-4 fill-current" />
                    <span>EMERGENCY MEDICAL ID</span>
                  </span>
                  <span className="text-[10px] font-bold bg-red-100 text-red-800 px-2 py-0.2 rounded-full">
                    Official
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[10px] text-elder-muted font-bold block">Patient</span>
                    <span className="font-black text-elder-text">{profile.fullName} ({profile.age})</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-elder-muted font-bold block">Blood Type</span>
                    <span className="font-black text-red-600">{profile.bloodGroup}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-elder-muted font-bold block">Allergies</span>
                    <span className="font-bold text-elder-text">{profile.allergies}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-elder-muted font-bold block">Conditions</span>
                    <span className="font-bold text-elder-text">{profile.conditions}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setEmergencyModalOpen(false)}
                className="w-full py-2.5 px-4 rounded-xl bg-stone-100 hover:bg-stone-200 text-elder-text font-bold text-xs border border-stone-300"
              >
                Close Emergency Screen
              </button>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
