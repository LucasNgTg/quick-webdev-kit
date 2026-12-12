import React, { useState } from 'react';
import { ThemeProvider } from './components/ux/ThemeContext';
import { ToastProvider } from './components/ux/ToastContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Sidebar } from './components/layout/Sidebar';

import { RegisterPage, Login2FAPage, PasswordRecoveryPage } from './pages/AuthPages';
import { LandingPage, LegalPage, FaqPage, ContactPage, HelpCenterPage } from './pages/PublicPages';
import { DirectoryPage, SearchResultsPage, ItemDetailPage } from './pages/CatalogPages';
import { DashboardPage, CrudManagementPage, SettingsPage } from './pages/AppPages';
import { ErrorPage } from './pages/ErrorPages';
import { useTheme } from './components/ux/ThemeContext';

export default function App() {
  const [page, setPage] = useState('landing');
  const [selectedItem, setSelectedItem] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const adminPages = ['dashboard', 'crud', 'settings'];
  const isAdminRoute = adminPages.includes(page);

  const handleSelectItem = (item) => {
    setSelectedItem(item);
    setPage('detail');
  };

  const renderPage = () => {
    switch (page) {
      case 'landing': return <LandingPage onNavigate={setPage} />;
      case 'register': return <RegisterPage onNavigate={setPage} />;
      case 'login': return <Login2FAPage onNavigate={setPage} />;
      case 'recovery': return <PasswordRecoveryPage onNavigate={setPage} />;
      case 'terms': return <LegalPage type="terms" />;
      case 'privacy': return <LegalPage type="privacy" />;
      case 'faq': return <FaqPage />;
      case 'contact': return <ContactPage />;
      case 'help': return <HelpCenterPage />;
      case 'directory': return <DirectoryPage onSelectItem={handleSelectItem} />;
      case 'search': return <SearchResultsPage onSelectItem={handleSelectItem} />;
      case 'detail': return <ItemDetailPage item={selectedItem} onBack={() => setPage('directory')} onSelectItem={handleSelectItem} />;
      case 'dashboard': return <DashboardPage />;
      case 'crud': return <CrudManagementPage />;
      case 'settings': return <SettingsPage />;
      case '404':
      case '500':
      case '403':
      case 'maintenance':
        return <ErrorPage code={page} onHome={() => setPage('landing')} />;
      default:
        return <ErrorPage code="404" onHome={() => setPage('landing')} />;
    }
  };

  return (
    <ThemeProvider>
      <ToastProvider>
        {isAdminRoute ? (
          <AdminLayout page={page} setPage={setPage} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} renderPage={renderPage} />
        ) : (
          <PublicLayout onNavigate={setPage} renderPage={renderPage} />
        )}
      </ToastProvider>
    </ThemeProvider>
  );
}

// Layout components for brevity and clarity within App.jsx
const AdminLayout = ({ page, setPage, sidebarOpen, setSidebarOpen, renderPage }) => {
  const { themeConfig } = useTheme();
  return (
    <div className={`min-h-screen flex ${themeConfig.secondaryBg}`}>
      <Sidebar
        activePage={page}
        onNavigate={setPage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <header className={`h-16 ${themeConfig.surfaceBg} border-b ${themeConfig.secondaryBorder} px-4 flex items-center justify-between md:justify-end`}>
          <button onClick={() => setSidebarOpen(true)} className={`md:hidden p-2 ${themeConfig.secondaryText}`} aria-label="Abrir Menu">
            <i className="fa-solid fa-bars text-xl"></i>
          </button>
          <span className={`text-sm ${themeConfig.secondaryTextLight}`}>Área Administrativa</span>
        </header>
        <main className="flex-1 p-4 md:p-8">{renderPage()}</main>
      </div>
    </div>
  );
};

const PublicLayout = ({ onNavigate, renderPage }) => (
  <div className="min-h-screen flex flex-col">
    <Header onNavigate={onNavigate} />
    <div className="flex-1">{renderPage()}</div>
    <Footer onNavigate={onNavigate} />
  </div>
);
