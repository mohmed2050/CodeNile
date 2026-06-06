import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import CourseViewer from './pages/CourseViewer';
import ErrorAnalyzer from './pages/ErrorAnalyzer';
import Visualizers from './pages/Visualizers';
import Playgrounds from './pages/Playgrounds';
import Creators from './pages/Creators';
import Community from './pages/Community';
import AdminDashboard from './pages/AdminDashboard';

import './App.css';

function AppContent() {
  const { activeTab, user } = useApp();
  const { language } = useLanguage();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const renderActivePage = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'auth':
        return <Auth />;
      case 'dashboard':
        return user ? <Dashboard /> : <Auth />;
      case 'courses':
        return user ? <CourseViewer /> : <Auth />;
      case 'playground':
        return user ? <CourseViewer /> : <Auth />; // uses integrated course viewer with code editor
      case 'aiAssistant':
        return user ? <CourseViewer /> : <Auth />; // uses course viewer with AI context
      case 'errorAnalyzer':
        return user ? <ErrorAnalyzer /> : <Auth />;
      case 'visualizers':
        return user ? <Visualizers /> : <Auth />;
      case 'otherPlaygrounds':
        return user ? <Playgrounds /> : <Auth />;
      case 'creators':
        return user ? <Creators /> : <Auth />;
      case 'community':
        return user ? <Community /> : <Auth />;
      case 'admin':
        return user && (user.role === 'admin' || user.role === 'instructor') ? <AdminDashboard /> : <Dashboard />;
      default:
        return <Home />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar onToggleSidebar={toggleSidebar} />
      
      <div className="layout-container">
        {user && sidebarOpen && <Sidebar />}
        <main className="main-content">
          {renderActivePage()}
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </AppProvider>
  );
}
