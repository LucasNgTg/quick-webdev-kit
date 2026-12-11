import React from 'react';
import { APP_CONFIG } from '../../config/appConfig';
import { useTheme } from '../ux/ThemeContext';


export const Footer = ({ onNavigate }) => {
  const {themeConfig} = useTheme();
  return (
    <footer className={`${themeConfig.secondaryStatic} border-t ${themeConfig.secondaryBorder} mt-auto`}>
      <div className="container mx-auto px-4 py-10">
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b ${themeConfig.secondaryBorder}`}>
          <div className="col-span-1 md:col-span-2">
            <img src={APP_CONFIG.logoUrl} alt={APP_CONFIG.projectName} className="h-9 mb-4 object-contain" />
            <p className={`text-sm ${themeConfig.secondaryTextLight} max-w-md`}>{APP_CONFIG.description}</p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Navegação</h3>
            <ul className={`space-y-2 text-sm ${themeConfig.secondaryTextLight}`}>
              <li><button onClick={() => onNavigate('directory')} className="hover:text-white">Catálogo</button></li>
              <li><button onClick={() => onNavigate('help')} className="hover:text-white">Central de Ajuda</button></li>
              <li><button onClick={() => onNavigate('faq')} className="hover:text-white">Perguntas Frequentes</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-white">Fale Conosco</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Legal</h3>
            <ul className={`space-y-2 text-sm ${themeConfig.secondaryTextLight}`}>
              <li><button onClick={() => onNavigate('terms')} className="hover:text-white">Termos de Uso</button></li>
              <li><button onClick={() => onNavigate('privacy')} className="hover:text-white">Política de Privacidade</button></li>
            </ul>
          </div>
        </div>

        <div className={`pt-6 flex flex-col sm:flex-row items-center justify-between text-xs ${themeConfig.secondaryTextLight} gap-4`}>
          <p className="font-medium text-white">{APP_CONFIG.footerCredit}</p>
          <p>&copy; {new Date().getFullYear()} {APP_CONFIG.projectName}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
