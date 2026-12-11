import React from 'react';
import { useTheme } from '../ux/ThemeContext';

export const ResponsiveTable = ({ columns = [], data = [], renderActions }) => {
  const { themeConfig } = useTheme();
  return (
    <div className={`w-full overflow-x-auto ${themeConfig.surfaceBg} rounded-xl border ${themeConfig.secondaryBorder} shadow-sm`}>
      <table className="w-full text-left border-collapse min-w-[640px]">
        <thead>
          <tr className={`${themeConfig.secondaryBg} border-b ${themeConfig.secondaryBorder} text-xs font-semibold ${themeConfig.secondaryText} uppercase`}>
            {columns.map((col) => (
              <th key={col.key} className="px-5 py-3.5">{col.label}</th>
            ))}
            {renderActions && <th className="px-5 py-3.5 text-right">Ações</th>}
          </tr>
        </thead>
        <tbody className={`divide-y ${themeConfig.secondaryBorder} text-sm`}>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (renderActions ? 1 : 0)} className={`px-5 py-8 text-center ${themeConfig.secondaryTextLight}`}>
                Nenhum registro encontrado.
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr key={row.id || idx} className={`hover:${themeConfig.secondaryBg}/80 transition`}>
                {columns.map((col) => (
                  <td key={col.key} className={`px-5 py-3.5 ${themeConfig.secondaryTextDark} whitespace-nowrap`}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
                {renderActions && (
                  <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-2">
                    {renderActions(row)}
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
