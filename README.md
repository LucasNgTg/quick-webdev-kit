# Manual de Uso — Hackathon Starter Kit (React + Vite)

Este manual documenta a arquitetura, os componentes e o fluxo de trabalho para adaptar rapidamente este repositório em uma plataforma web funcional durante um hackathon ou desenvolvimento acelerado.

---

## 1. Visão Geral e Arquitetura

O projeto foi estruturado sob o princípio de **Configuração Centralizada e Componentização Modular**. Em vez de editar estilos e textos institucionais espalhados por dezenas de telas, a maior parte da identidade visual, metadados de SEO e temas (claro/escuro) é controlada a partir de um único arquivo (`src/config/appConfig.js`).

### Estrutura de Diretórios

```text
hack-brasil-2026-vite-starter/
├── index.html                        # Documento base, fontes, Bootstrap 5 e FontAwesome 6
├── package.json                      # Dependências e scripts de execução (Vite)
├── tailwind.config.js                # Configuração de tema e safelist do Tailwind CSS
├── vite.config.js                    # Configuração do bundler Vite
└── src/
    ├── main.jsx                      # Ponto de entrada da aplicação React
    ├── index.css                     # Diretivas base do Tailwind CSS
    ├── App.jsx                       # Orquestrador de rotas, layouts e provedores de contexto
    ├── assets/                       # Arquivos estáticos (logotipos SVG, imagens)
    ├── config/
    │   └── appConfig.js              # Design System, temas (light/dark) e dados globais
    ├── components/
    │   ├── layout/                   # Estrutura macro (Header, Footer, Sidebar, SeoHead)
    │   ├── ui/                       # Blocos visuais atômicos (Button, Cards, Accordion, etc.)
    │   ├── functional/               # Componentes com lógica de dados (Table, Search, Pagination)
    │   └── ux/                       # Padrões de experiência (ThemeContext, Toast, ConfirmModal)
    └── pages/                        # 15 templates de telas prontos organizados por domínio
```

---

## 2. Como Montar sua Plataforma Web (Passo a Passo)

### Passo 1: Instalação e Execução Local
Certifique-se de ter o Node.js instalado. Na raiz do projeto, execute:

```bash
npm install
npm run dev
```

### Passo 2: Configurar a Identidade do Projeto (`src/config/appConfig.js`)
Abra `src/config/appConfig.js` e personalize os seguintes campos:
* **Identidade:** `projectName`, `tagline`, `description` e `footerCredit`.
* **Mídia:** `logoUrl` (pode apontar para uma URL externa ou para um arquivo importado de `src/assets/`) e `ogImage` (imagem exibida ao compartilhar links nas redes sociais).
* **Contato:** `contact.email`, `contact.phone` e `contact.address` (refletidos automaticamente nas páginas de Contato e Rodapé).
* **Temas (`themes.light` e `themes.dark`):** Ajuste as classes Tailwind de cor primária (`primary`, `primaryOutline`, `primaryText`), superfícies (`surfaceBg`, `secondaryBg`, `inputBg`) e a cor hexadecimal (`accentColorHex`) utilizada nos gráficos SVG.

> **Importante sobre Tailwind CSS:** Caso adicione novas classes de cores dinamicamente no `appConfig.js` que não existam em outros arquivos `.jsx`, inclua o padrão correspondente na propriedade `safelist` do arquivo `tailwind.config.js` para evitar que sejam removidas no build.

### Passo 3: Selecionar e Adaptar as Páginas (`src/pages/`)
O starter kit já conta com **15 telas prontas**. Escolha quais farão parte do escopo do seu MVP:
1. **Fluxo Público:** `LandingPage`, `DirectoryPage`, `SearchResultsPage`, `ItemDetailPage`, `FaqPage`, `HelpCenterPage`, `ContactPage` e `LegalPage` (Termos e Privacidade).
2. **Fluxo de Autenticação:** `RegisterPage`, `Login2FAPage` e `PasswordRecoveryPage`.
3. **Fluxo Logado (Admin/App):** `DashboardPage`, `CrudManagementPage` e `SettingsPage`.
4. **Resiliência:** `ErrorPage` (404, 500, 403 e Manutenção).

