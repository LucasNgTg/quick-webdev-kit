import React, { useState } from "react";
import { SeoHead } from "../components/layout/SeoHead";
import { Button } from "../components/ui/Button";
import { Checkbox } from "../components/ui/Checkbox";
import { useToast } from "../components/ux/ToastContext";
import { useTheme } from "../components/ux/ThemeContext";
import { APP_CONFIG } from "../config/appConfig";

export const RegisterPage = ({ onNavigate }) => {
  const { addToast } = useToast();
  const { themeConfig } = useTheme();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    terms: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm)
      return addToast("As senhas não coincidem.", "error");
    addToast("Cadastro realizado com sucesso!");
    onNavigate("login");
  };

  return (
    <main className="min-h-[80vh] flex items-center justify-center p-4">
      <SeoHead title="Criar Conta" />
      <section
        className={`${themeConfig.surfaceBg} p-8 rounded-2xl border ${themeConfig.secondaryBorder} shadow-sm max-w-md w-full`}
      >
        <img
          src={APP_CONFIG.logoUrl}
          alt={APP_CONFIG.projectName}
          className="h-8 mx-auto mb-6"
        />
        <h1
          className={`text-2xl font-bold text-center ${themeConfig.secondaryTextHeading} mb-6`}
        >
          Criar sua conta
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            placeholder="Nome completo"
            className={`w-full p-2.5 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            required
            type="email"
            placeholder="E-mail"
            className={`w-full p-2.5 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            required
            type="tel"
            placeholder="Celular (ex: 11 99999-9999)"
            className={`w-full p-2.5 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <input
            required
            type="password"
            placeholder="Senha"
            className={`w-full p-2.5 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <input
            required
            type="password"
            placeholder="Confirmação de senha"
            className={`w-full p-2.5 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`}
            onChange={(e) => setForm({ ...form, confirm: e.target.value })}
          />
          <Checkbox
            id="terms"
            required
            checked={form.terms}
            onChange={(val) => setForm({ ...form, terms: val })}
            label={
              <span>
                Li e aceito os{" "}
                <button
                  type="button"
                  onClick={() => onNavigate("terms")}
                  className={`${themeConfig.primaryText} underline`}
                >
                  Termos de Uso
                </button>
              </span>
            }
          />
          <Button type="submit" className="w-full py-2.5">
            Cadastrar
          </Button>
        </form>
        <p className={`text-center text-sm ${themeConfig.secondaryTextLight} mt-4`}>
          Já possui conta?{" "}
          <button
            onClick={() => onNavigate("login")}
            className={`${themeConfig.primaryText} font-medium hover:underline`}
          >
            Fazer Login
          </button>
        </p>
      </section>
    </main>
  );
};

export const Login2FAPage = ({ onNavigate }) => {
  const { addToast } = useToast();
  const { themeConfig } = useTheme();
  const [step, setStep] = useState(1);
  const [code, setCode] = useState("");

  const handleCredentials = (e) => {
    e.preventDefault();
    addToast("Código 2FA enviado para seu e-mail/SMS.", "info");
    setStep(2);
  };

  const handleVerify2FA = (e) => {
    e.preventDefault();
    addToast("Autenticação concluída!");
    onNavigate("dashboard");
  };

  return (
    <main className="min-h-[80vh] flex items-center justify-center p-4">
      <SeoHead title="Login" />
      <section
        className={`${themeConfig.surfaceBg} p-8 rounded-2xl border ${themeConfig.secondaryBorder} shadow-sm max-w-md w-full`}
      >
        <img
          src={APP_CONFIG.logoUrl}
          alt={APP_CONFIG.projectName}
          className="h-8 mx-auto mb-6"
        />
        {step === 1 ? (
          <form onSubmit={handleCredentials} className="space-y-4">
            <h1
              className={`text-2xl font-bold text-center ${themeConfig.secondaryTextHeading}`}
            >
              Entrar
            </h1>
            <input
              required
              type="email"
              placeholder="Seu e-mail"
              className={`w-full p-2.5 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`}
            />
            <input
              required
              type="password"
              placeholder="Sua senha"
              className={`w-full p-2.5 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`}
            />
            <div className="text-right">
              <button
                type="button"
                onClick={() => onNavigate("recovery")}
                className={`text-xs ${themeConfig.primaryText} hover:underline`}
              >
                Esqueceu a senha?
              </button>
            </div>
            <Button type="submit" className="w-full py-2.5">
              Continuar
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerify2FA} className="space-y-4 text-center">
            <div
              className={`w-12 h-12 ${themeConfig.primaryBgLight} ${themeConfig.primaryText} rounded-full flex items-center justify-center mx-auto`}
            >
              <i className="fa-solid fa-shield-halved text-xl"></i>
            </div>
            <h1 className={`text-xl font-bold ${themeConfig.secondaryTextHeading}`}>
              Verificação em 2 Etapas
            </h1>
            <p className={`text-sm ${themeConfig.secondaryTextLight}`}>
              Insira o código de 6 dígitos enviado para seu dispositivo.
            </p>
            <input
              required
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="000000"
              className={`w-full p-3 border ${themeConfig.secondaryBorder} rounded-lg text-center tracking-[0.5em] font-mono text-lg`}
            />
            <Button type="submit" className="w-full py-2.5">
              Validar Acesso
            </Button>
            <button
              type="button"
              onClick={() => setStep(1)}
              className={`text-xs ${themeConfig.secondaryTextLight}`}
            >
              Voltar
            </button>
          </form>
        )}
      </section>
    </main>
  );
};

export const PasswordRecoveryPage = ({ onNavigate }) => {
  const { addToast } = useToast();
  const { themeConfig } = useTheme();
  return (
    <main className="min-h-[80vh] flex items-center justify-center p-4">
      <SeoHead title="Recuperar Senha" />
      <section
        className={`${themeConfig.surfaceBg} p-8 rounded-2xl border ${themeConfig.secondaryBorder} shadow-sm max-w-md w-full`}
      >
        <h1 className={`text-2xl font-bold ${themeConfig.secondaryTextHeading} mb-2`}>
          Recuperar Senha
        </h1>
        <p className={`text-sm ${themeConfig.secondaryTextLight} mb-6`}>
          Informe seu e-mail para receber o link de redefinição.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addToast("Link de recuperação enviado!");
            onNavigate("login");
          }}
          className="space-y-4"
        >
          <input
            required
            type="email"
            placeholder="E-mail cadastrado"
            className={`w-full p-2.5 border ${themeConfig.secondaryBorder} ${themeConfig.inputBg} rounded-lg text-sm`}
          />
          <Button type="submit" className="w-full py-2.5">
            Enviar Instruções
          </Button>
        </form>
      </section>
    </main>
  );
};
