import React from 'react';
import { useTheme } from '../ux/ThemeContext';

export const ProgressBar = ({ progress = 65, label, indeterminate = false }) => {
  const { themeConfig } = useTheme();
  return (
    <div className="w-full">
      {label && (
        <div className={`flex justify-between text-xs font-medium ${themeConfig.secondaryText} mb-1`}>
          <span>{label}</span>
          {!indeterminate && <span>{progress}%</span>}
        </div>
      )}
      <div className={`w-full h-2.5 ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-full overflow-hidden`}>
        <div
          className={`h-full ${themeConfig.primary.split(' ')[0]} rounded-full transition-all duration-300 ${
            indeterminate ? 'w-1/3 animate-pulse' : ''
          }`}
          style={!indeterminate ? { width: `${Math.min(100, Math.max(0, progress))}%` } : {}}
        />
      </div>
    </div>
  );
};
