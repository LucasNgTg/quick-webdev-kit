import React, { useState, useEffect } from 'react';
import { SeoHead } from '../components/layout/SeoHead';
import { SearchBar } from '../components/functional/SearchBar';
import { Pagination } from '../components/functional/Pagination';
import { Button } from '../components/ui/Button';
import { useTheme } from '../components/ux/ThemeContext';

const MOCK_ITEMS = [
  { id: 1, title: 'Solução Alpha', category: 'Automação', price: 'R$ 99/mês', desc: 'Automação inteligente de processos operacionais.' },
  { id: 2, title: 'Módulo Analytics', category: 'Dados', price: 'R$ 149/mês', desc: 'Painéis preditivos e exportação de relatórios.' },
  { id: 3, title: 'Conector API Cloud', category: 'Integração', price: 'Grátis', desc: 'Integração nativa com sistemas legados e ERPs.' },
  { id: 4, title: 'Assistente IA', category: 'Automação', price: 'R$ 199/mês', desc: 'Atendimento automatizado com linguagem natural.' },
];

export const DirectoryPage = ({ onSelectItem }) => {
  const { themeConfig } = useTheme();
  const [selectedCat, setSelectedCat] = useState('Todas');
  const categories = ['Todas', 'Automação', 'Dados', 'Integração'];
  const filtered = selectedCat === 'Todas' ? MOCK_ITEMS : MOCK_ITEMS.filter(i => i.category === selectedCat);

  return (
    <main className="container mx-auto px-4 py-10">
      <SeoHead title="Diretório" />
      <h1 className={`text-3xl font-bold ${themeConfig.secondaryTextHeading} mb-6`}>Diretório por Categorias</h1>
      
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              selectedCat === cat ? `${themeConfig.primary} border-transparent` : `${themeConfig.surfaceBg} border ${themeConfig.secondaryBorder} ${themeConfig.secondaryText}`
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
        {filtered.map(item => (
          <article key={item.id} className={`${themeConfig.surfaceBg} p-5 rounded-xl border ${themeConfig.secondaryBorder} flex flex-col justify-between`}>
            <div>
              <span className={`text-xs font-semibold ${themeConfig.primaryText} ${themeConfig.primaryBgLight} px-2.5 py-1 rounded`}>{item.category}</span>
              <h2 className={`text-lg font-bold ${themeConfig.secondaryTextHeading} mt-3`}>{item.title}</h2>
              <p className={`text-sm ${themeConfig.secondaryText} mt-1`}>{item.desc}</p>
            </div>
            <div className={`mt-6 pt-4 border-t ${themeConfig.secondaryBorder} flex items-center justify-between`}>
              <span className={`font-bold ${themeConfig.secondaryTextDark} text-sm`}>{item.price}</span>
              <Button variant="outline" onClick={() => onSelectItem(item)}>Detalhes</Button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export const SearchResultsPage = ({ onSelectItem }) => {
  const { themeConfig } = useTheme();
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [page, setPage] = useState(1);

  const ITEMS_PER_PAGE = 5; // Altere conforme a quantidade desejada por página

  const results = MOCK_ITEMS.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) &&
    (categoryFilter === '' || item.category === categoryFilter)
  );

  // Calcula o total de páginas dinamicamente (mínimo de 1 página)
  const totalPages = Math.max(1, Math.ceil(results.length / ITEMS_PER_PAGE));

  // Volta para a página 1 sempre que os filtros ou o termo de busca mudarem
  useEffect(() => {
    setPage(1);
  }, [query, categoryFilter]);

  // Fatia os resultados apenas para a página atual
  const paginatedResults = results.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <main className="container mx-auto px-4 py-10">
      <SeoHead title="Resultados de Busca" />
      <h1 className={`text-2xl font-bold ${themeConfig.secondaryTextHeading} mb-6`}>
        Resultados de Busca ({results.length})
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filtros */}
        <aside className={`${themeConfig.surfaceBg} p-5 rounded-xl border ${themeConfig.secondaryBorder} h-fit space-y-4`}>
          <h2 className={`font-semibold ${themeConfig.secondaryTextDark}`}>Filtros</h2>
          <div>
            <label className={`block text-xs font-medium ${themeConfig.secondaryTextLight} mb-1`}>Categoria</label>
            <select 
              value={categoryFilter} 
              onChange={(e) => setCategoryFilter(e.target.value)}
              className={`w-full p-2 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`}
            >
              <option value="">Todas</option>
              <option value="Automação">Automação</option>
              <option value="Dados">Dados</option>
              <option value="Integração">Integração</option>
            </select>
          </div>
          <Button variant="outline" className="w-full" onClick={() => { setQuery(''); setCategoryFilter(''); }}>
            Limpar Filtros
          </Button>
        </aside>

        {/* Lista + Paginação */}
        <section className="lg:col-span-3 space-y-4">
          <SearchBar value={query} onChange={setQuery} placeholder="Pesquisar por palavra-chave..." />
          
          {paginatedResults.length === 0 ? (
            <div className={`${themeConfig.surfaceBg} p-8 rounded-xl border ${themeConfig.secondaryBorder} text-center ${themeConfig.secondaryTextLight}`}>
              Nenhum resultado encontrado para os filtros selecionados.
            </div>
          ) : (
            <div className="space-y-3">
              {paginatedResults.map(item => (
                <article key={item.id} className={`${themeConfig.surfaceBg} p-5 rounded-xl border ${themeConfig.secondaryBorder} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
                  <div>
                    <span className={`text-xs ${themeConfig.primaryText} font-semibold`}>{item.category}</span>
                    <h3 className={`text-lg font-bold ${themeConfig.secondaryTextHeading}`}>{item.title}</h3>
                    <p className={`text-sm ${themeConfig.secondaryText}`}>{item.desc}</p>
                  </div>
                  <Button onClick={() => onSelectItem(item)}>Acessar</Button>
                </article>
              ))}
            </div>
          )}

          {/* Exibe a paginação somente se houver mais de 1 página */}
          {totalPages > 1 && (
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          )}
        </section>
      </div>
    </main>
  );
};

export const ItemDetailPage = ({ item = MOCK_ITEMS[0], onBack, onSelectItem }) => {
  const { themeConfig } = useTheme();
  const current = item || MOCK_ITEMS[0];
  return (
    <main className="container mx-auto px-4 py-10 max-w-4xl">
      <SeoHead title={current.title} />
      <button onClick={onBack} className={`text-sm ${themeConfig.secondaryText} ${themeConfig.primaryHoverText} mb-6 inline-flex items-center gap-2`}>
        <i className="fa-solid fa-arrow-left"></i> Voltar
      </button>

      <article className={`${themeConfig.surfaceBg} p-8 rounded-2xl border ${themeConfig.secondaryBorder} shadow-sm mb-10`}>
        <span className={`text-xs font-semibold ${themeConfig.primaryBgLight} ${themeConfig.primaryText} px-3 py-1 rounded-full`}>{current.category}</span>
        <h1 className={`text-3xl font-bold ${themeConfig.secondaryTextHeading} mt-4 mb-2`}>{current.title}</h1>
        <p className={`text-xl font-semibold ${themeConfig.primaryText} mb-4`}>{current.price}</p>
        <p className={`${themeConfig.secondaryText} leading-relaxed mb-6`}>{current.desc} Este módulo inclui suporte técnico completo, logs auditáveis e integração via REST API.</p>
        
        <div className="flex flex-wrap gap-3">
          <Button icon="fa-solid fa-check">Contratar / Ativar</Button>
          <Button variant="outline" icon="fa-solid fa-share-nodes">Compartilhar</Button>
        </div>
      </article>

      <section>
        <h2 className={`text-lg font-bold ${themeConfig.secondaryTextHeading} mb-4`}>Conteúdos Relacionados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MOCK_ITEMS.filter(i => i.id !== current.id).slice(0, 2).map(rel => (
            <div key={rel.id} onClick={() => onSelectItem(rel)} className={`${themeConfig.surfaceBg} p-4 rounded-xl border ${themeConfig.secondaryBorder} cursor-pointer ${themeConfig.primaryHoverBorder} transition`}>
              <h3 className={`font-bold ${themeConfig.secondaryTextDark}`}>{rel.title}</h3>
              <p className={`text-xs ${themeConfig.secondaryTextLight} mt-1`}>{rel.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
