import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Calendar, 
  Plus, 
  Clock, 
  MapPin, 
  Phone, 
  Car, 
  Volume2, 
  Navigation
} from 'lucide-react';

export function AppointmentsPage() {
  const { 
    appointments, 
    setAddApptModalOpen, 
    setActiveCallModal, 
    showToast, 
    readAloud 
  } = useApp();

  const handleReadAppointment = (apt) => {
    const speech = `Appointment with ${apt.doctor}, ${apt.specialty}. Date: ${apt.date} at ${apt.time}. Location: ${apt.hospital}. Companion: ${apt.companion}. Instructions: ${apt.instructions}`;
    readAloud(speech);
  };

  const handleCallClinic = (apt) => {
    setActiveCallModal({
      isOpen: true,
      type: 'audio',
      contact: {
        name: apt.doctor,
        relation: apt.hospital,
        phone: apt.phone,
        avatar: apt.photo
      }
    });
  };

  const handleDirections = (apt) => {
    showToast('Directions Opened 📍', `Navigating to ${apt.hospital}. Arun has the GPS link.`);
    readAloud(`Navigating to ${apt.hospital}.`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 animate-fade-in pb-24 md:pb-12">
      
      {/* 1. TOP HEADER & ADD APPOINTMENT */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-elder-blue">
            <Calendar className="w-4 h-4" />
            <span>Doctor Visits & Hospital Schedule</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-elder-text tracking-tight">
            My Appointments
          </h1>
          <p className="text-xs sm:text-sm text-elder-muted font-medium">
            Simple timeline of your scheduled visits and ride arrangements.
          </p>
        </div>

        <button
          onClick={() => setAddApptModalOpen(true)}
          className="self-start md:self-center px-4 py-2.5 rounded-xl bg-elder-blue hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-xs flex items-center space-x-1.5 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>+ Add Appointment</span>
        </button>
      </div>

      {/* 2. TIMELINE LIST */}
      <div className="space-y-4">
        {appointments.map((apt) => {
          return (
            <div
              key={apt.id}
              className={`p-4 sm:p-5 rounded-3xl border flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-all shadow-xs relative ${
                apt.isToday
                  ? 'bg-blue-50/70 border-elder-blue shadow-sm'
                  : 'bg-white border-elder-border hover:border-elder-blue'
              }`}
            >
              
              {/* Left Column */}
              <div className="flex flex-col sm:flex-row sm:items-start space-y-3 sm:space-y-0 sm:space-x-4 flex-1">
                
                <div className="relative flex-shrink-0">
                  <img 
                    src={apt.photo} 
                    alt={apt.doctor} 
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border border-elder-blue shadow-xs"
                  />
                  {apt.isToday && (
                    <span className="absolute -top-1.5 -right-1.5 px-2 py-0.2 rounded-full text-[9px] font-black bg-elder-coral text-white shadow-xs">
                      TODAY
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-elder-blue text-white shadow-xs flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{apt.date} • {apt.time}</span>
                    </span>
                    <span className="text-[11px] font-semibold text-elder-muted bg-elder-cream px-2 py-0.5 rounded-full border border-elder-border">
                      {apt.specialty}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-elder-text tracking-tight">
                    {apt.doctor}
                  </h3>

                  <p className="text-xs font-semibold text-elder-muted flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-elder-coral flex-shrink-0" />
                    <span>{apt.hospital}</span>
                  </p>

                  <div className="inline-flex items-center space-x-1.5 bg-emerald-100/90 text-emerald-900 px-2.5 py-1 rounded-lg text-xs font-bold border border-emerald-300">
                    <Car className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{apt.companion}</span>
                  </div>

                  <p className="text-xs text-elder-text bg-white/80 p-2 rounded-xl border border-elder-border">
                    📋 <span className="font-bold">Note:</span> {apt.instructions}
                  </p>
                </div>

              </div>

              {/* Right Column Action Buttons */}
              <div className="flex flex-row lg:flex-col gap-2 flex-shrink-0 lg:w-44">
                <button
                  onClick={() => handleCallClinic(apt)}
                  className="flex-1 lg:w-full py-2 px-3 rounded-xl bg-white hover:bg-elder-cream border border-elder-border text-elder-text font-bold text-xs flex items-center justify-center space-x-1.5 shadow-xs"
                >
                  <Phone className="w-3.5 h-3.5 text-elder-teal" />
                  <span>Call Clinic</span>
                </button>

                <button
                  onClick={() => handleDirections(apt)}
                  className="flex-1 lg:w-full py-2 px-3 rounded-xl bg-white hover:bg-elder-cream border border-elder-border text-elder-text font-bold text-xs flex items-center justify-center space-x-1.5 shadow-xs"
                >
                  <Navigation className="w-3.5 h-3.5 text-elder-blue" />
                  <span>Directions</span>
                </button>

                <button
                  onClick={() => handleReadAppointment(apt)}
                  className="flex-1 lg:w-full py-2 px-3 rounded-xl bg-elder-blue hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-xs"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Read Note</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
