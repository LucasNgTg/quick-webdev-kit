import React from 'react';
import { Button } from '../ui/Button';
import { useTheme } from '../ux/ThemeContext';

export const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel, confirmText = 'Confirmar' }) => {
  const { themeConfig } = useTheme();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true">
      <div className="${themeConfig.surfaceBg} rounded-xl max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center gap-3 text-amber-600 mb-3">
          <i className="fa-solid fa-triangle-exclamation text-xl"></i>
          <h3 className={`text-lg font-bold ${themeConfig.secondaryTextHeading}`}>{title}</h3>
        </div>
        <p className={`text-sm ${themeConfig.secondaryText} mb-6`}>{message}</p>
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onCancel}>Cancelar</Button>
          <Button variant="danger" onClick={onConfirm}>{confirmText}</Button>
        </div>
      </div>
    </div>
  );
};
