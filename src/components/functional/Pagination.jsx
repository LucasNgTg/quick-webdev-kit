import React from 'react';
import { useTheme } from '../ux/ThemeContext';

export const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const { themeConfig } = useTheme();

  return (
    <nav aria-label="Paginação" className="flex items-center justify-between pt-4">
      <span className={`text-sm ${themeConfig.secondaryTextLight}`}>
        Página <strong>{currentPage}</strong> de <strong>{totalPages}</strong>
      </span>
      <div className="inline-flex gap-1">
        <button
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className={`px-3 py-1.5 rounded border ${themeConfig.secondaryBorder} ${themeConfig.surfaceBg} text-sm disabled:opacity-40 hover:${themeConfig.secondaryBg}`}
        >
          Anterior
        </button>
        {[...Array(totalPages)].map((_, idx) => {
          const page = idx + 1;
          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`px-3 py-1.5 rounded border text-sm ${
                currentPage === page 
                  ? `${themeConfig.primary} border-transparent` 
                  : `${themeConfig.surfaceBg} ${themeConfig.secondaryBorder} hover:${themeConfig.secondaryBg}`
              }`}
            >
              {page}
            </button>
          );
        })}
        <button
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className={`px-3 py-1.5 rounded border ${themeConfig.secondaryBorder} ${themeConfig.surfaceBg} text-sm disabled:opacity-40 hover:${themeConfig.secondaryBg}`}
        >
          Próxima
        </button>
      </div>
    </nav>
  );
};
