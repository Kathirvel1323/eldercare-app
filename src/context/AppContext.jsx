import React, { createContext, useContext, useState, useEffect } from 'react';
import { speakText, stopSpeaking, playChime } from '../utils/audio';
import confetti from 'canvas-confetti';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Navigation & Mode
  const [activePage, setActivePage] = useState('landing'); // 'landing' | 'home' | 'medicines' | 'health' | 'appointments' | 'family' | 'emergency' | 'wellness' | 'settings' | 'caregiver'
  const [currentMode, setCurrentMode] = useState('senior'); // 'senior' | 'caregiver'

  // Accessibility Settings
  const [fontSize, setFontSize] = useState(() => localStorage.getItem('elder_fontsize') || 'standard');
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('elder_highcontrast') === 'true');
  const [voiceAssistance, setVoiceAssistance] = useState(() => localStorage.getItem('elder_voiceassist') !== 'false');
  const [soundEffects, setSoundEffects] = useState(() => localStorage.getItem('elder_sound') !== 'false');
  const [language, setLanguage] = useState(() => localStorage.getItem('elder_lang') || 'en');

  // Senior Profile
  const [profile, setProfile] = useState({
    name: 'Ravi',
    fullName: 'Ravi Shankar',
    age: 71,
    location: 'Indiranagar, Bangalore',
    bloodGroup: 'O+',
    allergies: 'Penicillin, Shellfish',
    conditions: 'Mild Hypertension, Type 2 Diabetes',
    physician: 'Dr. Kumar (+91 98450 12345)',
    insuranceId: 'Star Senior Health #IND-8942-88',
    emergencyContact: 'Anitha (Daughter) - +91 98765 43210',
    batteryLevel: 88,
    lastActive: 'Just now',
    avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&auto=format&fit=crop&q=85'
  });

  // Medicines List
  const [medicines, setMedicines] = useState([
    {
      id: 1,
      name: 'Metformin',
      dosage: '500 mg',
      instructions: '1 tablet with breakfast',
      timeSlot: 'Morning',
      timeString: '8:00 AM',
      taken: true,
      color: 'amber',
      pillShape: 'oval',
      purpose: 'Blood Sugar'
    },
    {
      id: 2,
      name: 'Telmisartan',
      dosage: '40 mg',
      instructions: '1 tablet with water',
      timeSlot: 'Morning',
      timeString: '8:30 AM',
      taken: true,
      color: 'blue',
      pillShape: 'round',
      purpose: 'Blood Pressure'
    },
    {
      id: 3,
      name: 'Calcium + Vit D3',
      dosage: '500 mg',
      instructions: '1 tablet after lunch',
      timeSlot: 'Afternoon',
      timeString: '1:30 PM',
      taken: false,
      isNext: true,
      color: 'teal',
      pillShape: 'oval',
      purpose: 'Bone Strength'
    },
    {
      id: 4,
      name: 'Atorvastatin',
      dosage: '10 mg',
      instructions: '1 tablet before sleeping',
      timeSlot: 'Night',
      timeString: '9:00 PM',
      taken: false,
      color: 'terracotta',
      pillShape: 'round',
      purpose: 'Cholesterol'
    }
  ]);

  // Health Vitals
  const [vitals, setVitals] = useState({
    bloodPressure: {
      systolic: 122,
      diastolic: 78,
      status: 'Normal & Steady',
      statusType: 'good',
      unit: 'mmHg',
      time: '8:30 AM Today',
      history: [
        { day: 'Mon', systolic: 124, diastolic: 80 },
        { day: 'Tue', systolic: 120, diastolic: 76 },
        { day: 'Wed', systolic: 126, diastolic: 82 },
        { day: 'Thu', systolic: 122, diastolic: 78 },
        { day: 'Fri', systolic: 121, diastolic: 77 },
        { day: 'Sat', systolic: 123, diastolic: 79 },
        { day: 'Sun (Today)', systolic: 122, diastolic: 78 }
      ]
    },
    heartRate: {
      current: 72,
      status: 'Resting Normal',
      statusType: 'good',
      unit: 'bpm',
      time: '8:30 AM Today',
      history: [74, 71, 75, 72, 70, 73, 72]
    },
    bloodSugar: {
      current: 106,
      status: 'Optimal Fasting',
      statusType: 'good',
      unit: 'mg/dL',
      time: '8:00 AM Today',
      history: [110, 108, 105, 112, 104, 109, 106]
    },
    weight: {
      current: 68.4,
      status: 'Healthy & Stable',
      statusType: 'good',
      unit: 'kg',
      time: 'Yesterday',
      history: [68.6, 68.5, 68.4, 68.5, 68.4]
    }
  });

  // Appointments
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctor: 'Dr. S. Kumar',
      specialty: 'Family Physician & Geriatrician',
      hospital: 'Apollo Medical Clinic, Indiranagar',
      date: 'Today',
      time: '3:00 PM',
      isToday: true,
      companion: 'Arun (Son) is driving you',
      carNumber: 'KA-03-MB-8890',
      phone: '+91 98450 12345',
      instructions: 'Review recent blood pressure and sugar logs.',
      photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&auto=format&fit=crop&q=85'
    },
    {
      id: 2,
      doctor: 'Dr. Sunita Rao',
      specialty: 'Cardiologist',
      hospital: 'Manipal Heart Institute',
      date: 'Thursday, Sep 4',
      time: '10:30 AM',
      isToday: false,
      companion: 'Anitha booked Senior Cab',
      carNumber: 'Confirmed',
      phone: '+91 98450 67890',
      instructions: 'Routine 6-month heart review. Fasting not required.',
      photo: 'https://images.unsplash.com/photo-1594824813588-42289658b548?w=300&auto=format&fit=crop&q=85'
    },
    {
      id: 3,
      doctor: 'Dr. Ramesh Babu',
      specialty: 'Eye Specialist (Ophthalmologist)',
      hospital: 'Narayana Nethralaya',
      date: 'Saturday, Sep 13',
      time: '4:00 PM',
      isToday: false,
      companion: 'Arun companion',
      carNumber: 'Personal Car',
      phone: '+91 98450 54321',
      instructions: 'Bring your current reading glasses.',
      photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&auto=format&fit=crop&q=85'
    }
  ]);

  // Family Members & Messages
  const [familyMembers, setFamilyMembers] = useState([
    {
      id: 1,
      name: 'Anitha',
      relation: 'Daughter',
      status: 'Online',
      location: 'Koramangala (6 km away)',
      phone: '+91 98765 43210',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=85',
      isPrimaryCaregiver: true,
      lastCheckin: '15 mins ago'
    },
    {
      id: 2,
      name: 'Arun',
      relation: 'Son',
      status: 'Driving over at 2:15 PM',
      location: 'Whitefield',
      phone: '+91 98765 12345',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=85',
      isPrimaryCaregiver: false,
      lastCheckin: '1 hour ago'
    },
    {
      id: 3,
      name: 'Maya',
      relation: 'Granddaughter (9 yrs)',
      status: 'At school',
      location: 'Bangalore',
      phone: '+91 98765 99999',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=85',
      isPrimaryCaregiver: false,
      lastCheckin: 'Yesterday'
    },
    {
      id: 4,
      name: 'Nurse Sarah',
      relation: 'Caregiver / Nurse',
      status: 'Visit scheduled 4:30 PM',
      location: 'Indiranagar Care Center',
      phone: '+91 98765 77777',
      avatar: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=300&auto=format&fit=crop&q=85',
      isPrimaryCaregiver: true,
      lastCheckin: 'Today at 7:00 AM'
    }
  ]);

  // Family Voice Notes & Shared Feed (Extra Photos & Audio)
  const [familyFeed, setFamilyFeed] = useState([
    {
      id: 1,
      sender: 'Anitha',
      relation: 'Daughter',
      time: '9:15 AM Today',
      type: 'voice',
      duration: '0:28',
      text: 'Good morning Appa! I checked your morning blood pressure on ElderCare, it is perfect at 122 over 78! Remember your appointment with Dr. Kumar at 3:00 PM today. Arun will pick you up at 2:15 PM. Eat a light lunch, love you!',
      listened: false
    },
    {
      id: 2,
      sender: 'Maya',
      relation: 'Granddaughter',
      time: '8:45 AM Today',
      type: 'photo',
      imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=700&auto=format&fit=crop&q=85',
      text: 'Thatha (Grandpa), look at the peacock painting I made for you in art class! I will bring it over on Sunday! 🦚❤️',
      listened: true
    },
    {
      id: 3,
      sender: 'Arun',
      relation: 'Son',
      time: '7:30 AM Today',
      type: 'voice',
      duration: '0:18',
      text: 'Hi Dad! I will be at your house at 2:15 PM sharp with the car. Please keep the yellow medical file ready on the dining table.',
      listened: true
    },
    {
      id: 4,
      sender: 'Family Reunion',
      relation: 'Lalbagh Botanical Garden',
      time: 'Yesterday',
      type: 'photo',
      imageUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=700&auto=format&fit=crop&q=85',
      text: 'Remembering our wonderful Sunday picnic with everyone together in the garden! 🌸🍃',
      listened: true
    }
  ]);

  // Wellness Tracker
  const [wellness, setWellness] = useState({
    waterGlasses: 5,
    waterGoal: 8,
    walkSteps: 3240,
    walkGoal: 4000,
    walkMinutes: 22,
    meals: {
      breakfast: true,
      lunch: false,
      dinner: false
    },
    sleepHours: 7.5,
    mindfulnessDone: true,
    streakDays: 7
  });

  // Modal States
  const [activeCallModal, setActiveCallModal] = useState(null);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);
  const [addMedModalOpen, setAddMedModalOpen] = useState(false);
  const [logVitalsModalOpen, setLogVitalsModalOpen] = useState(false);
  const [addApptModalOpen, setAddApptModalOpen] = useState(false);
  const [addFamilyModalOpen, setAddFamilyModalOpen] = useState(false);

  // Notification / Toast
  const [toast, setToast] = useState(null);

  const showToast = (title, subtitle = '', type = 'success') => {
    setToast({ title, subtitle, type });
    if (soundEffects) {
      if (type === 'alert') playChime('alert');
      else playChime('success');
    }
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  // Sync Font Size with Document
  useEffect(() => {
    document.documentElement.classList.remove('font-standard', 'font-large', 'font-xlarge');
    document.documentElement.classList.add(`font-${fontSize}`);
    localStorage.setItem('elder_fontsize', fontSize);
  }, [fontSize]);

  // Sync High Contrast with Document
  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
    localStorage.setItem('elder_highcontrast', highContrast);
  }, [highContrast]);

  // Medicine Actions
  const toggleMedicineTaken = (id) => {
    setMedicines(prev => prev.map(m => {
      if (m.id === id) {
        const nextState = !m.taken;
        if (nextState) {
          if (soundEffects) playChime('success');
          try {
            confetti({
              particleCount: 50,
              spread: 70,
              origin: { y: 0.7 }
            });
          } catch(e) {}
          showToast(`Marked ${m.name} as Taken! 💊`, 'Great job staying on track with your health!');
        }
        return { ...m, taken: nextState, isNext: false };
      }
      return m;
    }));
  };

  const remindLaterMedicine = (id) => {
    const med = medicines.find(m => m.id === id);
    if (soundEffects) playChime('click');
    showToast(`Reminder set for ${med?.name || 'Medicine'} ⏰`, 'We will remind you again in 15 minutes.');
  };

  const addMedicine = (newMed) => {
    const id = Date.now();
    setMedicines(prev => [...prev, { ...newMed, id, taken: false }]);
    showToast(`Added ${newMed.name} to your schedule! 💊`);
    setAddMedModalOpen(false);
  };

  // Vitals Actions
  const logNewReading = (type, values) => {
    if (type === 'bloodPressure') {
      const { systolic, diastolic } = values;
      const status = (systolic <= 130 && diastolic <= 85) ? 'Normal & Steady' : 'Slightly Elevated - Rest a bit';
      setVitals(prev => ({
        ...prev,
        bloodPressure: {
          ...prev.bloodPressure,
          systolic,
          diastolic,
          status,
          time: 'Just now',
          history: [...prev.bloodPressure.history.slice(1), { day: 'Today', systolic, diastolic }]
        }
      }));
      showToast('Blood Pressure logged! 🩺', `${systolic}/${diastolic} mmHg — ${status}`);
    } else if (type === 'bloodSugar') {
      const { current } = values;
      const status = current < 140 ? 'Normal Fasting' : 'Elevated';
      setVitals(prev => ({
        ...prev,
        bloodSugar: {
          ...prev.bloodSugar,
          current,
          status,
          time: 'Just now',
          history: [...prev.bloodSugar.history.slice(1), current]
        }
      }));
      showToast('Blood Sugar logged! 🩸', `${current} mg/dL — ${status}`);
    } else if (type === 'heartRate') {
      const { current } = values;
      setVitals(prev => ({
        ...prev,
        heartRate: {
          ...prev.heartRate,
          current,
          time: 'Just now',
          history: [...prev.heartRate.history.slice(1), current]
        }
      }));
      showToast('Heart Rate logged! ❤️', `${current} bpm`);
    } else if (type === 'weight') {
      const { current } = values;
      setVitals(prev => ({
        ...prev,
        weight: {
          ...prev.weight,
          current,
          time: 'Just now',
          history: [...prev.weight.history.slice(1), current]
        }
      }));
      showToast('Weight logged! ⚖️', `${current} kg`);
    }
    setLogVitalsModalOpen(false);
  };

  // Appointments Actions
  const addAppointment = (newApt) => {
    const id = Date.now();
    setAppointments(prev => [
      { ...newApt, id, photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&auto=format&fit=crop&q=85' },
      ...prev
    ]);
    showToast(`Appointment with ${newApt.doctor} added! 📅`);
    setAddApptModalOpen(false);
  };

  // Family Actions
  const addFamilyMember = (member) => {
    const id = Date.now();
    setFamilyMembers(prev => [...prev, { ...member, id, status: 'Connected' }]);
    showToast(`Added ${member.name} (${member.relation}) to family! 👨‍👩‍👧`);
    setAddFamilyModalOpen(false);
  };

  const markFeedListened = (id) => {
    setFamilyFeed(prev => prev.map(item => item.id === id ? { ...item, listened: true } : item));
  };

  const sendCaregiverMessage = (text, senderName = 'Anitha (Daughter)') => {
    const newMsg = {
      id: Date.now(),
      sender: senderName.split(' ')[0],
      relation: 'Daughter',
      time: 'Just now',
      type: 'voice',
      duration: '0:15',
      text,
      listened: false
    };
    setFamilyFeed(prev => [newMsg, ...prev]);
    showToast('Voice message sent to Ravi! 💌');
  };

  // Wellness Actions
  const addWaterGlass = () => {
    if (soundEffects) playChime('water');
    setWellness(prev => {
      const nextCount = Math.min(prev.waterGlasses + 1, 12);
      if (nextCount === prev.waterGoal) {
        showToast('Daily Water Goal Reached! 💧🎉', 'You drank 8 full glasses today!');
        try { confetti({ particleCount: 40, spread: 60 }); } catch(e) {}
      }
      return { ...prev, waterGlasses: nextCount };
    });
  };

  const removeWaterGlass = () => {
    if (soundEffects) playChime('click');
    setWellness(prev => ({
      ...prev,
      waterGlasses: Math.max(prev.waterGlasses - 1, 0)
    }));
  };

  const toggleMeal = (mealKey) => {
    if (soundEffects) playChime('click');
    setWellness(prev => ({
      ...prev,
      meals: {
        ...prev.meals,
        [mealKey]: !prev.meals[mealKey]
      }
    }));
  };

  // Read aloud helper wrapper
  const readAloud = (text) => {
    if (!voiceAssistance) {
      showToast('Voice Assistance turned ON', 'Tap again to hear text.');
      setVoiceAssistance(true);
    }
    speakText(text, language === 'hi' ? 'hi-IN' : 'en-US');
  };

  const value = {
    activePage,
    setActivePage,
    currentMode,
    setCurrentMode,
    fontSize,
    setFontSize,
    highContrast,
    setHighContrast,
    voiceAssistance,
    setVoiceAssistance,
    soundEffects,
    setSoundEffects,
    language,
    setLanguage,
    profile,
    setProfile,
    medicines,
    toggleMedicineTaken,
    remindLaterMedicine,
    addMedicine,
    vitals,
    logNewReading,
    appointments,
    addAppointment,
    familyMembers,
    addFamilyMember,
    familyFeed,
    markFeedListened,
    sendCaregiverMessage,
    wellness,
    addWaterGlass,
    removeWaterGlass,
    toggleMeal,
    activeCallModal,
    setActiveCallModal,
    emergencyModalOpen,
    setEmergencyModalOpen,
    addMedModalOpen,
    setAddMedModalOpen,
    logVitalsModalOpen,
    setLogVitalsModalOpen,
    addApptModalOpen,
    setAddApptModalOpen,
    addFamilyModalOpen,
    setAddFamilyModalOpen,
    toast,
    showToast,
    readAloud,
    stopSpeaking
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
