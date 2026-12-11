import React from 'react';
import { useTheme } from '../ux/ThemeContext';

export const Checkbox = ({ id, label, checked, onChange, required = false }) => {
  const { themeConfig } = useTheme();
  return (
    <label htmlFor={id} className="inline-flex items-start gap-2.5 cursor-pointer select-none">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        required={required}
        className={`mt-1 h-4 w-4 rounded ${themeConfig.secondaryBorder} ${themeConfig.primaryText} ${themeConfig.primaryRing}`}
      />
      <span className={`text-sm ${themeConfig.secondaryText}`}>{label}</span>
    </label>
  );
};
