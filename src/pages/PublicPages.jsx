import React from "react";
import { APP_CONFIG } from "../config/appConfig";
import { SeoHead } from "../components/layout/SeoHead";
import { Button } from "../components/ui/Button";
import { Accordion } from "../components/ui/Accordion";
import { useToast } from "../components/ux/ToastContext";
import { useTheme } from "../components/ux/ThemeContext.jsx";

export const LandingPage = ({ onNavigate }) => {
  const { themeConfig } = useTheme();

  return (
    <main>
      <SeoHead title="Início" />
      <section className={`${themeConfig.surfaceBg} border-b ${themeConfig.secondaryBorder} py-16 md:py-24`} >
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <span className={`inline-block px-3 py-1 rounded-full ${themeConfig.primaryBgLight} ${themeConfig.primaryText} text-xs font-semibold mb-4`} >
            {APP_CONFIG.footerCredit}
          </span>
          <h1 className={`text-4xl md:text-5xl font-extrabold ${themeConfig.secondaryTextHeading} tracking-tight mb-6`} >
            {APP_CONFIG.tagline}
          </h1>
          <p className={`text-lg ${themeConfig.secondaryText} mb-8`}>
            {APP_CONFIG.description}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button onClick={() => onNavigate("register")} className="px-6 py-3 text-base" >
              Começar Agora
            </Button>
            <Button variant="outline" onClick={() => onNavigate("directory")} className="px-6 py-3 text-base" >
              Explorar Soluções
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: "fa-solid fa-bolt",
              title: "Alta Performance",
              desc: "Arquitetura otimizada para respostas instantâneas em qualquer dispositivo.",
            },
            {
              icon: "fa-solid fa-lock",
              title: "Segurança Integrada",
              desc: "Autenticação em duas etapas e proteção completa de dados.",
            },
            {
              icon: "fa-solid fa-chart-line",
              title: "Métricas em Tempo Real",
              desc: "Acompanhe indicadores estratégicos em um painel intuitivo.",
            },
          ].map((feat, i) => (
            <article key={i} className={`${themeConfig.surfaceBg} p-6 rounded-xl border ${themeConfig.secondaryBorder}`}>
              <div className={`w-12 h-12 rounded-lg ${themeConfig.primaryBgLight} ${themeConfig.primaryText} flex items-center justify-center mb-4`} >
                <i className={`${feat.icon} text-xl`}></i>
              </div>
              <h2 className={`text-lg font-bold ${themeConfig.secondaryTextHeading} mb-2`} >
                {feat.title}
              </h2>
              <p className={`text-sm ${themeConfig.secondaryText}`}>{feat.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export const LegalPage = ({ type = "terms" }) => {
  const { themeConfig } = useTheme();
  const isTerms = type === "terms";
  const title = isTerms ? "Termos de Uso" : "Política de Privacidade";

  return (
    <main className="container mx-auto px-4 py-12 max-w-3xl">
      <SeoHead title={title} />
      <article className={`${themeConfig.surfaceBg} p-8 rounded-2xl border ${themeConfig.secondaryBorder} space-y-6`}>
        <h1 className={`text-3xl font-bold ${themeConfig.secondaryTextHeading}`}>
          {title}
        </h1>
        <p className={`text-xs ${themeConfig.secondaryTextLight}`}>
          Última atualização: 2026 — {APP_CONFIG.projectName}
        </p>
        <section
          className={`space-y-3 text-sm ${themeConfig.secondaryText} leading-relaxed`}
        >
          <h2 className={`text-lg font-semibold ${themeConfig.secondaryTextDark}`}>
            1. Aceitação e Escopo
          </h2>
          <p>
            Ao acessar e utilizar a plataforma <strong>{APP_CONFIG.projectName}</strong>,
            você concorda integralmente com as diretrizes estabelecidas neste documento.
          </p>
          <h2 className={`text-lg font-semibold ${themeConfig.secondaryTextDark}`}>
            2. Uso de Dados e Privacidade
          </h2>
          <p>
            O <strong>{APP_CONFIG.projectName}</strong> coleta apenas informações
            estritamente necessárias para a operação dos serviços, em conformidade com a
            LGPD.
          </p>
        </section>
      </article>
    </main>
  );
};

export const FaqPage = () => {
  const { themeConfig } = useTheme();

  const faqs = [
    {
      title: `Como funciona o ${APP_CONFIG.projectName}?`,
      content:
        "Nossa plataforma centraliza fluxos de trabalho, análises e gestão em uma interface responsiva.",
    },
    {
      title: "O acesso é gratuito?",
      content:
        "Sim, durante o período de avaliação e demonstração do hackathon todas as funcionalidades estão liberadas.",
    },
    {
      title: "Como ativar a autenticação em 2 fatores?",
      content:
        "Acesse o menu Configurações > Segurança e habilite a verificação por código.",
    },
  ];

  return (
    <main className="container mx-auto px-4 py-12 max-w-3xl">
      <SeoHead title="Perguntas Frequentes" />
      <h1 className={`text-3xl font-bold ${themeConfig.secondaryTextHeading} mb-2`}>
        Perguntas Frequentes (FAQ)
      </h1>
      <p className={`${themeConfig.secondaryTextLight} mb-8`}>
        Respostas rápidas sobre o {APP_CONFIG.projectName}.
      </p>
      <Accordion items={faqs} />
    </main>
  );
};

export const ContactPage = () => {
  const { themeConfig } = useTheme();

  const { addToast } = useToast();
  return (
    <main className="container mx-auto px-4 py-12 max-w-5xl">
      <SeoHead title="Contato" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="space-y-6">
          <h1 className={`text-3xl font-bold ${themeConfig.secondaryTextHeading}`}>
            Entre em Contato
          </h1>
          <p className={`text-sm ${themeConfig.secondaryText}`}>
            Fale com a equipe do {APP_CONFIG.projectName} pelos canais oficiais abaixo.
          </p>
          <div className={`space-y-4 text-sm ${themeConfig.secondaryText}`}>
            <div className="flex items-center gap-3">
              <i className={`fa-solid fa-envelope ${themeConfig.primaryText}`}></i>{" "}
              {APP_CONFIG.contact.email}
            </div>
            <div className="flex items-center gap-3">
              <i className={`fa-solid fa-phone ${themeConfig.primaryText}`}></i>{" "}
              {APP_CONFIG.contact.phone}
            </div>
            <div className="flex items-center gap-3">
              <i className={`fa-solid fa-location-dot ${themeConfig.primaryText}`}></i>{" "}
              {APP_CONFIG.contact.address}
            </div>
          </div>
        </section>

        <form onSubmit={(e) => { e.preventDefault(); addToast("Mensagem enviada com sucesso!"); }} className={`${themeConfig.surfaceBg} p-6 rounded-xl border ${themeConfig.secondaryBorder} space-y-4`}>
          <input
            required
            placeholder="Seu nome"
            className={`w-full p-2.5 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`}
          />
          <input
            required
            type="email"
            placeholder="Seu e-mail"
            className={`w-full p-2.5 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`}
          />
          <textarea
            required
            rows="4"
            placeholder="Como podemos ajudar?"
            className={`w-full p-2.5 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`}
          ></textarea>
          <Button type="submit" className="w-full">
            Enviar Mensagem
          </Button>
        </form>
      </div>
    </main>
  );
};

export const HelpCenterPage = () => {
  const { themeConfig } = useTheme();

  const sections = [
    {
      icon: "fa-solid fa-book",
      title: "Documentação",
      desc: "Referência técnica, arquitetura e endpoints da API.",
    },
    {
      icon: "fa-solid fa-circle-play",
      title: "Tutoriais",
      desc: "Passo a passo em vídeo para configurar sua conta.",
    },
    {
      icon: "fa-solid fa-newspaper",
      title: "Artigos",
      desc: "Boas práticas e estudos de caso do setor.",
    },
    {
      icon: "fa-solid fa-compass",
      title: "Guias de Utilização",
      desc: "Manuais rápidos para extrair o máximo da plataforma.",
    },
  ];

  return (
    <main className="container mx-auto px-4 py-12 max-w-5xl">
      <SeoHead title="Central de Ajuda" />
      <h1
        className={`text-3xl font-bold ${themeConfig.secondaryTextHeading} text-center mb-2`}
      >
        Central de Ajuda
      </h1>
      <p className={`${themeConfig.secondaryTextLight} text-center mb-10`}>
        Explore materiais de apoio do {APP_CONFIG.projectName}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {sections.map((sec, i) => (
          <article key={i} className={`${themeConfig.surfaceBg} p-6 rounded-xl border ${themeConfig.secondaryBorder} hover:${themeConfig.primaryBorder} transition cursor-pointer`}>
            <i className={`${sec.icon} text-2xl ${themeConfig.primaryText} mb-3`}></i>
            <h2 className={`text-lg font-bold ${themeConfig.secondaryTextHeading} mb-1`}>
              {sec.title}
            </h2>
            <p className={`text-sm ${themeConfig.secondaryText}`}>{sec.desc}</p>
          </article>
        ))}
      </div>
    </main>
  );
};
