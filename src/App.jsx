import React from 'react';
import { useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { Navigation } from './components/common/Navigation';
import { Toast } from './components/common/Toast';
import { CallModal } from './components/common/CallModal';
import { EmergencyModal } from './components/common/EmergencyModal';
import { AddMedicineModal } from './components/modals/AddMedicineModal';
import { LogVitalsModal } from './components/modals/LogVitalsModal';
import { AddAppointmentModal } from './components/modals/AddAppointmentModal';
import { AddFamilyModal } from './components/modals/AddFamilyModal';

import { LandingPage } from './pages/LandingPage';
import { SeniorHome } from './pages/SeniorHome';
import { MedicinesPage } from './pages/MedicinesPage';
import { HealthPage } from './pages/HealthPage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { FamilyPage } from './pages/FamilyPage';
import { EmergencyPage } from './pages/EmergencyPage';
import { WellnessPage } from './pages/WellnessPage';
import { SettingsPage } from './pages/SettingsPage';
import { CaregiverPortal } from './pages/CaregiverPortal';

export function App() {
  const { activePage } = useApp();

  const renderCurrentPage = () => {
    switch (activePage) {
      case 'landing':
        return <LandingPage />;
      case 'home':
        return <SeniorHome />;
      case 'medicines':
        return <MedicinesPage />;
      case 'health':
        return <HealthPage />;
      case 'appointments':
        return <AppointmentsPage />;
      case 'family':
        return <FamilyPage />;
      case 'emergency':
        return <EmergencyPage />;
      case 'wellness':
        return <WellnessPage />;
      case 'settings':
        return <SettingsPage />;
      case 'caregiver':
        return <CaregiverPortal />;
      default:
        return <SeniorHome />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-elder-bg text-elder-text transition-colors duration-200">
      {/* Top Header with Brand & Accessibility Bar */}
      <Header />

      {/* Main Navigation (Desktop Top Bar / Mobile Bottom Nav) */}
      <Navigation />

      {/* Main Content Area */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Global Modals & Notifications */}
      <Toast />
      <CallModal />
      <EmergencyModal />
      <AddMedicineModal />
      <LogVitalsModal />
      <AddAppointmentModal />
      <AddFamilyModal />
    </div>
  );
}
export default App;
