import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Pill, X, Plus } from 'lucide-react';

export function AddMedicineModal() {
  const { addMedModalOpen, setAddMedModalOpen, addMedicine } = useApp();

  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [instructions, setInstructions] = useState('1 tablet with food');
  const [timeSlot, setTimeSlot] = useState('Morning');
  const [timeString, setTimeString] = useState('08:00 AM');
  const [purpose, setPurpose] = useState('');
  const [color, setColor] = useState('teal');

  if (!addMedModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    addMedicine({
      name: name.trim(),
      dosage: dosage.trim() || '1 dose',
      instructions,
      timeSlot,
      timeString,
      purpose: purpose.trim() || 'General Health',
      color,
      pillShape: 'oval'
    });

    setName('');
    setDosage('');
    setPurpose('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-elder-border rounded-3xl w-full max-w-md overflow-hidden shadow-xl my-4">
        
        {/* Header */}
        <div className="p-4 bg-elder-teal text-white flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <Pill className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight">Add New Medicine</h3>
              <p className="text-[11px] text-teal-100 font-medium">Add to your daily reminder schedule</p>
            </div>
          </div>

          <button
            onClick={() => setAddMedModalOpen(false)}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-3.5">
          
          <div>
            <label className="block text-xs font-bold text-elder-text mb-1">
              Medicine Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Amlodipine, Vitamin B12"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-elder-border focus:border-elder-teal bg-elder-bg text-elder-text"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-elder-text mb-1">
                Dosage
              </label>
              <input
                type="text"
                placeholder="e.g., 500 mg"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-elder-border focus:border-elder-teal bg-elder-bg text-elder-text"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-elder-text mb-1">
                For (Condition)
              </label>
              <input
                type="text"
                placeholder="e.g., BP, Heart"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-elder-border focus:border-elder-teal bg-elder-bg text-elder-text"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-elder-text mb-1">
              Time of Day
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { slot: 'Morning', time: '8:00 AM', emoji: '🌅' },
                { slot: 'Afternoon', time: '1:30 PM', emoji: '☀️' },
                { slot: 'Evening', time: '6:30 PM', emoji: '🌆' },
                { slot: 'Night', time: '9:00 PM', emoji: '🌙' },
              ].map((item) => (
                <button
                  type="button"
                  key={item.slot}
                  onClick={() => {
                    setTimeSlot(item.slot);
                    setTimeString(item.time);
                  }}
                  className={`p-2 rounded-xl border font-bold text-[11px] flex flex-col items-center justify-center transition-all ${
                    timeSlot === item.slot 
                      ? 'bg-elder-teal text-white border-elder-teal shadow-xs' 
                      : 'bg-white border-elder-border text-elder-text hover:bg-elder-cream'
                  }`}
                >
                  <span className="text-sm mb-0.5">{item.emoji}</span>
                  <span>{item.slot}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-elder-text mb-1">
              How to Take
            </label>
            <div className="grid grid-cols-3 gap-1.5 text-xs font-bold">
              {[
                'With Meal',
                'Before Food',
                'After Food'
              ].map((opt) => (
                <button
                  type="button"
                  key={opt}
                  onClick={() => setInstructions(`1 dose, ${opt}`)}
                  className={`py-2 px-1 rounded-xl border transition-all ${
                    instructions.includes(opt)
                      ? 'bg-elder-teal-soft border-elder-teal text-elder-teal-dark font-bold'
                      : 'bg-white border-elder-border text-elder-muted hover:bg-elder-cream'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-1 flex space-x-2">
            <button
              type="button"
              onClick={() => setAddMedModalOpen(false)}
              className="w-1/3 py-2.5 px-3 rounded-xl border border-elder-border font-bold text-xs text-elder-text hover:bg-elder-cream"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-2/3 py-2.5 px-4 rounded-xl bg-elder-teal hover:bg-elder-teal-dark text-white font-bold text-xs shadow-xs flex items-center justify-center space-x-1.5 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Save Medicine</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
