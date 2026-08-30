import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldAlert, 
  PhoneCall, 
  Heart, 
  MapPin, 
  Users, 
  Volume2, 
  ShieldCheck
} from 'lucide-react';

export function EmergencyPage() {
  const { 
    setEmergencyModalOpen, 
    setActiveCallModal, 
    familyMembers, 
    profile, 
    readAloud 
  } = useApp();

  const handleReadEmergencyInfo = () => {
    const text = `Emergency profile for ${profile.fullName}. Blood Group: ${profile.bloodGroup}. Allergies: ${profile.allergies}. Primary emergency contact: ${profile.emergencyContact}. Regular Doctor: ${profile.physician}.`;
    readAloud(text);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 animate-fade-in pb-24 md:pb-12 text-center">
      
      {/* Top Banner */}
      <div className="space-y-1">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-red-100 text-red-800 font-bold text-xs border border-red-200">
          <ShieldAlert className="w-3.5 h-3.5 text-elder-emergency" />
          <span>24/7 Rapid Emergency Response</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-elder-text tracking-tight">
          Emergency Assistance
        </h1>
        <p className="text-xs sm:text-sm text-elder-muted font-medium max-w-md mx-auto">
          Tap the red button below for immediate medical dispatch and family alerts.
        </p>
      </div>

      {/* 1. CENTRAL EMERGENCY BUTTON */}
      <div className="py-2">
        <button
          onClick={() => setEmergencyModalOpen(true)}
          className="w-full max-w-md mx-auto py-6 px-6 rounded-3xl bg-elder-emergency hover:bg-elder-emergency-dark active:scale-95 text-white font-black text-2xl sm:text-3xl shadow-lg flex flex-col items-center justify-center space-y-2 transition-all border-2 border-white animate-pulse-slow group"
          aria-label="Call Emergency Services"
        >
          <ShieldAlert className="w-10 h-10 sm:w-12 sm:h-12 fill-white group-hover:scale-105 transition-transform" />
          <span className="tracking-wide">CALL EMERGENCY</span>
          <span className="text-xs sm:text-sm font-semibold text-red-100">
            (Dial 112 / 911 Ambulance + Dispatch)
          </span>
        </button>
      </div>

      {/* 2. DIRECT SPEED DIALS */}
      <div className="space-y-3 max-w-md mx-auto">
        <h3 className="text-sm font-bold text-elder-text text-left flex items-center space-x-1.5">
          <Users className="w-4 h-4 text-elder-teal" />
          <span>Or Call Family Directly:</span>
        </h3>

        <div className="grid grid-cols-2 gap-2.5">
          {familyMembers.slice(0, 2).map((member) => (
            <button
              key={member.id}
              onClick={() => setActiveCallModal({ isOpen: true, type: 'audio', contact: member })}
              className="p-3.5 rounded-2xl bg-white border border-elder-border hover:border-elder-teal shadow-xs flex items-center space-x-2.5 text-left transition-all group"
            >
              <img 
                src={member.avatar} 
                alt={member.name} 
                className="w-9 h-9 rounded-full object-cover border border-elder-teal"
              />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-elder-text text-xs group-hover:text-elder-teal truncate">
                  Call {member.name}
                </p>
                <p className="text-[10px] text-elder-muted">
                  {member.relation}
                </p>
              </div>
              <PhoneCall className="w-4 h-4 text-elder-teal flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* 3. EMERGENCY MEDICAL ID PROFILE CARD */}
      <div className="bg-white border border-elder-border rounded-3xl p-4 sm:p-5 shadow-xs text-left space-y-4 max-w-xl mx-auto">
        <div className="flex items-center justify-between border-b border-elder-border pb-2.5">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-red-100 text-elder-emergency flex items-center justify-center">
              <Heart className="w-4 h-4 fill-current" />
            </div>
            <div>
              <h3 className="text-base font-black text-elder-text">Emergency Medical ID</h3>
              <p className="text-[10px] text-elder-muted">Available to paramedics</p>
            </div>
          </div>

          <button
            onClick={handleReadEmergencyInfo}
            className="p-1.5 rounded-lg bg-elder-cream text-elder-teal hover:bg-elder-sand"
            title="Read medical ID"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="p-2.5 rounded-xl bg-elder-bg border border-elder-border">
            <span className="text-[10px] text-elder-muted font-semibold block">Patient</span>
            <span className="font-black text-elder-text text-sm">{profile.fullName} ({profile.age})</span>
          </div>

          <div className="p-2.5 rounded-xl bg-elder-bg border border-elder-border">
            <span className="text-[10px] text-elder-muted font-semibold block">Blood Group</span>
            <span className="font-black text-red-600 text-sm">{profile.bloodGroup}</span>
          </div>

          <div className="p-2.5 rounded-xl bg-elder-bg border border-elder-border">
            <span className="text-[10px] text-elder-muted font-semibold block">Allergies</span>
            <span className="font-bold text-amber-800">{profile.allergies}</span>
          </div>

          <div className="p-2.5 rounded-xl bg-elder-bg border border-elder-border">
            <span className="text-[10px] text-elder-muted font-semibold block">Conditions</span>
            <span className="font-bold text-elder-text">{profile.conditions}</span>
          </div>

          <div className="p-2.5 rounded-xl bg-elder-bg border border-elder-border col-span-2">
            <span className="text-[10px] text-elder-muted font-semibold block">Primary ICE Contact</span>
            <span className="font-bold text-elder-teal">{profile.emergencyContact}</span>
          </div>
        </div>

        <div className="bg-elder-cream/80 border border-elder-border rounded-xl p-2.5 flex items-center justify-between text-xs font-semibold text-elder-text">
          <div className="flex items-center space-x-1.5">
            <MapPin className="w-3.5 h-3.5 text-elder-coral" />
            <span>Home: {profile.location}</span>
          </div>
          <div className="flex items-center space-x-1 text-emerald-700 text-[10px] font-bold">
            <ShieldCheck className="w-3 h-3" />
            <span>GPS Active</span>
          </div>
        </div>

      </div>

    </div>
  );
}