### Passo 4: Conectar ao Backend / API
Nos arquivos de página (`CatalogPages.jsx` e `AppPages.jsx`), os dados iniciais são simulados por arrays locais (ex.: `MOCK_ITEMS` e `records`). Para integrar com seu backend:
1. Substitua os estados iniciais por chamadas `fetch` ou `axios` dentro de um `useEffect`.
2. Utilize o hook `useToast()` para dar feedback visual imediato de sucesso ou erro nas requisições.
3. No `App.jsx`, conecte o estado de autenticação real para controlar o acesso às rotas administrativas (`adminPages`) e exibir o botão **Dashboard** no `Header`.

### Passo 5: Ajustar Menus de Navegação
* **Menu Público:** Edite o array `navLinks` dentro de `src/components/layout/Header.jsx` e os links de rodapé em `src/components/layout/Footer.jsx`.
* **Menu Administrativo:** Edite o array `menuItems` dentro de `src/components/layout/Sidebar.jsx`.

---

## 3. Catálogo Detalhado dos Arquivos

### 3.1. Configuração e Entrada
| Arquivo | Descrição e Responsabilidade |
| :--- | :--- |
| `index.html` | Template HTML principal. Carrega as meta tags iniciais, Bootstrap 5 (grid/utilitários) e FontAwesome 6 (ícones). |
| `src/main.jsx` | Inicializa a árvore React no elemento `#root` e importa `src/index.css`. |
| `src/App.jsx` | Gerencia o estado de navegação (`page`), alterna automaticamente entre o **Layout Público** (`Header` + conteúdo + `Footer`) e o **Layout Administrativo** (`Sidebar` + cabeçalho interno + área de trabalho), e envolve a aplicação nos provedores `ThemeProvider` e `ToastProvider`. |
| `src/config/appConfig.js` | Fonte única da verdade para textos globais, logotipo, dados de contato e tokens de tema (`light` e `dark`). |

---

### 3.2. Layout (`src/components/layout/`)
| Arquivo | Descrição e Props Principais |
| :--- | :--- |
| `SeoHead.jsx` | Componente sem renderização visual que atualiza dinamicamente o `<title>` da aba e as tags `<meta name="description">` e Open Graph (`og:title`, `og:description`, `og:image`). **Props:** `title`, `description`. |
| `Header.jsx` | Barra de navegação superior fixa (*sticky*) com logotipo, links de navegação, alternador de tema (claro/escuro), botões de acesso (`Entrar` / `Criar Conta` / `Dashboard`) e menu gaveta responsivo para mobile. **Props:** `onNavigate`, `isAuthenticated`. |
| `Footer.jsx` | Rodapé institucional com logotipo, descrição do projeto, colunas de navegação, links legais e os créditos *"Projeto desenvolvido para o Hack Brasil 2026"*. **Props:** `onNavigate`. |
| `Sidebar.jsx` | Menu lateral exclusivo da área logada. Fixo em telas grandes (`lg:static`) e retrátil com overlay escuro em dispositivos móveis. **Props:** `activePage`, `onNavigate`, `isOpen`, `onClose`. |

---

### 3.3. UI Components (`src/components/ui/`)
| Arquivo | Descrição e Props Principais |
| :--- | :--- |
| `Button.jsx` | Botão padronizado integrado ao `appConfig`. **Props:** `variant` (`'solid'`, `'outline'`, `'danger'`), `icon` (classe FontAwesome), `type`, `onClick`. |
| `Checkbox.jsx` | Caixa de seleção acessível com rótulo clicável. **Props:** `id`, `label`, `checked`, `onChange`, `required`. |
| `ProgressBar.jsx` | Barra de progresso horizontal com suporte a porcentagem determinada ou estado de carregamento contínuo. **Props:** `progress` (0–100), `label`, `indeterminate` (boolean). |
| `Accordion.jsx` | Lista expansível (sanfona) com controle de abertura exclusiva e animação de ícone. **Props:** `items` (array de `{ title, content }`). |
| `Cards.jsx` | Conjunto de 4 cards analíticos para dashboards (sem dependência de bibliotecas pesadas de gráficos):<br>• `StatCard`: Indicador numérico (KPI) com ícone e seta de tendência.<br>• `LineChartCard`: Gráfico de linhas em SVG responsivo.<br>• `BarChartCard`: Gráfico de colunas verticais proporcional.<br>• `PieChartCard`: Gráfico de setores gerado via `conic-gradient` com legenda. |

