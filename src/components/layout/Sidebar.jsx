import React from 'react';
import { APP_CONFIG } from '../../config/appConfig';
import { useTheme } from '../ux/ThemeContext';

export const Sidebar = ({ activePage, onNavigate, isOpen, onClose }) => {
  const {themeConfig} = useTheme();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-chart-pie' },
    { id: 'crud', label: 'Gerenciar Registros', icon: 'fa-solid fa-database' },
    { id: 'search', label: 'Busca Avançada', icon: 'fa-solid fa-magnifying-glass' },
    { id: 'settings', label: 'Configurações', icon: 'fa-solid fa-gear' },
  ];

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 md:hidden" onClick={onClose} />
      )}
      <aside 
        aria-label="Menu Lateral"
        className={`fixed md:sticky top-0 left-0 z-50 w-64 h-screen shrink-0 ${themeConfig.secondaryStatic} border-r ${themeConfig.secondaryBorder} flex flex-col transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}>
        <div className={`h-16 shrink-0 flex items-center justify-between gap-3 px-6 border-b ${themeConfig.secondaryBorder}`}>
          <img
            src={APP_CONFIG.logoUrl}
            alt={APP_CONFIG.projectName}
            className="h-8 max-w-[160px] object-contain"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar Menu"
            className={`md:hidden shrink-0 p-2 rounded-lg ${themeConfig.secondaryTextLight} hover:text-white transition`}
          >
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
          {menuItems.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { onNavigate(item.id); onClose(); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                  active 
                    ? themeConfig.primary 
                    : `hover:bg-slate-800 hover:text-white ${themeConfig.secondaryTextLight}`
                }`}
              >
                <i className={`${item.icon} w-5 text-center`}></i>
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className={`p-4 border-t ${themeConfig.secondaryBorder}`}>
          <button 
            onClick={() => onNavigate('landing')}
            className={`w-full flex items-center gap-3 px-4 py-2 text-sm ${themeConfig.secondaryTextLight} hover:text-white`}
          >
            <i className="fa-solid fa-arrow-right-from-bracket"></i>
            Voltar ao Site
          </button>
        </div>
      </aside>
    </>
  );
};
