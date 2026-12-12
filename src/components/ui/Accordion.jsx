import React, { useState } from 'react';
import { useTheme } from '../ux/ThemeContext';

export const Accordion = ({ items = [] }) => {
  const [openIndex, setOpenIndex] = useState(0);
  const { themeConfig } = useTheme();

  return (
    <div className={`divide-y divide-[var(--color-border)] border ${themeConfig.secondaryBorder} rounded-xl ${themeConfig.surfaceBg} overflow-hidden`}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="transition-colors hover:bg-[var(--color-bg)]"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className={`w-full flex items-center justify-between px-5 py-4 text-left font-medium ${themeConfig.secondaryTextDark}`}
            >
              <span>{item.title}</span>
              <i className={`fa-solid fa-chevron-down text-xs ${themeConfig.secondaryTextLight} transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}></i>
            </button>

            {/* Wrapper animado com CSS Grid */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className={`px-5 pb-4 text-sm ${themeConfig.secondaryText} leading-relaxed`}>
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
