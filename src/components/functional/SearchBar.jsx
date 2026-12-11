import React from 'react';
import { useTheme } from '../ux/ThemeContext';

export const SearchBar = ({ value, onChange, placeholder = 'Buscar...', onSubmit }) => {
  const { themeConfig } = useTheme();
  return (
    <form 
      onSubmit={(e) => { e.preventDefault(); onSubmit?.(value); }} 
      className="relative w-full"
      role="search"
    >
      <i className={`fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 ${themeConfig.secondaryTextLight} text-sm`}></i>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full pl-10 pr-4 py-2.5 ${themeConfig.surfaceBg} border ${themeConfig.secondaryBorder} rounded-lg text-sm focus:outline-none ${themeConfig.focusPrimaryBorder} ${themeConfig.focusPrimaryRingOffset}`}
      />
    </form>
  );
};
