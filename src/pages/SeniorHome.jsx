import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Pill, 
  Activity, 
  Calendar, 
  Users, 
  ShieldAlert, 
  Sparkles, 
  Volume2, 
  Check, 
  Clock, 
  Sun, 
  Droplets, 
  Footprints, 
  CheckCircle2
} from 'lucide-react';

export function SeniorHome() {
  const { 
    profile, 
    medicines, 
    toggleMedicineTaken, 
    remindLaterMedicine, 
    appointments, 
    familyFeed, 
    wellness, 
    setActivePage, 
    setEmergencyModalOpen,
    readAloud
  } = useApp();

  const nextMedicine = medicines.find(m => !m.taken) || medicines[0];
  const nextAppointment = appointments[0];
  const latestVoiceNote = familyFeed.find(f => f.type === 'voice') || familyFeed[0];
  const latestPhoto = familyFeed.find(f => f.type === 'photo') || familyFeed[1];

  const handleReadHomeSummary = () => {
    const summary = `Good morning ${profile.name}. Today is Sunday. Your next medicine is ${nextMedicine.name}, ${nextMedicine.dosage} at ${nextMedicine.timeString}. You have an appointment with ${nextAppointment.doctor} at ${nextAppointment.time}. You have a voice message from ${latestVoiceNote.sender}.`;
    readAloud(summary);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 animate-fade-in pb-24 md:pb-12">
      
      {/* 1. GREETING & AMBIENT SUMMARY BAR */}
      <section className="bg-white border border-elder-border rounded-3xl p-4 sm:p-6 shadow-xs relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            
            {/* Senior Photo Avatar */}
            <div className="relative flex-shrink-0">
              <img 
                src={profile.avatar} 
                alt={profile.name} 
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border-2 border-elder-teal/40 shadow-xs"
              />
              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow-xs" title="Online"></span>
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-elder-coral">
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Sunday, Aug 30 • 10:30 AM • 26°C Sunny</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-elder-text tracking-tight flex items-center gap-1.5">
                <span>Good morning, {profile.name}</span>
                <span className="inline-block animate-wave">👋</span>
              </h1>

              <p className="text-xs sm:text-sm text-elder-muted font-medium">
                Here is your prioritized daily health and family snapshot:
              </p>
            </div>

          </div>

          {/* Voice Reader Summary Button */}
          <button
            onClick={handleReadHomeSummary}
            className="self-start md:self-center px-4 py-2.5 bg-elder-teal-soft hover:bg-elder-teal/15 border border-elder-teal/30 rounded-xl text-elder-teal-dark font-bold text-xs sm:text-sm flex items-center space-x-1.5 shadow-xs active:scale-95 transition-all"
            title="Listen to today's summary"
          >
            <Volume2 className="w-4 h-4 text-elder-teal" />
            <span>Read Summary</span>
          </button>
        </div>
      </section>

      {/* 2. "TODAY" PRIORITY SNAPSHOT */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-black text-elder-text tracking-tight flex items-center space-x-2">
            <span className="w-2.5 h-5 bg-elder-coral rounded-full inline-block"></span>
            <span>TODAY'S SCHEDULE</span>
          </h2>
          <span className="text-xs font-bold text-elder-sage flex items-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>All on track</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Next Medicine */}
          <div className={`p-4 sm:p-5 rounded-3xl border-2 flex flex-col justify-between transition-all shadow-xs relative ${
            nextMedicine.taken 
              ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950' 
              : 'bg-white border-elder-border hover:border-elder-amber'
          }`}>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-elder-amber bg-amber-100 px-2 py-0.5 rounded-full border border-amber-200">
                  💊 NEXT PILL
                </span>
                <span className="text-xs font-bold text-elder-muted flex items-center space-x-1">
                  <Clock className="w-3 h-3 text-elder-amber" />
                  <span>{nextMedicine.timeString}</span>
                </span>
              </div>

              <div>
                <h3 className="text-lg font-black text-elder-text">
                  {nextMedicine.name}
                </h3>
                <p className="text-xs font-bold text-elder-coral mt-0.5">
                  {nextMedicine.dosage} • {nextMedicine.instructions}
                </p>
              </div>
            </div>

            <div className="pt-3 space-y-1.5">
              {nextMedicine.taken ? (
                <div className="w-full py-2 px-3 bg-emerald-600 text-white rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 shadow-xs">
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Taken for Today ✓</span>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => toggleMedicineTaken(nextMedicine.id)}
                    className="py-2.5 px-2 rounded-xl bg-elder-teal hover:bg-elder-teal-dark text-white font-bold text-xs shadow-xs flex items-center justify-center space-x-1 active:scale-95 transition-all"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Taken</span>
                  </button>
                  <button
                    onClick={() => remindLaterMedicine(nextMedicine.id)}
                    className="py-2.5 px-2 rounded-xl bg-elder-cream hover:bg-elder-sand border border-elder-border text-elder-text font-semibold text-[11px] text-center active:scale-95 transition-all"
                  >
                    Remind Later
                  </button>
                </div>
              )}
              <button
                onClick={() => setActivePage('medicines')}
                className="w-full text-center text-[11px] font-bold text-elder-muted hover:text-elder-teal pt-0.5"
              >
                View all medicines →
              </button>
            </div>
          </div>

          {/* Card 2: Next Doctor Visit */}
          <div className="p-4 sm:p-5 rounded-3xl bg-white border border-elder-border hover:border-elder-blue flex flex-col justify-between shadow-xs transition-all">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-elder-blue bg-blue-100 px-2 py-0.5 rounded-full border border-blue-200">
                  📅 CLINIC
                </span>
                <span className="text-[10px] font-black bg-elder-coral text-white px-2 py-0.5 rounded-full shadow-xs">
                  {nextAppointment.date}
                </span>
              </div>

              <div className="flex items-start space-x-2.5">
                <img 
                  src={nextAppointment.photo} 
                  alt={nextAppointment.doctor} 
                  className="w-10 h-10 rounded-xl object-cover border border-elder-blue flex-shrink-0"
                />
                <div>
                  <h3 className="text-base font-black text-elder-text">
                    {nextAppointment.doctor}
                  </h3>
                  <p className="text-xs font-bold text-elder-blue">
                    {nextAppointment.time} • {nextAppointment.specialty}
                  </p>
                </div>
              </div>

              <p className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 p-1.5 rounded-lg border border-emerald-200">
                🚗 {nextAppointment.companion}
              </p>
            </div>

            <div className="pt-3">
              <button
                onClick={() => setActivePage('appointments')}
                className="w-full py-2 px-3 rounded-xl bg-elder-blue hover:bg-blue-700 text-white font-bold text-xs shadow-xs flex items-center justify-center space-x-1.5 active:scale-95 transition-all"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>View Details</span>
              </button>
            </div>
          </div>

          {/* Card 3: Daily Routine */}
          <div className="p-4 sm:p-5 rounded-3xl bg-white border border-elder-border hover:border-elder-sage flex flex-col justify-between shadow-xs transition-all">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-elder-sage bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-200">
                  💧 ROUTINE
                </span>
                <span className="text-[10px] font-bold text-emerald-800">
                  7-Day Streak 🔥
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center space-x-1 text-elder-text">
                    <Droplets className="w-3.5 h-3.5 text-blue-500" />
                    <span>Water</span>
                  </span>
                  <span className="text-blue-700">{wellness.waterGlasses} / {wellness.waterGoal} Glasses</span>
                </div>
                <div className="w-full bg-elder-cream rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-blue-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${(wellness.waterGlasses / wellness.waterGoal) * 100}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between text-xs font-bold pt-0.5">
                  <span className="flex items-center space-x-1 text-elder-text">
                    <Footprints className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Walk</span>
                  </span>
                  <span className="text-emerald-700">{wellness.walkSteps} Steps</span>
                </div>
              </div>
            </div>

            <div className="pt-3">
              <button
                onClick={() => setActivePage('wellness')}
                className="w-full py-2 px-3 rounded-xl bg-elder-sage hover:bg-elder-sage-dark text-white font-bold text-xs shadow-xs flex items-center justify-center space-x-1.5 active:scale-95 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Open Routine</span>
              </button>
            </div>
          </div>

          {/* Card 4: Family Voice Message */}
          <div className="p-4 sm:p-5 rounded-3xl bg-elder-coral-soft/80 border border-elder-coral/30 hover:border-elder-coral flex flex-col justify-between shadow-xs transition-all">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-elder-coral bg-white px-2 py-0.5 rounded-full shadow-xs">
                  💌 FAMILY
                </span>
                <span className="text-[10px] font-bold text-elder-coral-dark">
                  {latestVoiceNote.time}
                </span>
              </div>

              <div className="flex items-center space-x-2.5">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80" 
                  alt={latestVoiceNote.sender} 
                  className="w-10 h-10 rounded-xl object-cover border border-elder-coral"
                />
                <div>
                  <h3 className="text-sm font-black text-elder-text">
                    {latestVoiceNote.sender} ({latestVoiceNote.relation})
                  </h3>
                  <p className="text-[11px] font-medium text-elder-muted line-clamp-1">
                    "{latestVoiceNote.text}"
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3">
              <button
                onClick={() => readAloud(latestVoiceNote.text)}
                className="w-full py-2 px-3 rounded-xl bg-elder-coral hover:bg-elder-coral-dark text-white font-bold text-xs shadow-xs flex items-center justify-center space-x-1.5 active:scale-95 transition-all"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Listen Message</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 3. "WHAT DO YOU NEED?" - COMPACT ACTION GRID */}
      <section className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-black text-elder-text tracking-tight flex items-center space-x-2">
            <span className="w-2.5 h-5 bg-elder-teal rounded-full inline-block"></span>
            <span>WHAT DO YOU NEED?</span>
          </h2>
          <span className="text-xs font-bold text-elder-muted">Quick Access</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          
          {/* Action 1: Medicines */}
          <button
            onClick={() => setActivePage('medicines')}
            className="p-4 rounded-2xl bg-white border border-elder-border hover:border-elder-amber flex flex-col items-center justify-center text-center space-y-2 transition-all active:scale-95 group shadow-xs"
          >
            <div className="w-12 h-12 rounded-xl bg-elder-amber-soft text-elder-amber flex items-center justify-center group-hover:scale-105 transition-transform">
              <Pill className="w-6 h-6" />
            </div>
            <div>
              <span className="text-sm font-black text-elder-text block">
                Medicines
              </span>
              <span className="text-[10px] font-semibold text-elder-muted">
                Pill List
              </span>
            </div>
          </button>

          {/* Action 2: Health */}
          <button
            onClick={() => setActivePage('health')}
            className="p-4 rounded-2xl bg-white border border-elder-border hover:border-elder-sage flex flex-col items-center justify-center text-center space-y-2 transition-all active:scale-95 group shadow-xs"
          >
            <div className="w-12 h-12 rounded-xl bg-elder-sage-soft text-elder-sage flex items-center justify-center group-hover:scale-105 transition-transform">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <span className="text-sm font-black text-elder-text block">
                Health
              </span>
              <span className="text-[10px] font-semibold text-elder-muted">
                BP & Pulse
              </span>
            </div>
          </button>

          {/* Action 3: Appointments */}
          <button
            onClick={() => setActivePage('appointments')}
            className="p-4 rounded-2xl bg-white border border-elder-border hover:border-elder-blue flex flex-col items-center justify-center text-center space-y-2 transition-all active:scale-95 group shadow-xs"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-elder-blue flex items-center justify-center group-hover:scale-105 transition-transform">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <span className="text-sm font-black text-elder-text block">
                Appointments
              </span>
              <span className="text-[10px] font-semibold text-elder-muted">
                Doctor Visits
              </span>
            </div>
          </button>

          {/* Action 4: Family */}
          <button
            onClick={() => setActivePage('family')}
            className="p-4 rounded-2xl bg-white border border-elder-border hover:border-elder-coral flex flex-col items-center justify-center text-center space-y-2 transition-all active:scale-95 group shadow-xs"
          >
            <div className="w-12 h-12 rounded-xl bg-elder-coral-soft text-elder-coral flex items-center justify-center group-hover:scale-105 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <span className="text-sm font-black text-elder-text block">
                Family
              </span>
              <span className="text-[10px] font-semibold text-elder-muted">
                Calls & Photos
              </span>
            </div>
          </button>

          {/* Action 5: Wellness */}
          <button
            onClick={() => setActivePage('wellness')}
            className="p-4 rounded-2xl bg-white border border-elder-border hover:border-blue-400 flex flex-col items-center justify-center text-center space-y-2 transition-all active:scale-95 group shadow-xs"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <span className="text-sm font-black text-elder-text block">
                Wellness
              </span>
              <span className="text-[10px] font-semibold text-elder-muted">
                Water & Walk
              </span>
            </div>
          </button>

          {/* Action 6: Emergency SOS */}
          <button
            onClick={() => setEmergencyModalOpen(true)}
            className="p-4 rounded-2xl bg-elder-emergency-soft border border-red-300 hover:border-red-500 flex flex-col items-center justify-center text-center space-y-2 transition-all active:scale-95 group shadow-xs"
          >
            <div className="w-12 h-12 rounded-xl bg-elder-emergency text-white flex items-center justify-center group-hover:scale-105 transition-transform animate-pulse-slow">
              <ShieldAlert className="w-6 h-6 fill-white" />
            </div>
            <div>
              <span className="text-sm font-black text-elder-emergency block">
                Emergency
              </span>
              <span className="text-[10px] font-bold text-red-700">
                1-Tap SOS
              </span>
            </div>
          </button>

        </div>
      </section>

      {/* 4. FAMILY JOY MOMENT WIDGET */}
      <section className="bg-white border border-elder-border rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <img 
            src={latestPhoto.imageUrl} 
            alt="Maya's painting" 
            className="w-16 h-16 rounded-2xl object-cover border-2 border-elder-coral/30 shadow-xs flex-shrink-0"
          />
          <div className="space-y-0.5">
            <span className="text-[10px] font-black text-elder-coral uppercase tracking-wider">
              NEW PHOTO FROM GRANDDAUGHTER MAYA 🎨
            </span>
            <h3 className="text-sm font-black text-elder-text">
              "Thatha (Grandpa), look at the peacock painting I made for you!"
            </h3>
            <p className="text-xs text-elder-muted">
              Sunday Art Class • 8:45 AM Today
            </p>
          </div>
        </div>

        <button
          onClick={() => setActivePage('family')}
          className="px-4 py-2 rounded-xl bg-elder-coral hover:bg-elder-coral-dark text-white font-bold text-xs shadow-xs flex items-center space-x-1.5 flex-shrink-0"
        >
          <span>Open Family Board →</span>
        </button>
      </section>

    </div>
  );
}
