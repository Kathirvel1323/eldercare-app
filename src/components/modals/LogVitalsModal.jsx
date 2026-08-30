import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Activity, X, Heart, Droplets, Scale, Check } from 'lucide-react';

export function LogVitalsModal() {
  const { logVitalsModalOpen, setLogVitalsModalOpen, logNewReading } = useApp();

  const [activeTab, setActiveTab] = useState('bloodPressure');
  const [systolic, setSystolic] = useState(120);
  const [diastolic, setDiastolic] = useState(80);
  const [sugar, setSugar] = useState(105);
  const [heartRate, setHeartRate] = useState(72);
  const [weight, setWeight] = useState(68.5);

  if (!logVitalsModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'bloodPressure') {
      logNewReading('bloodPressure', { systolic: Number(systolic), diastolic: Number(diastolic) });
    } else if (activeTab === 'bloodSugar') {
      logNewReading('bloodSugar', { current: Number(sugar) });
    } else if (activeTab === 'heartRate') {
      logNewReading('heartRate', { current: Number(heartRate) });
    } else if (activeTab === 'weight') {
      logNewReading('weight', { current: Number(weight) });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-elder-border rounded-3xl w-full max-w-md overflow-hidden shadow-xl my-4">
        
        {/* Header */}
        <div className="p-4 bg-elder-sage text-white flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight">Record Health Reading</h3>
              <p className="text-[11px] text-emerald-100 font-medium">Keep your health history updated</p>
            </div>
          </div>

          <button
            onClick={() => setLogVitalsModalOpen(false)}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="p-2.5 bg-elder-cream/60 border-b border-elder-border">
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { id: 'bloodPressure', label: 'BP', icon: Heart },
              { id: 'bloodSugar', label: 'Sugar', icon: Droplets },
              { id: 'heartRate', label: 'Pulse', icon: Activity },
              { id: 'weight', label: 'Weight', icon: Scale },
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 rounded-xl font-bold text-xs flex flex-col items-center justify-center transition-all border ${
                    isSelected
                      ? 'bg-elder-sage text-white border-elder-sage shadow-xs'
                      : 'bg-white border-elder-border text-elder-text hover:bg-elder-cream'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 mb-0.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4">
          
          {activeTab === 'bloodPressure' && (
            <div className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">Reading Summary</span>
                <div className="text-3xl font-black text-emerald-950 my-1">
                  {systolic} / {diastolic} <span className="text-sm font-bold text-emerald-700">mmHg</span>
                </div>
                <p className="text-xs font-semibold text-emerald-800">
                  {systolic <= 130 && diastolic <= 85 ? '✅ Healthy Blood Pressure' : '⚠️ Slightly High'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-elder-bg border border-elder-border">
                  <label className="block text-[11px] font-bold text-elder-text mb-1">
                    Systolic (Upper)
                  </label>
                  <div className="flex items-center space-x-1.5">
                    <button 
                      type="button" 
                      onClick={() => setSystolic(s => Math.max(90, s - 2))}
                      className="w-8 h-8 rounded-lg bg-white border border-elder-border font-bold text-sm"
                    >-</button>
                    <input 
                      type="number" 
                      value={systolic} 
                      onChange={(e) => setSystolic(e.target.value)}
                      className="w-full text-center font-bold text-lg bg-transparent focus:outline-none"
                    />
                    <button 
                      type="button" 
                      onClick={() => setSystolic(s => Math.min(200, s + 2))}
                      className="w-8 h-8 rounded-lg bg-white border border-elder-border font-bold text-sm"
                    >+</button>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-elder-bg border border-elder-border">
                  <label className="block text-[11px] font-bold text-elder-text mb-1">
                    Diastolic (Lower)
                  </label>
                  <div className="flex items-center space-x-1.5">
                    <button 
                      type="button" 
                      onClick={() => setDiastolic(d => Math.max(50, d - 2))}
                      className="w-8 h-8 rounded-lg bg-white border border-elder-border font-bold text-sm"
                    >-</button>
                    <input 
                      type="number" 
                      value={diastolic} 
                      onChange={(e) => setDiastolic(e.target.value)}
                      className="w-full text-center font-bold text-lg bg-transparent focus:outline-none"
                    />
                    <button 
                      type="button" 
                      onClick={() => setDiastolic(d => Math.min(130, d + 2))}
                      className="w-8 h-8 rounded-lg bg-white border border-elder-border font-bold text-sm"
                    >+</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bloodSugar' && (
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">Blood Sugar</span>
                <div className="text-3xl font-black text-amber-950 my-1">
                  {sugar} <span className="text-sm font-bold text-amber-700">mg/dL</span>
                </div>
                <p className="text-xs font-semibold text-amber-800">
                  {sugar < 140 ? '✅ Healthy Range' : '⚠️ Elevated Range'}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-elder-bg border border-elder-border flex items-center justify-center space-x-2">
                <button 
                  type="button" 
                  onClick={() => setSugar(s => Math.max(60, s - 5))}
                  className="w-10 h-10 rounded-lg bg-white border border-elder-border font-bold text-lg"
                >-</button>
                <input 
                  type="number" 
                  value={sugar} 
                  onChange={(e) => setSugar(e.target.value)}
                  className="w-24 text-center font-black text-2xl bg-transparent focus:outline-none"
                />
                <button 
                  type="button" 
                  onClick={() => setSugar(s => Math.min(350, s + 5))}
                  className="w-10 h-10 rounded-lg bg-white border border-elder-border font-bold text-lg"
                >+</button>
              </div>
            </div>
          )}

          {activeTab === 'heartRate' && (
            <div className="space-y-4">
              <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800">Pulse</span>
                <div className="text-3xl font-black text-rose-950 my-1">
                  {heartRate} <span className="text-sm font-bold text-rose-700">bpm</span>
                </div>
                <p className="text-xs font-semibold text-rose-800">
                  {heartRate >= 60 && heartRate <= 100 ? '✅ Normal Resting Heart Rate' : '⚠️ Notify Caregiver'}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-elder-bg border border-elder-border flex items-center justify-center space-x-2">
                <button 
                  type="button" 
                  onClick={() => setHeartRate(h => Math.max(40, h - 2))}
                  className="w-10 h-10 rounded-lg bg-white border border-elder-border font-bold text-lg"
                >-</button>
                <input 
                  type="number" 
                  value={heartRate} 
                  onChange={(e) => setHeartRate(e.target.value)}
                  className="w-24 text-center font-black text-2xl bg-transparent focus:outline-none"
                />
                <button 
                  type="button" 
                  onClick={() => setHeartRate(h => Math.min(160, h + 2))}
                  className="w-10 h-10 rounded-lg bg-white border border-elder-border font-bold text-lg"
                >+</button>
              </div>
            </div>
          )}

          {activeTab === 'weight' && (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-800">Weight</span>
                <div className="text-3xl font-black text-blue-950 my-1">
                  {weight} <span className="text-sm font-bold text-blue-700">kg</span>
                </div>
                <p className="text-xs font-semibold text-blue-800">
                  Stable over the past 30 days
                </p>
              </div>

              <div className="p-3 rounded-xl bg-elder-bg border border-elder-border flex items-center justify-center space-x-2">
                <button 
                  type="button" 
                  onClick={() => setWeight(w => Math.max(30, (w - 0.2).toFixed(1)))}
                  className="w-10 h-10 rounded-lg bg-white border border-elder-border font-bold text-lg"
                >-</button>
                <input 
                  type="number" 
                  step="0.1"
                  value={weight} 
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-24 text-center font-black text-2xl bg-transparent focus:outline-none"
                />
                <button 
                  type="button" 
                  onClick={() => setWeight(w => Math.min(180, (Number(w) + 0.2).toFixed(1)))}
                  className="w-10 h-10 rounded-lg bg-white border border-elder-border font-bold text-lg"
                >+</button>
              </div>
            </div>
          )}

          <div className="pt-1 flex space-x-2">
            <button
              type="button"
              onClick={() => setLogVitalsModalOpen(false)}
              className="w-1/3 py-2.5 px-3 rounded-xl border border-elder-border font-bold text-xs text-elder-text hover:bg-elder-cream"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-2/3 py-2.5 px-4 rounded-xl bg-elder-sage hover:bg-elder-sage-dark text-white font-bold text-xs shadow-xs flex items-center justify-center space-x-1.5 active:scale-95 transition-all"
            >
              <Check className="w-4 h-4" />
              <span>Save Reading</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
