import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Settings, 
  Type, 
  Volume2, 
  Sun, 
  Globe, 
  Heart, 
  Check, 
  Save
} from 'lucide-react';

export function SettingsPage() {
  const { 
    fontSize, 
    setFontSize, 
    highContrast, 
    setHighContrast, 
    voiceAssistance, 
    setVoiceAssistance,
    language,
    setLanguage,
    profile,
    setProfile,
    showToast,
    readAloud
  } = useApp();

  const [editName, setEditName] = useState(profile.fullName);
  const [editAge, setEditAge] = useState(profile.age);
  const [editBlood, setEditBlood] = useState(profile.bloodGroup);
  const [editAllergies, setEditAllergies] = useState(profile.allergies);
  const [editEmergency, setEditEmergency] = useState(profile.emergencyContact);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfile(prev => ({
      ...prev,
      fullName: editName,
      age: Number(editAge),
      bloodGroup: editBlood,
      allergies: editAllergies,
      emergencyContact: editEmergency
    }));
    showToast('Profile & Medical Settings Saved! ✅');
  };

  const handleTestVoice = () => {
    readAloud('Hello Ravi! This is your ElderCare voice assistant speaking clearly and gently.');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 animate-fade-in pb-24 md:pb-12">
      
      {/* 1. TOP HEADER */}
      <div className="space-y-0.5">
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-elder-teal">
          <Settings className="w-4 h-4" />
          <span>Accessibility & Preferences</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-elder-text tracking-tight">
          Accessibility & Settings
        </h1>
        <p className="text-xs sm:text-sm text-elder-muted font-medium">
          Make ElderCare comfortable for your eyes, ears, and hands.
        </p>
      </div>

      {/* 2. ACCESSIBILITY CONTROLS CARD */}
      <div className="bg-white border border-elder-border rounded-3xl p-4 sm:p-6 shadow-xs space-y-5">
        
        <h2 className="text-base sm:text-lg font-black text-elder-text flex items-center space-x-2">
          <Type className="w-5 h-5 text-elder-teal" />
          <span>Text Size (Typography Scaling)</span>
        </h2>

        {/* Font Size Selector */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { id: 'standard', label: 'Standard', sample: 'Aa Regular' },
            { id: 'large', label: 'Large', sample: 'Aa Large' },
            { id: 'xlarge', label: 'Extra Large', sample: 'Aa Max' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setFontSize(item.id);
                showToast(`Text size set to ${item.label}`);
              }}
              className={`p-3.5 rounded-2xl border-2 flex flex-col items-center justify-center space-y-1 text-center transition-all ${
                fontSize === item.id
                  ? 'bg-elder-teal text-white border-elder-teal shadow-xs scale-102'
                  : 'bg-elder-bg border-elder-border text-elder-text hover:bg-elder-cream'
              }`}
            >
              <span className="text-base font-black">{item.label}</span>
              <span className={`text-xs font-medium ${fontSize === item.id ? 'text-teal-100' : 'text-elder-muted'}`}>
                {item.sample}
              </span>
              {fontSize === item.id && (
                <span className="inline-flex items-center space-x-1 text-[10px] font-bold bg-white/20 px-2 py-0.2 rounded-full">
                  <Check className="w-3 h-3" />
                  <span>Selected</span>
                </span>
              )}
            </button>
          ))}
        </div>

        {/* High Contrast & Voice toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-elder-border">
          
          <div className="p-3.5 rounded-2xl bg-elder-bg border border-elder-border flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-elder-text flex items-center space-x-1.5">
                <Sun className="w-4 h-4 text-amber-500" />
                <span>High Contrast</span>
              </h4>
              <p className="text-[11px] text-elder-muted">
                Bold black/yellow borders for contrast
              </p>
            </div>

            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`w-12 h-7 rounded-full transition-colors relative p-0.5 ${
                highContrast ? 'bg-yellow-400' : 'bg-stone-300'
              }`}
            >
              <div className={`w-6 h-6 rounded-full bg-black transition-transform ${
                highContrast ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>

          <div className="p-3.5 rounded-2xl bg-elder-bg border border-elder-border flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-elder-text flex items-center space-x-1.5">
                <Volume2 className="w-4 h-4 text-elder-teal" />
                <span>Voice Read-Aloud</span>
              </h4>
              <p className="text-[11px] text-elder-muted">
                Reads medicines and messages aloud
              </p>
            </div>

            <button
              onClick={() => {
                const nextState = !voiceAssistance;
                setVoiceAssistance(nextState);
                if (nextState) handleTestVoice();
              }}
              className={`w-12 h-7 rounded-full transition-colors relative p-0.5 ${
                voiceAssistance ? 'bg-elder-teal' : 'bg-stone-300'
              }`}
            >
              <div className={`w-6 h-6 rounded-full bg-white transition-transform ${
                voiceAssistance ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>

        </div>

        {/* Language Selection */}
        <div className="pt-2 border-t border-elder-border space-y-2">
          <h4 className="text-sm font-bold text-elder-text flex items-center space-x-1.5">
            <Globe className="w-4 h-4 text-elder-blue" />
            <span>Language</span>
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'en', label: 'English' },
              { id: 'hi', label: 'हिंदी (Hindi)' },
              { id: 'es', label: 'Español' },
              { id: 'fr', label: 'Français' },
            ].map((lang) => (
              <button
                key={lang.id}
                onClick={() => {
                  setLanguage(lang.id);
                  showToast(`Language set to ${lang.label}`);
                }}
                className={`py-2 px-3 rounded-xl border font-bold text-xs text-center transition-all ${
                  language === lang.id
                    ? 'bg-elder-blue text-white border-elder-blue shadow-xs'
                    : 'bg-elder-bg border-elder-border text-elder-text hover:bg-elder-cream'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* 3. MEDICAL ID & PROFILE EDIT FORM */}
      <div className="bg-white border border-elder-border rounded-3xl p-4 sm:p-6 shadow-xs space-y-4">
        <h2 className="text-base sm:text-lg font-black text-elder-text flex items-center space-x-2">
          <Heart className="w-5 h-5 text-elder-emergency" />
          <span>My Medical ID & Emergency Profile</span>
        </h2>

        <form onSubmit={handleSaveProfile} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-elder-text mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3 py-2 text-xs font-bold rounded-xl border border-elder-border bg-elder-bg"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-elder-text mb-1">
                Age
              </label>
              <input
                type="number"
                value={editAge}
                onChange={(e) => setEditAge(e.target.value)}
                className="w-full px-3 py-2 text-xs font-bold rounded-xl border border-elder-border bg-elder-bg"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-elder-text mb-1">
                Blood Group
              </label>
              <input
                type="text"
                value={editBlood}
                onChange={(e) => setEditBlood(e.target.value)}
                className="w-full px-3 py-2 text-xs font-bold rounded-xl border border-elder-border bg-elder-bg"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-elder-text mb-1">
                Allergies
              </label>
              <input
                type="text"
                value={editAllergies}
                onChange={(e) => setEditAllergies(e.target.value)}
                className="w-full px-3 py-2 text-xs font-bold rounded-xl border border-elder-border bg-elder-bg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-elder-text mb-1">
              Primary Emergency Contact
            </label>
            <input
              type="text"
              value={editEmergency}
              onChange={(e) => setEditEmergency(e.target.value)}
              className="w-full px-3 py-2 text-xs font-bold rounded-xl border border-elder-border bg-elder-bg"
            />
          </div>

          <div className="pt-1">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-elder-teal hover:bg-elder-teal-dark text-white font-bold text-xs sm:text-sm shadow-xs flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Profile Changes</span>
            </button>
          </div>
        </form>
      </div>

    </div>
  );
}
