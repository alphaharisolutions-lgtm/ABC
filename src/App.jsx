import React, { useEffect, useState } from 'react';
import { startSmoothScroll } from './lib/smoothScroll';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import TopAlertBar from './components/TopAlertBar';
import Header from './components/Header';
import Footer from './components/Footer';
import CareModal from './components/CareModal';
import Toast from './components/Toast';

// Dedicated Separate Pages
import HomePage from './pages/HomePage';
import SpecialtiesPage from './pages/SpecialtiesPage';
import DoctorsPage from './pages/DoctorsPage';
import CentresPage from './pages/CentresPage';
import PackagesPage from './pages/PackagesPage';
import PatientServicesPage from './pages/PatientServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function AppContent() {
  const { currentPath, navigate } = useNavigation();
  const [selectedService, setSelectedService] = useState(null);
  const [showToast, setShowToast] = useState(false);

  useEffect(startSmoothScroll, []);

  const handleAppointmentSuccess = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 5000);
  };

  const renderCurrentPage = () => {
    switch (currentPath) {
      case '/specialties':
        return <SpecialtiesPage />;
      case '/doctors':
        return <DoctorsPage />;
      case '/centres':
        return <CentresPage />;
      case '/packages':
        return <PackagesPage />;
      case '/patient-services':
        return <PatientServicesPage />;
      case '/about':
        return <AboutPage />;
      case '/contact':
        return <ContactPage onAppointmentSuccess={handleAppointmentSuccess} />;
      case '/':
      default:
        return (
          <HomePage
            onSelectService={(service) => setSelectedService(service)}
            onAppointmentSuccess={handleAppointmentSuccess}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-blush text-slate-800">
      {/* 24/7 Maternal Emergency Alert Bar */}
      <TopAlertBar />

      {/* Sticky Header with Logo & Navigation */}
      <Header />

      {/* Main Page Content (Hero background extends behind the transparent navbar at start of page) */}
      <main className="flex-grow -mt-[68px] sm:-mt-[76px]">
        {renderCurrentPage()}
      </main>

      {/* Hospital Footer */}
      <Footer />

      {/* Care Details Dialog Modal */}
      {selectedService && (
        <CareModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onBookAppointment={() => {
            setSelectedService(null);
            navigate('/contact');
          }}
        />
      )}

      {/* Success Notification Toast */}
      <Toast
        show={showToast}
        message="Thank you! Your appointment consultation request has been received. Our hospital front desk in Khammam will contact you shortly."
        onClose={() => setShowToast(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}
