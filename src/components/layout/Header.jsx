import React, { useState } from 'react';
import { APP_CONFIG } from '../../config/appConfig';
import { useTheme } from '../ux/ThemeContext';
import { Button } from '../ui/Button';

export const Header = ({ onNavigate, isAuthenticated = false }) => {
  const {themeConfig} = useTheme();

  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Início', page: 'landing' },
    { label: 'Explorar', page: 'directory' },
    { label: 'Central de Ajuda', page: 'help' },
    { label: 'FAQ', page: 'faq' },
    { label: 'Contato', page: 'contact' },
  ];

  return (
    <header className={`sticky top-0 z-40 ${themeConfig.surfaceBg} border-b ${themeConfig.secondaryBorder} shadow-sm`}>
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a 
          href="#home" 
          onClick={(e) => { e.preventDefault(); onNavigate('landing'); }}
          className="flex items-center gap-2 focus:outline-none"
        >
          <img src={APP_CONFIG.logoUrl} alt={APP_CONFIG.projectName} className="h-9 object-contain" />
        </a>

        <nav aria-label="Navegação Principal" className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => onNavigate(link.page)}
              className={`text-sm font-medium ${themeConfig.secondaryText} hover:${themeConfig.primaryText} transition`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <Button onClick={() => onNavigate('dashboard')} icon="fa-solid fa-gauge">
              Dashboard
            </Button>
          ) : (
            <>
              <Button variant="outline" onClick={() => onNavigate('login')}>Entrar</Button>
              <Button onClick={() => onNavigate('register')}>Criar Conta</Button>
            </>
          )}
        </div>

        <button 
          aria-label="Abrir Menu"
          onClick={() => setMobileOpen(!mobileOpen)} 
          className={`md:hidden p-2 ${themeConfig.secondaryText}`}
        >
          <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
        </button>
      </div>

      {mobileOpen && (
        <nav aria-label="Navegação Mobile" className={`md:hidden ${themeConfig.surfaceBg} border-t ${themeConfig.secondaryBorder} px-4 py-4 space-y-3`}>
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => { onNavigate(link.page); setMobileOpen(false); }}
              className={`block w-full text-left py-2 ${themeConfig.secondaryTextDark} font-medium`}
            >
              {link.label}
            </button>
          ))}
          <div className={`pt-2 border-t ${themeConfig.secondaryBorder} flex flex-col gap-2`}>
            <Button variant="outline" onClick={() => { onNavigate('login'); setMobileOpen(false); }}>Entrar</Button>
            <Button onClick={() => { onNavigate('register'); setMobileOpen(false); }}>Criar Conta</Button>
          </div>
        </nav>
      )}
    </header>
  );
};
