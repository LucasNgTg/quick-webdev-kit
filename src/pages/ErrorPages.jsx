import React from 'react';
import { SeoHead } from '../components/layout/SeoHead';
import { Button } from '../components/ui/Button';
import { useTheme } from '../components/ux/ThemeContext';

export const ErrorPage = ({ code = '404', onHome }) => {
  const { themeConfig } = useTheme();
  const configs = {
    '404': { icon: 'fa-solid fa-compass', title: 'Página não encontrada', desc: 'O endereço acessado não existe ou foi movido.' },
    '500': { icon: 'fa-solid fa-server', title: 'Erro interno do servidor', desc: 'Tivemos uma instabilidade técnica. Tente novamente em instantes.' },
    '403': { icon: 'fa-solid fa-ban', title: 'Acesso negado', desc: 'Você não possui permissão para visualizar este recurso.' },
    'maintenance': { icon: 'fa-solid fa-screwdriver-wrench', title: 'Sistema em manutenção', desc: 'Estamos aplicando melhorias para o Hack Brasil 2026. Voltamos já!' },
  };

  const current = configs[code] || configs['404'];

  return (
    <main className="min-h-[75vh] flex items-center justify-center p-4 text-center">
      <SeoHead title={current.title} />
      <section className="max-w-md space-y-4">
        <div className={`w-16 h-16 rounded-2xl ${themeConfig.errorBgLight} ${themeConfig.errorText} flex items-center justify-center mx-auto`}>
          <i className={`${current.icon} text-3xl`}></i>
        </div>
        <span className={`text-sm font-bold uppercase tracking-widest ${themeConfig.errorText}`}>{code}</span>
        <h1 className={`text-3xl font-bold ${themeConfig.secondaryTextHeading}`}>{current.title}</h1>
        <p className={`${themeConfig.secondaryText} text-sm`}>{current.desc}</p>
        {code !== 'maintenance' && (
          <div className="pt-2">
            <Button onClick={onHome} icon="fa-solid fa-house">Voltar ao Início</Button>
          </div>
        )}
      </section>
    </main>
  );
};
