import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import DemoBanner from './components/layout/demo-banner';
import Navbar from './components/layout/navbar';
import Footer from './components/layout/footer';
import ScrollToTop from './components/layout/scroll-to-top';
import HomePage from './pages/home-page';
import AuthPage from './pages/auth-page';
import DashboardPage from './pages/dashboard-page';
import EducationPage from './pages/education-page';
import ProjectPage from './pages/project-page';
import ParentTeacherPage from './pages/parent-teacher-page';
import EthicsPage from './pages/ethics-page';
import Modul0Page from './pages/modul-0-page';
import OnTestPage from './pages/on-test-page';
import SonTestPage from './pages/son-test-page';
import Modul1Page from './pages/modul-1-page';
import Modul2Page from './pages/modul-2-page';
import Modul3Page from './pages/modul-3-page';
import Modul4Page from './pages/modul-4-page';
import Modul5Page from './pages/modul-5-page';
import MezuniyetPage from './pages/mezuniyet-page';
import RehberAiPage from './pages/rehber-ai-page';
import AdminPage from './pages/admin-page';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
          <DemoBanner />
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/giris" element={<AuthPage />} />
              <Route path="/panel" element={<DashboardPage />} />
              <Route path="/egitim" element={<EducationPage />} />
              <Route path="/proje" element={<ProjectPage />} />
              <Route path="/veli-ogretmen" element={<ParentTeacherPage />} />
              <Route path="/etik" element={<EthicsPage />} />

              {/* Faz 2 ve Faz 3 tüm modül ve alt sayfa rotaları (16 sayfa aktif) */}
              <Route path="/modul-0" element={<Modul0Page />} />
              <Route path="/on-test" element={<OnTestPage />} />
              <Route path="/son-test" element={<SonTestPage />} />
              <Route path="/modul-1" element={<Modul1Page />} />
              <Route path="/modul-2" element={<Modul2Page />} />
              <Route path="/modul-3" element={<Modul3Page />} />
              <Route path="/modul-4" element={<Modul4Page />} />
              <Route path="/modul-5" element={<Modul5Page />} />
              <Route path="/mezuniyet" element={<MezuniyetPage />} />
              <Route path="/rehber-ai" element={<RehberAiPage />} />
              <Route path="/admin" element={<AdminPage />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
