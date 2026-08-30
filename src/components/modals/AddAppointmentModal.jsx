import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, X, Plus } from 'lucide-react';

export function AddAppointmentModal() {
  const { addApptModalOpen, setAddApptModalOpen, addAppointment } = useApp();

  const [doctor, setDoctor] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [hospital, setHospital] = useState('');
  const [date, setDate] = useState('Tomorrow');
  const [time, setTime] = useState('11:00 AM');
  const [companion, setCompanion] = useState('Arun (Son) is driving you');
  const [phone, setPhone] = useState('+91 98450 00000');
  const [instructions, setInstructions] = useState('');

  if (!addApptModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!doctor.trim()) return;

    addAppointment({
      doctor: doctor.trim().startsWith('Dr.') ? doctor.trim() : `Dr. ${doctor.trim()}`,
      specialty: specialty.trim() || 'Medical Consultation',
      hospital: hospital.trim() || 'Apollo Clinic',
      date,
      time,
      isToday: date.toLowerCase().includes('today'),
      companion,
      phone,
      instructions: instructions.trim() || 'Bring medical file & past prescriptions.'
    });

    setDoctor('');
    setSpecialty('');
    setHospital('');
    setInstructions('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-elder-border rounded-3xl w-full max-w-md overflow-hidden shadow-xl my-4">
        
        {/* Header */}
        <div className="p-4 bg-elder-blue text-white flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <Calendar className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight">Add Doctor Appointment</h3>
              <p className="text-[11px] text-blue-100 font-medium">Keep track of upcoming clinic visits</p>
            </div>
          </div>

          <button
            onClick={() => setAddApptModalOpen(false)}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-3">
          
          <div>
            <label className="block text-xs font-bold text-elder-text mb-1">
              Doctor Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Dr. Kumar"
              value={doctor}
              onChange={(e) => setDoctor(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-elder-border focus:border-elder-blue bg-elder-bg text-elder-text"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-elder-text mb-1">
                Specialty
              </label>
              <input
                type="text"
                placeholder="e.g. General Checkup"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-elder-border focus:border-elder-blue bg-elder-bg text-elder-text"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-elder-text mb-1">
                Hospital / Clinic
              </label>
              <input
                type="text"
                placeholder="e.g. Apollo Clinic"
                value={hospital}
                onChange={(e) => setHospital(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-elder-border focus:border-elder-blue bg-elder-bg text-elder-text"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-elder-text mb-1">
                Date
              </label>
              <input
                type="text"
                placeholder="e.g. Tomorrow, Sep 15"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-elder-border focus:border-elder-blue bg-elder-bg text-elder-text"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-elder-text mb-1">
                Time
              </label>
              <input
                type="text"
                placeholder="e.g. 3:00 PM"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-elder-border focus:border-elder-blue bg-elder-bg text-elder-text"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-elder-text mb-1">
              Companion / Transport
            </label>
            <input
              type="text"
              placeholder="e.g. Arun is driving you"
              value={companion}
              onChange={(e) => setCompanion(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-elder-border focus:border-elder-blue bg-elder-bg text-elder-text"
            />
          </div>

          <div className="pt-1 flex space-x-2">
            <button
              type="button"
              onClick={() => setAddApptModalOpen(false)}
              className="w-1/3 py-2.5 px-3 rounded-xl border border-elder-border font-bold text-xs text-elder-text hover:bg-elder-cream"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-2/3 py-2.5 px-4 rounded-xl bg-elder-blue hover:bg-blue-700 text-white font-bold text-xs shadow-xs flex items-center justify-center space-x-1.5 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Save Appointment</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
