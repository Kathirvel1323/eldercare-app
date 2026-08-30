import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Activity, 
  Heart, 
  Droplets, 
  Scale, 
  Plus, 
  CheckCircle2, 
  Volume2, 
  FileText
} from 'lucide-react';

export function HealthPage() {
  const { vitals, setLogVitalsModalOpen, showToast, readAloud } = useApp();

  const handleShareReport = () => {
    showToast('Health Summary Generated! 📄', 'Formatted for Dr. Kumar (Apollo Clinic).');
    readAloud('Health summary generated with blood pressure 122 over 78 and fasting sugar 106.');
  };

  const handleReadVitals = () => {
    const text = `Your blood pressure is ${vitals.bloodPressure.systolic} over ${vitals.bloodPressure.diastolic}, which is ${vitals.bloodPressure.status}. Your heart rate is ${vitals.heartRate.current} beats per minute. Your blood sugar is ${vitals.bloodSugar.current} milligrams per deciliter. Everything is steady today.`;
    readAloud(text);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 animate-fade-in pb-24 md:pb-12">
      
      {/* 1. TOP HEADER & ACTIONS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-elder-sage">
            <Activity className="w-4 h-4" />
            <span>Health & Vitals Overview</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-elder-text tracking-tight">
            My Health
          </h1>
          <p className="text-xs sm:text-sm text-elder-muted font-medium">
            Clear, easy numbers. No confusing medical graphs.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleShareReport}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-elder-cream border border-elder-border text-elder-text font-bold text-xs sm:text-sm flex items-center space-x-1.5 shadow-xs active:scale-95 transition-all"
          >
            <FileText className="w-4 h-4 text-elder-teal" />
            <span>Doctor Report</span>
          </button>

          <button
            onClick={() => setLogVitalsModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-elder-sage hover:bg-elder-sage-dark text-white font-bold text-xs sm:text-sm shadow-xs flex items-center space-x-1.5 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>+ Log Reading</span>
          </button>
        </div>
      </div>

      {/* 2. REASSURANCE BANNER */}
      <div className="bg-emerald-50 border border-emerald-300 rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-emerald-950">
              Everything looks great today! 💚
            </h3>
            <p className="text-xs sm:text-sm text-emerald-800 font-semibold mt-0.5">
              Your blood pressure and morning glucose are in the ideal green zone.
            </p>
          </div>
        </div>

        <button
          onClick={handleReadVitals}
          className="self-start md:self-center px-3.5 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-900 font-bold text-xs flex items-center space-x-1.5 hover:bg-emerald-100 shadow-xs"
        >
          <Volume2 className="w-4 h-4 text-emerald-700" />
          <span>Read Vitals</span>
        </button>
      </div>

      {/* 3. CORE VITALS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Vital 1: Blood Pressure */}
        <div className="p-4 sm:p-5 rounded-3xl bg-white border border-elder-border hover:border-elder-sage transition-all shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div>
                <h3 className="text-base font-black text-elder-text">Blood Pressure</h3>
                <span className="text-[11px] text-elder-muted font-semibold">Checked {vitals.bloodPressure.time}</span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
              {vitals.bloodPressure.status}
            </span>
          </div>

          <div className="space-y-0.5">
            <div className="text-3xl sm:text-4xl font-black text-elder-text tracking-tight">
              {vitals.bloodPressure.systolic} / {vitals.bloodPressure.diastolic}
              <span className="text-base font-bold text-elder-muted ml-1.5">mmHg</span>
            </div>
            <p className="text-xs text-elder-muted font-medium">
              Standard Target: 120 / 80 mmHg
            </p>
          </div>

          {/* 7-Day History Bar */}
          <div className="space-y-1.5 pt-2 border-t border-elder-border">
            <div className="flex justify-between text-[11px] font-bold text-elder-muted">
              <span>7-Day BP History</span>
              <span className="text-emerald-700">Normal</span>
            </div>
            <div className="grid grid-cols-7 gap-1 pt-0.5">
              {vitals.bloodPressure.history.map((h, idx) => (
                <div key={idx} className="flex flex-col items-center space-y-0.5">
                  <div className="w-full bg-emerald-200 rounded-md h-8 flex items-end justify-center pb-0.5">
                    <span className="text-[9px] font-black text-emerald-950">{h.systolic}</span>
                  </div>
                  <span className="text-[9px] font-semibold text-elder-muted truncate w-full text-center">
                    {h.day.slice(0, 3)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vital 2: Blood Sugar */}
        <div className="p-4 sm:p-5 rounded-3xl bg-white border border-elder-border hover:border-elder-amber transition-all shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                <Droplets className="w-5 h-5 fill-current" />
              </div>
              <div>
                <h3 className="text-base font-black text-elder-text">Blood Sugar (Fasting)</h3>
                <span className="text-[11px] text-elder-muted font-semibold">Checked {vitals.bloodSugar.time}</span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
              {vitals.bloodSugar.status}
            </span>
          </div>

          <div className="space-y-0.5">
            <div className="text-3xl sm:text-4xl font-black text-elder-text tracking-tight">
              {vitals.bloodSugar.current}
              <span className="text-base font-bold text-elder-muted ml-1.5">mg/dL</span>
            </div>
            <p className="text-xs text-elder-muted font-medium">
              Fasting Target: 80 - 130 mg/dL
            </p>
          </div>

          {/* Past 7 Readings */}
          <div className="space-y-1.5 pt-2 border-t border-elder-border">
            <div className="flex justify-between text-[11px] font-bold text-elder-muted">
              <span>Past 7 Readings</span>
              <span className="text-amber-800">Optimal</span>
            </div>
            <div className="grid grid-cols-7 gap-1 pt-0.5">
              {vitals.bloodSugar.history.map((val, idx) => (
                <div key={idx} className="flex flex-col items-center space-y-0.5">
                  <div className="w-full bg-amber-200 rounded-md h-8 flex items-end justify-center pb-0.5">
                    <span className="text-[9px] font-black text-amber-950">{val}</span>
                  </div>
                  <span className="text-[9px] font-semibold text-elder-muted">
                    #{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vital 3: Heart Rate */}
        <div className="p-4 sm:p-5 rounded-3xl bg-white border border-elder-border hover:border-elder-coral transition-all shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-teal-100 text-elder-teal flex items-center justify-center">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-elder-text">Resting Heart Rate</h3>
                <span className="text-[11px] text-elder-muted font-semibold">Checked {vitals.heartRate.time}</span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-100 text-teal-900 border border-teal-200">
              {vitals.heartRate.status}
            </span>
          </div>

          <div className="space-y-0.5">
            <div className="text-3xl sm:text-4xl font-black text-elder-text tracking-tight">
              {vitals.heartRate.current}
              <span className="text-base font-bold text-elder-muted ml-1.5">bpm</span>
            </div>
            <p className="text-xs text-elder-muted font-medium">
              Normal Resting Range: 60 - 100 bpm
            </p>
          </div>

          <div className="pt-2 border-t border-elder-border flex items-center justify-between text-xs font-bold text-elder-muted">
            <span>Rhythm: Regular</span>
            <span className="text-elder-teal">Good Tone</span>
          </div>
        </div>

        {/* Vital 4: Weight & Sleep */}
        <div className="p-4 sm:p-5 rounded-3xl bg-white border border-elder-border hover:border-elder-blue transition-all shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-elder-blue flex items-center justify-center">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-elder-text">Weight & Sleep</h3>
                <span className="text-[11px] text-elder-muted font-semibold">Updated {vitals.weight.time}</span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-900 border border-blue-200">
              {vitals.weight.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="text-2xl sm:text-3xl font-black text-elder-text tracking-tight">
                {vitals.weight.current}
                <span className="text-sm font-bold text-elder-muted ml-1">kg</span>
              </div>
              <p className="text-[11px] text-elder-muted font-medium mt-0.5">
                BMI: 23.4 (Normal)
              </p>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-black text-elder-text tracking-tight">
                7.5
                <span className="text-sm font-bold text-elder-muted ml-1">hrs</span>
              </div>
              <p className="text-[11px] text-elder-muted font-medium mt-0.5">
                Sleep: Restful
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-elder-border flex items-center justify-between text-xs font-bold text-elder-muted">
            <span>Last 30 Days: Stable</span>
            <span className="text-elder-blue">Optimal</span>
          </div>
        </div>

      </div>

    </div>
  );
}
