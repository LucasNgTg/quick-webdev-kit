import React, { useState } from 'react';
import { useTheme } from '../ux/ThemeContext';

export const Accordion = ({ items = [] }) => {
  const [openIndex, setOpenIndex] = useState(0);
  const { themeConfig } = useTheme();

  return (
    <div className={`divide-y ${themeConfig.secondaryBorder} border ${themeConfig.secondaryBorder} rounded-xl ${themeConfig.surfaceBg} overflow-hidden`}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className={`w-full flex items-center justify-between px-5 py-4 text-left font-medium ${themeConfig.secondaryTextDark} hover:${themeConfig.secondaryBg} transition`}
            >
              <span>{item.title}</span>
              <i className={`fa-solid fa-chevron-down text-xs ${themeConfig.secondaryTextLight} transition-transform ${isOpen ? 'rotate-180' : ''}`}></i>
            </button>
            {isOpen && (
              <div className={`px-5 pb-4 text-sm ${themeConfig.secondaryText} leading-relaxed`}>
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
