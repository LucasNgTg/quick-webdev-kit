import React from 'react';
import { useTheme } from '../ux/ThemeContext';

export const StatCard = ({ title, value, trend, trendUp = true, icon }) => {
  const { themeConfig } = useTheme();
  return (
    <article className={`${themeConfig.surfaceBg} p-5 rounded-xl border ${themeConfig.secondaryBorder} shadow-sm`}>
      <div className="flex items-center justify-between">
        <span className={`text-sm font-medium ${themeConfig.secondaryText}`}>{title}</span>
        <span className={`h-10 w-10 rounded-lg ${themeConfig.primaryBgLight} ${themeConfig.primaryText} flex items-center justify-center`}>
          <i className={icon}></i>
        </span>
      </div>
      <div className="mt-3 flex items-baseline justify-between">
        <h3 className={`text-2xl font-bold ${themeConfig.secondaryTextHeading}`}>{value}</h3>
        {trend && (
          <span className={`text-xs font-semibold ${trendUp ? 'text-emerald-600' : themeConfig.errorText}`}>
            <i className={`fa-solid fa-arrow-${trendUp ? 'up' : 'down'} mr-1`}></i>
            {trend}
          </span>
        )}
      </div>
    </article>
  );
};

export const LineChartCard = ({ title, data = [20, 45, 38, 65, 58, 90], labels = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'] }) => {
  const { themeConfig } = useTheme();
  const max = Math.max(...data);
  const points = data.map((val, i) => `${(i / (data.length - 1)) * 280 + 10},${110 - (val / max) * 90}`).join(' ');

  return (
    <article className={`${themeConfig.surfaceBg} p-5 rounded-xl border ${themeConfig.secondaryBorder} shadow-sm`}>
      <h3 className={`text-base font-semibold ${themeConfig.secondaryTextDark} mb-4`}>{title}</h3>
      <svg viewBox="0 0 300 130" className="w-full h-44 overflow-visible">
        <polyline fill="none" stroke={themeConfig.accentColorHex} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points={points} />
        {data.map((val, i) => {
          const cx = (i / (data.length - 1)) * 280 + 10;
          const cy = 110 - (val / max) * 90;
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r="4" fill={themeConfig.accentColorHex} />
              <text x={cx} y="128" textAnchor="middle" className={`text-[10px] ${themeConfig.secondaryTextLight}`}>{labels[i]}</text>
            </g>
          );
        })}
      </svg>
    </article>
  );
};

export const BarChartCard = ({ title, items = [{ label: 'Seg', value: 40 }, { label: 'Ter', value: 75 }, { label: 'Qua', value: 55 }, { label: 'Qui', value: 90 }, { label: 'Sex', value: 65 }] }) => {
  const { themeConfig } = useTheme();
  const max = Math.max(...items.map(i => i.value));
  return (
    <article className={`${themeConfig.surfaceBg} p-5 rounded-xl border ${themeConfig.secondaryBorder} shadow-sm`}>
      <h3 className={`text-base font-semibold ${themeConfig.secondaryTextDark} mb-4`}>{title}</h3>
      <div className="h-44 flex items-end justify-around gap-3 pt-4">
        {items.map((item, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
            <span className={`text-xs font-medium ${themeConfig.secondaryText}`}>{item.value}</span>
            <div 
              className={`w-full max-w-[36px] ${themeConfig.primaryBgLight.replace('bg-', 'bg-')} ${themeConfig.primary.split(' ')[0]} rounded-t-md transition-all`}
              style={{ height: `${(item.value / max) * 100}%` }}
            />
            <span className={`text-xs ${themeConfig.secondaryTextLight}`}>{item.label}</span>
          </div>
        ))}
      </div>
    </article>
  );
};

export const PieChartCard = ({ title, slices = [{ label: 'Ativos', value: 60, color: '#198754' }, { label: 'Pendentes', value: 25, color: '#4ade80' }, { label: 'Inativos', value: 15, color: '#CBD5E1' }] }) => {
  const { themeConfig } = useTheme();
  let cumulative = 0;
  const gradient = slices.map(s => {
    const start = cumulative;
    cumulative += s.value;
    return `${s.color} ${start}% ${cumulative}%`;
  }).join(', ');

  return (
    <article className={`${themeConfig.surfaceBg} p-5 rounded-xl border ${themeConfig.secondaryBorder} shadow-sm`}>
      <h3 className={`text-base font-semibold ${themeConfig.secondaryTextDark} mb-4`}>{title}</h3>
      <div className="flex flex-col sm:flex-row items-center justify-around gap-6 h-44">
        <div 
          className="w-32 h-32 rounded-full shrink-0" 
          style={{ background: `conic-gradient(${gradient})` }}
          role="img"
          aria-label={title}
        />
        <ul className="space-y-2 text-sm">
          {slices.map((s, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
              <span className={themeConfig.secondaryText}>{s.label}:</span>
              <strong className={themeConfig.secondaryTextHeading}>{s.value}%</strong>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};