---

### 3.4. Functional Components (`src/components/functional/`)
| Arquivo | Descrição e Props Principais |
| :--- | :--- |
| `SearchBar.jsx` | Campo de busca semântico (`role="search"`) com ícone de lupa integrado e prevenção de reload no submit. **Props:** `value`, `onChange`, `placeholder`, `onSubmit`. |
| `Pagination.jsx` | Barra de paginação numerada com botões *Anterior* e *Próxima* e indicador de página atual. **Props:** `currentPage`, `totalPages`, `onPageChange`. |
| `ResponsiveTable.jsx` | Tabela de dados com rolagem horizontal automática (`overflow-x-auto`) em viewports estreitos, suporte a renderização customizada de células e coluna de ações. **Props:** `columns` (`[{ key, label, render? }]`), `data`, `renderActions`. |

---

### 3.5. UX Patterns (`src/components/ux/`)
| Arquivo | Descrição e Como Usar |
| :--- | :--- |
| `ThemeContext.jsx` | Provedor de contexto que gerencia o modo atual (`light` ou `dark`), persiste a escolha no `localStorage` e expõe `{ theme, themeConfig, toggleTheme }` via hook `useTheme()`. |
| `ToastContext.jsx` | Sistema global de notificações flutuantes (canto inferior direito) com autodestruição após 3,5 segundos. Exponibiliza `addToast(message, type)` (`'success'`, `'error'`, `'info'`) via hook `useToast()`. |
| `ConfirmModal.jsx` | Diálogo modal acessível (`role="dialog"`) para confirmação de ações destrutivas (ex.: exclusão de registros). **Props:** `isOpen`, `title`, `message`, `onConfirm`, `onCancel`, `confirmText`. |

---

### 3.6. Pages (`src/pages/`)
| Arquivo | Telas Incluídas |
| :--- | :--- |
| `AuthPages.jsx` | • `RegisterPage`: Formulário completo (nome, e-mail, celular, senha, confirmação e aceite de termos).<br>• `Login2FAPage`: Fluxo em duas etapas (credenciais + validação de código 2FA de 6 dígitos).<br>• `PasswordRecoveryPage`: Solicitação de redefinição de senha por e-mail. |
| `PublicPages.jsx` | • `LandingPage`: Hero section com chamada para ação e grid de diferenciais.<br>• `LegalPage`: Template dinâmico para **Termos de Uso** (`type="terms"`) e **Política de Privacidade** (`type="privacy"`).<br>• `FaqPage`: Página de perguntas frequentes utilizando o componente `Accordion`.<br>• `ContactPage`: Canais institucionais (e-mail, telefone, endereço) + formulário de contato.<br>• `HelpCenterPage`: Hub de suporte dividido em *Documentação*, *Tutoriais*, *Artigos* e *Guias de Utilização*. |
| `CatalogPages.jsx` | • `DirectoryPage`: Vitrine de conteúdos/produtos com filtro rápido por categorias.<br>• `SearchResultsPage`: Listagem com barra lateral de filtros, `SearchBar` e `Pagination`.<br>• `ItemDetailPage`: Visualização completa de um item selecionado, botões de ação e seção de itens relacionados. |
| `AppPages.jsx` | • `DashboardPage`: Painel gerencial combinando `ProgressBar`, `StatCard` e os três tipos de gráficos (`LineChartCard`, `BarChartCard`, `PieChartCard`).<br>• `CrudManagementPage`: Tela completa de Create, Read, Update e Delete integrada com `ResponsiveTable`, `ConfirmModal` e `useToast`.<br>• `SettingsPage`: Formulário organizado por seções (*Interface*, *Notificações* e *Integrações/Webhooks*). |
| `ErrorPages.jsx` | • `ErrorPage`: Tela única parametrizável pela prop `code` para exibir **404** (Não encontrada), **500** (Erro interno), **403** (Acesso negado) ou **maintenance** (Sistema em manutenção). |

