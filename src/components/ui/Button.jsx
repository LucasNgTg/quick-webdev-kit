import React from 'react';
import { useTheme } from '../ux/ThemeContext';

export const Button = ({ 
  children, 
  variant = 'solid', 
  icon, 
  className = '', 
  type = 'button',
  ...props 
}) => {
  const { themeConfig } = useTheme();

  const variants = {
    solid: `${themeConfig.primary} border`,
    outline: `${themeConfig.primaryOutline} border`,
    danger: `${themeConfig.error} ${themeConfig.errorBorder} border`,
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition focus:outline-none ${themeConfig.primaryRingOffset} disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {icon && <i className={icon}></i>}
      {children}
    </button>
  );
};
