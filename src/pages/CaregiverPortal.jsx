import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  Pill, 
  Activity, 
  Send, 
  Mic, 
  Battery, 
  MapPin, 
  ShieldCheck, 
  PhoneCall, 
  Video
} from 'lucide-react';

export function CaregiverPortal() {
  const { 
    profile, 
    medicines, 
    vitals, 
    sendCaregiverMessage, 
    setActiveCallModal, 
    setCurrentMode,
    setActivePage,
    showToast 
  } = useApp();

  const [messageText, setMessageText] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    sendCaregiverMessage(messageText.trim(), 'Anitha (Daughter)');
    setMessageText('');
  };

  const handleSimulateVoiceRecording = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setMessageText("Appa, don't forget to drink water and take your afternoon Calcium pill after lunch! Love you!");
      showToast('Voice transcription captured! 🎙️', 'Ready to send to Ravi.');
    }, 1800);
  };

  const takenMeds = medicines.filter(m => m.taken);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 animate-fade-in pb-24 md:pb-12">
      
      {/* 1. TOP CAREGIVER HEADER */}
      <div className="bg-gradient-to-br from-elder-coral to-elder-coral-dark text-white rounded-3xl p-4 sm:p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80" 
            alt="Anitha" 
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover border-2 border-white/30 shadow-xs"
          />
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-black uppercase tracking-wider bg-white/20 px-2 py-0.2 rounded-full">
                Caregiver Hub
              </span>
              <span className="text-[11px] font-semibold text-amber-200">
                Connected to Ravi Shankar (Father)
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight mt-0.5">
              Welcome, Anitha 👋
            </h1>
            <p className="text-xs text-amber-100 font-medium">
              Real-time peace of mind, medication tracking, and family notes.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setCurrentMode('senior');
            setActivePage('home');
          }}
          className="px-4 py-2 rounded-xl bg-white text-elder-coral hover:bg-elder-cream font-bold text-xs shadow-xs active:scale-95 transition-all"
        >
          ← Switch to Ravi's Senior View
        </button>
      </div>

      {/* 2. REAL-TIME TELEMETRY STATUS BAR */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white border border-elder-border rounded-2xl p-3.5 shadow-xs flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-elder-muted block">Safety Status</span>
            <span className="text-xs font-bold text-emerald-800 flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Active 10 mins ago</span>
            </span>
          </div>
        </div>

        <div className="bg-white border border-elder-border rounded-2xl p-3.5 shadow-xs flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-blue-100 text-elder-blue flex items-center justify-center font-bold">
            <Battery className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-elder-muted block">Phone Battery</span>
            <span className="text-xs font-bold text-elder-text">
              {profile.batteryLevel}% (Healthy charge)
            </span>
          </div>
        </div>

        <div className="bg-white border border-elder-border rounded-2xl p-3.5 shadow-xs flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-elder-muted block">GPS Safe Zone</span>
            <span className="text-xs font-bold text-elder-text">
              At Home (Indiranagar)
            </span>
          </div>
        </div>
      </div>

      {/* 3. CAREGIVER DASHBOARD GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Meds & Vitals (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Medication Tracker */}
          <div className="bg-white border border-elder-border rounded-3xl p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-elder-border pb-2">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-elder-amber flex items-center justify-center">
                  <Pill className="w-4 h-4" />
                </div>
                <h3 className="text-base font-black text-elder-text">Today's Medication Tracker</h3>
              </div>
              <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                {takenMeds.length} of {medicines.length} Taken
              </span>
            </div>

            <div className="space-y-2">
              {medicines.map((med) => (
                <div 
                  key={med.id}
                  className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                    med.taken ? 'bg-emerald-50/70 border-emerald-300' : 'bg-elder-bg border-elder-border'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] ${
                      med.taken ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-900'
                    }`}>
                      {med.taken ? '✓' : '⏰'}
                    </div>
                    <div>
                      <h4 className="font-bold text-elder-text text-xs">{med.name} ({med.dosage})</h4>
                      <p className="text-[10px] text-elder-muted">{med.timeSlot} • {med.timeString}</p>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    med.taken ? 'bg-emerald-200 text-emerald-950' : 'bg-amber-100 text-amber-900'
                  }`}>
                    {med.taken ? 'Taken' : 'Upcoming'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Vitals */}
          <div className="bg-white border border-elder-border rounded-3xl p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-elder-border pb-2">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-elder-teal flex items-center justify-center">
                  <Activity className="w-4 h-4" />
                </div>
                <h3 className="text-base font-black text-elder-text">Vitals & Health Logs</h3>
              </div>
              <span className="text-[10px] text-elder-muted">Updated {vitals.bloodPressure.time}</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="text-[10px] font-bold text-emerald-800 block">BP</span>
                <span className="text-base font-black text-emerald-950">{vitals.bloodPressure.systolic}/{vitals.bloodPressure.diastolic}</span>
                <span className="text-[9px] font-semibold text-emerald-700 block">Normal</span>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                <span className="text-[10px] font-bold text-amber-800 block">Sugar</span>
                <span className="text-base font-black text-amber-950">{vitals.bloodSugar.current}</span>
                <span className="text-[9px] font-semibold text-amber-700 block">Optimal Fasting</span>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
                <span className="text-[10px] font-bold text-rose-800 block">Pulse</span>
                <span className="text-base font-black text-rose-950">{vitals.heartRate.current} bpm</span>
                <span className="text-[9px] font-semibold text-rose-700 block">Steady</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Send Voice Note & Quick Actions (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="bg-white border border-elder-border rounded-3xl p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-elder-coral-soft text-elder-coral flex items-center justify-center">
                <Send className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-black text-elder-text">Send Message to Dad</h3>
                <p className="text-[10px] text-elder-muted">Appears directly on Ravi's screen</p>
              </div>
            </div>

            <form onSubmit={handleSendMessage} className="space-y-2.5">
              <textarea
                rows="2"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Type a loving message or voice note for Dad..."
                className="w-full p-3 rounded-xl border border-elder-border bg-elder-bg text-xs font-semibold focus:border-elder-coral"
              />

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleSimulateVoiceRecording}
                  disabled={isRecording}
                  className={`flex-1 py-2 px-2.5 rounded-xl border font-bold text-xs flex items-center justify-center space-x-1.5 transition-all ${
                    isRecording 
                      ? 'bg-red-500 text-white border-red-500 animate-pulse' 
                      : 'bg-elder-cream border-elder-border text-elder-text hover:bg-elder-sand'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5 text-elder-coral" />
                  <span>{isRecording ? 'Recording...' : '🎙️ Record Voice'}</span>
                </button>

                <button
                  type="submit"
                  disabled={!messageText.trim()}
                  className="py-2 px-4 rounded-xl bg-elder-coral hover:bg-elder-coral-dark text-white font-bold text-xs shadow-xs flex items-center justify-center space-x-1 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </div>
            </form>
          </div>

          {/* Fast Call Dad */}
          <div className="bg-white border border-elder-border rounded-3xl p-4 shadow-xs space-y-2.5">
            <h4 className="text-sm font-bold text-elder-text">Instant Call to Dad</h4>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setActiveCallModal({
                  isOpen: true,
                  type: 'audio',
                  contact: { name: 'Dad (Ravi)', relation: 'Father', avatar: profile.avatar }
                })}
                className="py-2.5 px-2 rounded-xl bg-elder-teal hover:bg-elder-teal-dark text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-xs"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Audio Call</span>
              </button>

              <button
                onClick={() => setActiveCallModal({
                  isOpen: true,
                  type: 'video',
                  contact: { name: 'Dad (Ravi)', relation: 'Father', avatar: profile.avatar }
                })}
                className="py-2.5 px-2 rounded-xl bg-elder-blue hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-xs"
              >
                <Video className="w-3.5 h-3.5" />
                <span>Video Call</span>
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
