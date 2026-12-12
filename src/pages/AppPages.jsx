import React, { useState } from 'react';
import { SeoHead } from '../components/layout/SeoHead';
import { StatCard, LineChartCard, BarChartCard, PieChartCard } from '../components/ui/Cards';
import { ResponsiveTable } from '../components/functional/ResponsiveTable';
import { Button } from '../components/ui/Button';
import { Checkbox } from '../components/ui/Checkbox';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ConfirmModal } from '../components/ux/ConfirmModal';
import { useToast } from '../components/ux/ToastContext';
import { useTheme } from '../components/ux/ThemeContext';

export const DashboardPage = () => {
  const { themeConfig } = useTheme();
  return (
    <div className="space-y-6">
      <SeoHead title="Dashboard" />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className={`text-2xl font-bold ${themeConfig.secondaryTextHeading}`}>Visão Geral</h1>
        <div className="w-full sm:w-64">
          <ProgressBar progress={78} label="Meta do Projeto" />
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
        <StatCard title="Usuários Ativos" value="1.284" trend="12%" trendUp icon="fa-solid fa-users" />
        <StatCard title="Receita Mensal" value="R$ 42.500" trend="8.4%" trendUp icon="fa-solid fa-dollar-sign" />
        <StatCard title="Chamados Abertos" value="14" trend="3%" trendUp={false} icon="fa-solid fa-headset" />
        <StatCard title="Taxa de Conversão" value="4.6%" trend="1.2%" trendUp icon="fa-solid fa-chart-simple" />
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
        <LineChartCard title="Crescimento Semestral" />
        <BarChartCard title="Atividade Semanal" />
        <PieChartCard title="Distribuição de Status" />
      </div>
    </div>
  );
};

export const CrudManagementPage = () => {
  const { addToast } = useToast();
  const { themeConfig } = useTheme();
  const [records, setRecords] = useState([
    { id: 1, name: 'Projeto Solar', status: 'Ativo', owner: 'Ana Silva' },
    { id: 2, name: 'EcoLogística', status: 'Pendente', owner: 'Carlos Souza' },
  ]);
  const [editing, setEditing] = useState(null);
  const [nameInput, setNameInput] = useState('');
  const [ownerInput, setOwnerInput] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleSave = (e) => {
    e.preventDefault();
    if (editing) {
      setRecords(records.map(r => r.id === editing.id ? { ...r, name: nameInput, owner: ownerInput } : r));
      addToast('Registro atualizado!');
    } else {
      setRecords([...records, { id: Date.now(), name: nameInput, status: 'Ativo', owner: ownerInput }]);
      addToast('Registro criado!');
    }
    setEditing(null);
    setNameInput('');
    setOwnerInput('');
  };

  const startEdit = (row) => {
    setEditing(row);
    setNameInput(row.name);
    setOwnerInput(row.owner);
  };

  const confirmDelete = () => {
    setRecords(records.filter(r => r.id !== deleteTarget.id));
    setDeleteTarget(null);
    addToast('Registro excluído.', 'info');
  };

  return (
    <div className="space-y-6">
      <SeoHead title="Gerenciamento de Registros" />
      <h1 className={`text-2xl font-bold ${themeConfig.secondaryTextHeading}`}>Gerenciamento de Registros</h1>

      <form onSubmit={handleSave} className={`${themeConfig.surfaceBg} p-5 rounded-xl border ${themeConfig.secondaryBorder} flex flex-col sm:flex-row gap-3`}>
        <input required value={nameInput} onChange={e => setNameInput(e.target.value)} placeholder="Nome do registro" className={`flex-1 p-2 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`} />
        <input required value={ownerInput} onChange={e => setOwnerInput(e.target.value)} placeholder="Responsável" className={`flex-1 p-2 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`} />
        <Button type="submit" icon="fa-solid fa-plus">{editing ? 'Atualizar' : 'Adicionar'}</Button>
        {editing && <Button variant="outline" onClick={() => { setEditing(null); setNameInput(''); setOwnerInput(''); }}>Cancelar</Button>}
      </form>

      <ResponsiveTable
        columns={[
          { key: 'name', label: 'Nome' },
          { key: 'owner', label: 'Responsável' },
          { key: 'status', label: 'Status' },
        ]}
        data={records}
        renderActions={(row) => (
          <>
            <Button variant="outline" onClick={() => startEdit(row)} icon="fa-solid fa-pen">Editar</Button>
            <Button variant="danger" onClick={() => setDeleteTarget(row)} icon="fa-solid fa-trash">Excluir</Button>
          </>
        )}
      />

      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Confirmar Exclusão"
        message={`Deseja realmente remover "${deleteTarget?.name}"? Esta ação não pode ser desfeita.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export const SettingsPage = () => {
  const { addToast } = useToast();
  const { themeConfig } = useTheme();
  const [prefs, setPrefs] = useState({ darkMode: false, emailNotif: true, pushNotif: false, apiWebhook: 'https://api.exemplo.com/webhook' });

  return (
    <div className="max-w-3xl space-y-6">
      <SeoHead title="Configurações" />
      <h1 className={`text-2xl font-bold ${themeConfig.secondaryTextHeading}`}>Configurações da Aplicação</h1>

      <form onSubmit={(e) => { e.preventDefault(); addToast('Configurações salvas!'); }} className={`${themeConfig.surfaceBg} p-6 rounded-xl border ${themeConfig.secondaryBorder} space-y-6`}>
        <section className="space-y-3">
          <h2 className={`font-semibold ${themeConfig.secondaryTextDark} border-b ${themeConfig.secondaryBorder} pb-2`}>Preferências de Interface</h2>
          <Checkbox id="dark" label="Habilitar tema escuro automático" checked={prefs.darkMode} onChange={v => setPrefs({...prefs, darkMode: v})} />
        </section>

        <section className="space-y-3">
          <h2 className={`font-semibold ${themeConfig.secondaryTextDark} border-b ${themeConfig.secondaryBorder} pb-2`}>Notificações</h2>
          <div className="flex flex-col gap-2">
            <Checkbox id="emailN" label="Alertas por E-mail" checked={prefs.emailNotif} onChange={v => setPrefs({...prefs, emailNotif: v})} />
            <Checkbox id="pushN" label="Notificações Push no Navegador" checked={prefs.pushNotif} onChange={v => setPrefs({...prefs, pushNotif: v})} />
          </div>
        </section>

        <section className="space-y-3">
          <h2 className={`font-semibold ${themeConfig.secondaryTextDark} border-b ${themeConfig.secondaryBorder} pb-2`}>Integrações e Parâmetros</h2>
          <div>
            <label className={`block text-xs font-medium ${themeConfig.secondaryTextLight} mb-1`}>URL de Webhook</label>
            <input value={prefs.apiWebhook} onChange={e => setPrefs({...prefs, apiWebhook: e.target.value})} className={`w-full p-2.5 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm font-mono`} />
          </div>
        </section>

        <Button type="submit">Salvar Alterações</Button>
      </form>
    </div>
  );
};
