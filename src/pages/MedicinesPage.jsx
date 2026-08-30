import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Pill, 
  Plus, 
  Check, 
  Clock, 
  Volume2, 
  RotateCcw
} from 'lucide-react';

export function MedicinesPage() {
  const { 
    medicines, 
    toggleMedicineTaken, 
    remindLaterMedicine, 
    setAddMedModalOpen, 
    readAloud 
  } = useApp();

  const [selectedFilter, setSelectedFilter] = useState('All');

  const filteredMedicines = selectedFilter === 'All' 
    ? medicines 
    : medicines.filter(m => m.timeSlot === selectedFilter);

  const takenCount = medicines.filter(m => m.taken).length;
  const totalCount = medicines.length;

  const handleReadMedication = (med) => {
    const speech = `${med.name}, ${med.dosage}. Take at ${med.timeString}. ${med.instructions}. Status: ${med.taken ? 'Already taken' : 'Due for today'}.`;
    readAloud(speech);
  };

  const getPillBadgeColor = (color) => {
    switch (color) {
      case 'amber': return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'blue': return 'bg-blue-100 text-blue-900 border-blue-300';
      case 'teal': return 'bg-teal-100 text-teal-900 border-teal-300';
      case 'terracotta': return 'bg-rose-100 text-rose-900 border-rose-300';
      default: return 'bg-stone-100 text-stone-900 border-stone-300';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 animate-fade-in pb-24 md:pb-12">
      
      {/* 1. TOP HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-elder-amber">
            <Pill className="w-4 h-4" />
            <span>Daily Pill Management</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-elder-text tracking-tight">
            My Medicines
          </h1>
          <p className="text-xs sm:text-sm text-elder-muted font-medium">
            Clear reminders for today's doses. Never miss a tablet.
          </p>
        </div>

        {/* Add Medicine Button */}
        <button
          onClick={() => setAddMedModalOpen(true)}
          className="self-start md:self-center px-4 py-2.5 rounded-xl bg-elder-teal hover:bg-elder-teal-dark text-white font-bold text-xs sm:text-sm shadow-xs flex items-center space-x-1.5 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>+ Add Medicine</span>
        </button>
      </div>

      {/* 2. ADHERENCE PROGRESS CARD */}
      <div className="bg-white border border-elder-border rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black text-lg shadow-xs">
            {takenCount}/{totalCount}
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-elder-text">
              {takenCount === totalCount ? "All done for today! 🎉" : `${takenCount} of ${totalCount} Medicines Taken`}
            </h3>
            <p className="text-xs text-elder-muted font-medium">
              {takenCount === totalCount ? "You have completed your daily medication routine." : "Keep up the great routine!"}
            </p>
          </div>
        </div>

        <div className="w-full md:w-56 space-y-1">
          <div className="flex justify-between text-xs font-bold text-elder-text">
            <span>Daily Progress</span>
            <span>{Math.round((takenCount / totalCount) * 100)}%</span>
          </div>
          <div className="w-full bg-elder-cream rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-elder-sage h-full rounded-full transition-all duration-500"
              style={{ width: `${(takenCount / totalCount) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* 3. TIME SLOT FILTER PILLS */}
      <div className="flex space-x-2 overflow-x-auto pb-1 no-scrollbar">
        {[
          { id: 'All', label: 'All', emoji: '📋' },
          { id: 'Morning', label: 'Morning', emoji: '🌅' },
          { id: 'Afternoon', label: 'Afternoon', emoji: '☀️' },
          { id: 'Evening', label: 'Evening', emoji: '🌆' },
          { id: 'Night', label: 'Night', emoji: '🌙' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedFilter(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition-all border ${
              selectedFilter === tab.id
                ? 'bg-elder-teal text-white border-elder-teal shadow-xs'
                : 'bg-white border-elder-border text-elder-text hover:bg-elder-cream'
            }`}
          >
            <span>{tab.emoji}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* 4. MEDICINE CARDS LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredMedicines.map((med) => {
          return (
            <div
              key={med.id}
              className={`p-4 sm:p-5 rounded-3xl border-2 flex flex-col justify-between transition-all shadow-xs relative ${
                med.taken
                  ? 'bg-emerald-50/70 border-emerald-300'
                  : 'bg-white border-elder-border hover:border-elder-teal'
              }`}
            >
              
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getPillBadgeColor(med.color)}`}>
                      {med.timeSlot} • {med.timeString}
                    </span>
                    <span className="text-[11px] font-semibold text-elder-muted">
                      For {med.purpose}
                    </span>
                  </div>

                  <button
                    onClick={() => handleReadMedication(med)}
                    className="p-1.5 rounded-lg bg-elder-cream hover:bg-elder-sand text-elder-teal transition-colors"
                    title="Read instructions aloud"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <h3 className="text-xl font-black text-elder-text tracking-tight flex items-center space-x-2">
                    <span>{med.name}</span>
                    {med.taken && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white">
                        ✓ Taken
                      </span>
                    )}
                  </h3>
                  <p className="text-sm font-bold text-elder-teal mt-0.5">
                    {med.dosage}
                  </p>
                  <p className="text-xs font-medium text-elder-muted mt-1 bg-elder-cream/60 px-2.5 py-1 rounded-lg inline-block border border-elder-border">
                    🥄 {med.instructions}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-elder-border/60 mt-3 grid grid-cols-2 gap-2">
                <button
                  onClick={() => toggleMedicineTaken(med.id)}
                  className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-1 shadow-xs active:scale-95 transition-all ${
                    med.taken
                      ? 'bg-stone-200 hover:bg-stone-300 text-elder-muted'
                      : 'bg-elder-teal hover:bg-elder-teal-dark text-white'
                  }`}
                >
                  {med.taken ? (
                    <>
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Undo</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      <span>✓ Taken</span>
                    </>
                  )}
                </button>

                {!med.taken ? (
                  <button
                    onClick={() => remindLaterMedicine(med.id)}
                    className="py-2 px-2 rounded-xl bg-elder-cream hover:bg-elder-sand border border-elder-border text-elder-text font-semibold text-xs flex items-center justify-center space-x-1 active:scale-95 transition-all"
                  >
                    <Clock className="w-3.5 h-3.5 text-elder-amber" />
                    <span>Remind in 15m</span>
                  </button>
                ) : (
                  <div className="text-right text-[11px] font-bold text-emerald-800 self-center pr-2">
                    Completed ✓
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
