import React from 'react';
import { useTheme } from '../ux/ThemeContext';

export const Checkbox = ({ id, label, checked, onChange, required = false }) => {
  const { themeConfig } = useTheme();
  return (
    <label htmlFor={id} className="inline-flex items-start gap-2.5 cursor-pointer select-none">
      <span className="relative flex items-center justify-center mt-1 h-4 w-4 shrink-0">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          required={required}
          className={`peer h-4 w-4 rounded transition cursor-pointer ${themeConfig.checkboxStyle} ${themeConfig.primaryRingOffset}`}
        />
        <i
          className="fa-solid fa-check text-[10px] text-[var(--color-on-primary)] pointer-events-none absolute opacity-0 peer-checked:opacity-100 transition-opacity"
          aria-hidden="true"
        />
      </span>
      <span className={`text-sm ${themeConfig.secondaryText}`}>{label}</span>
    </label>
  );
};
