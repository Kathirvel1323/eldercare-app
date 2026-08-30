import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  Droplets, 
  Footprints, 
  Utensils, 
  Wind, 
  Plus, 
  Minus, 
  Check, 
  Volume2, 
  Smile, 
  Play
} from 'lucide-react';
import confetti from 'canvas-confetti';

export function WellnessPage() {
  const { 
    wellness, 
    addWaterGlass, 
    removeWaterGlass, 
    toggleMeal, 
    readAloud, 
    showToast 
  } = useApp();

  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState('Breathe In Gently...');

  const startBreathing = () => {
    setBreathingActive(true);
    setBreathPhase('Breathe In Gently...');
    readAloud('Breathe in gently through your nose.');

    let step = 0;
    const interval = setInterval(() => {
      step = (step + 1) % 2;
      if (step === 0) {
        setBreathPhase('Breathe In Gently... 🌸');
        readAloud('Breathe in gently.');
      } else {
        setBreathPhase('Breathe Out Slowly... 🍃');
        readAloud('Breathe out slowly.');
      }
    }, 4500);

    setTimeout(() => {
      clearInterval(interval);
      setBreathingActive(false);
      setBreathPhase('Great Job! You feel refreshed.');
      showToast('Breathing Exercise Completed! 🧘', 'You took 1 minute to relax your body and mind.');
      try { confetti({ particleCount: 30, spread: 60 }); } catch(e) {}
    }, 30000);
  };

  const handleReadWellness = () => {
    const text = `Daily wellness routine: You have had ${wellness.waterGlasses} of ${wellness.waterGoal} glasses of water. You have walked ${wellness.walkSteps} steps today. Keep staying active and hydrated!`;
    readAloud(text);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 animate-fade-in pb-24 md:pb-12">
      
      {/* 1. TOP HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-elder-sage">
            <Sparkles className="w-4 h-4" />
            <span>Daily Routine & Peaceful Habits</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-elder-text tracking-tight">
            Daily Wellness
          </h1>
          <p className="text-xs sm:text-sm text-elder-muted font-medium">
            Small, joyful habits to keep your body strong and your mind calm.
          </p>
        </div>

        <button
          onClick={handleReadWellness}
          className="self-start md:self-center px-3.5 py-2 rounded-xl bg-white hover:bg-elder-cream border border-elder-border text-elder-text font-bold text-xs sm:text-sm flex items-center space-x-1.5 shadow-xs"
        >
          <Volume2 className="w-4 h-4 text-elder-sage" />
          <span>Read Summary</span>
        </button>
      </div>

      {/* 2. ENCOURAGEMENT BANNER */}
      <div className="bg-elder-cream/70 border border-elder-border rounded-3xl p-4 sm:p-5 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0 text-xl">
            🌟
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-elder-text">
              You are doing fantastic today, Ravi!
            </h3>
            <p className="text-xs text-elder-muted font-semibold">
              7 continuous days of healthy routines completed.
            </p>
          </div>
        </div>
      </div>

      {/* 3. WELLNESS HABITS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Habit 1: Drink Water */}
        <div className="p-4 sm:p-5 rounded-3xl bg-white border border-elder-border hover:border-blue-400 transition-all shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <Droplets className="w-5 h-5 fill-current" />
              </div>
              <div>
                <h3 className="text-base font-black text-elder-text">Drink Water</h3>
                <span className="text-[11px] text-elder-muted font-medium">Target: 8 Glasses</span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-900 border border-blue-200">
              {wellness.waterGlasses >= wellness.waterGoal ? 'Goal Achieved 🎉' : `${wellness.waterGlasses} of ${wellness.waterGoal} Glasses`}
            </span>
          </div>

          {/* Interactive Counter */}
          <div className="flex items-center justify-between bg-blue-50/70 p-4 rounded-2xl border border-blue-200">
            <button
              onClick={removeWaterGlass}
              disabled={wellness.waterGlasses === 0}
              className="w-11 h-11 rounded-xl bg-white hover:bg-stone-100 border border-blue-200 text-blue-900 font-bold text-xl flex items-center justify-center shadow-xs disabled:opacity-40"
              aria-label="Remove glass"
            >
              <Minus className="w-5 h-5" />
            </button>

            <div className="text-center">
              <span className="text-4xl font-black text-blue-950 block leading-none">
                {wellness.waterGlasses}
              </span>
              <span className="text-xs font-bold text-blue-700">Glasses Drank</span>
            </div>

            <button
              onClick={addWaterGlass}
              className="w-11 h-11 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-xl flex items-center justify-center shadow-xs"
              aria-label="Add glass"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <div className="flex justify-between gap-1 pt-0.5">
            {[...Array(wellness.waterGoal)].map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-6 rounded-md flex items-center justify-center text-[10px] font-bold transition-all ${
                  i < wellness.waterGlasses
                    ? 'bg-blue-500 text-white shadow-xs'
                    : 'bg-stone-200 text-stone-400'
                }`}
              >
                💧
              </div>
            ))}
          </div>
        </div>

        {/* Habit 2: Gentle Walking */}
        <div className="p-4 sm:p-5 rounded-3xl bg-white border border-elder-border hover:border-emerald-400 transition-all shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Footprints className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-elder-text">Gentle Walking</h3>
                <span className="text-[11px] text-elder-muted font-medium">Morning Garden Walk</span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-900 border border-emerald-200">
              {wellness.walkSteps} / {wellness.walkGoal} Steps
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-baseline">
              <span className="text-3xl font-black text-elder-text">
                {wellness.walkSteps}
                <span className="text-sm font-bold text-elder-muted ml-1.5">steps</span>
              </span>
              <span className="text-xs font-bold text-emerald-700">
                {wellness.walkMinutes} mins active
              </span>
            </div>

            <div className="w-full bg-elder-cream rounded-full h-3 overflow-hidden">
              <div 
                className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${(wellness.walkSteps / wellness.walkGoal) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs font-medium flex items-center space-x-2">
            <Smile className="w-4 h-4 text-emerald-700 flex-shrink-0" />
            <span>Walking 20 minutes daily keeps joints flexible and lowers blood pressure.</span>
          </div>
        </div>

        {/* Habit 3: Healthy Meals */}
        <div className="p-4 sm:p-5 rounded-3xl bg-white border border-elder-border hover:border-amber-400 transition-all shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                <Utensils className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-elder-text">Meals Checklist</h3>
                <span className="text-[11px] text-elder-muted font-medium">Nutritious Diet</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {[
              { key: 'breakfast', label: 'Breakfast (Idli & Sambar)', time: '8:00 AM' },
              { key: 'lunch', label: 'Lunch (Rice, Dal & Veggies)', time: '1:00 PM' },
              { key: 'dinner', label: 'Dinner (Light Soup & Phulka)', time: '7:30 PM' },
            ].map((m) => {
              const isChecked = wellness.meals[m.key];
              return (
                <button
                  key={m.key}
                  onClick={() => toggleMeal(m.key)}
                  className={`w-full p-2.5 rounded-xl border flex items-center justify-between transition-all text-left ${
                    isChecked
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : 'bg-elder-bg border-elder-border text-elder-text hover:bg-elder-cream'
                  }`}
                >
                  <div>
                    <span className="font-bold text-xs sm:text-sm block">{m.label}</span>
                    <span className="text-[10px] text-elder-muted">{m.time}</span>
                  </div>
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center border ${
                    isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-stone-400 bg-white'
                  }`}>
                    {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Habit 4: Calming Breathing */}
        <div className="p-4 sm:p-5 rounded-3xl bg-white border border-elder-border hover:border-elder-teal transition-all shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-teal-100 text-elder-teal flex items-center justify-center">
                <Wind className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-elder-text">Calm & Breathe</h3>
                <span className="text-[11px] text-elder-muted font-medium">1-Minute Relaxation</span>
              </div>
            </div>
          </div>

          <div className="bg-elder-teal-soft p-4 rounded-2xl border border-elder-teal/30 flex flex-col items-center justify-center text-center min-h-[120px]">
            {breathingActive ? (
              <div className="space-y-2">
                <div className="w-14 h-14 rounded-full bg-elder-teal text-white flex items-center justify-center mx-auto animate-breathe shadow-sm">
                  <Wind className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-elder-teal-dark">
                  {breathPhase}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-elder-teal-dark">
                  Take a gentle guided breathing break for relaxation.
                </p>
                <button
                  onClick={startBreathing}
                  className="px-4 py-2 rounded-xl bg-elder-teal hover:bg-elder-teal-dark text-white font-bold text-xs shadow-xs flex items-center space-x-1.5 mx-auto active:scale-95 transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Start 1-Min Breathing</span>
                </button>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
