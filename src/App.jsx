import { Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AppointmentProvider } from './context/AppointmentContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MarathiToggle from './components/MarathiToggle';
import AppointmentModal from './components/AppointmentModal';
import ScrollToHash from './components/ScrollToHash';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import InsurancePage from './pages/InsurancePage';
import ReelsPage from './pages/ReelsPage';
import DepartmentDetailPage from './pages/DepartmentDetailPage';

export default function App() {
  return (
    <LanguageProvider>
      <AppointmentProvider>
        <div className="flex min-h-screen flex-col bg-white text-ink">
          <ScrollToHash />
          <Navbar />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/insurance" element={<InsurancePage />} />
              <Route path="/reels" element={<ReelsPage />} />
              <Route path="/departments/:slug" element={<DepartmentDetailPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
          <MarathiToggle />
          <AppointmentModal />
        </div>
      </AppointmentProvider>
    </LanguageProvider>
  );
}
