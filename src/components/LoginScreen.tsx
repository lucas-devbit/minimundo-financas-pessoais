/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import IFLogo from './IFLogo';

interface LoginScreenProps {
  onLoginSuccess: (email: string, name: string) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [email, setEmail] = useState('joaolucas@financaspessoal.com.br');
  const [password, setPassword] = useState('senha123');
  const [name, setName] = useState('João Lucas');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberEmail, setRememberEmail] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Por favor, informe seu e-mail.');
      return;
    }
    if (!password.trim() || password.length < 4) {
      setError('A senha deve possuir pelo menos 4 caracteres.');
      return;
    }

    // Determine name based on email prefix or custom state
    let displayName = name;
    if (email.includes('wenderson')) {
      displayName = 'Wenderson Kayky';
    } else if (email === 'joaolucas@financaspessoal.com.br') {
      displayName = 'João Lucas';
    } else if (email.includes('joao') || email.includes('lucas')) {
      displayName = 'João Lucas';
    } else {
      displayName = name || email.split('@')[0];
    }

    setError('');
    onLoginSuccess(email, displayName);
  };

  return (
    <div id="login-container" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-slate-950 font-sans">
      {/* BACKGROUND COM CORES INSTITUCIONAIS DO IF (Verde e Vermelho) E BACKDROP-BLUR */}
      <div className="absolute inset-0 z-0 flex items-center justify-around pointer-events-none">
        {/* Blobs coloridos de fundo */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-[#00913f] opacity-35 filter blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-[#e21a22] opacity-25 filter blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-2/3 w-72 h-72 rounded-full bg-[#00913f] opacity-20 filter blur-[90px] animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      {/* Grid decorativo */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

      {/* COMPONENTE CENTRAL: CARD GLASSMORPHISM */}
      <div className="relative z-10 w-full max-w-md mx-4 p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl transition-all duration-300 hover:shadow-green-500/10">
        <div className="flex flex-col items-center">
          
          {/* LOGOTIPO DO IF */}
          <div className="mb-6">
            <IFLogo size="md" theme="dark" />
          </div>

          <div className="w-full text-center mb-6">
            <h2 className="text-xl font-bold text-white tracking-tight">
              Gerenciador Financeiro Pessoal
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Protótipo Acadêmico — IF (Pessoa Física)
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            {error && (
              <div className="p-2.5 rounded bg-red-900/40 border border-red-500/40 text-red-200 text-xs text-center font-medium">
                {error}
              </div>
            )}

            {/* Nome do Usuário */}
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider">
                Nome Completo
              </label>
              <input
                id="input-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Insira seu nome"
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Campo E-mail */}
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider">
                Endereço de E-mail
              </label>
              <input
                id="input-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@dominio.com"
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                required
              />
            </div>

            {/* Campo Senha */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider">
                  Senha Secreta
                </label>
                <span className="text-[10px] text-green-400 font-mono">BCrypt Ativo</span>
              </div>
              <div className="relative">
                <input
                  id="input-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-4 pr-12 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title={showPassword ? "Esconder Senha" : "Mostrar Senha"}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Opções Adicionais: Checkbox */}
            <div className="flex items-center pt-1">
              <input
                id="checkbox-lembrar"
                type="checkbox"
                checked={rememberEmail}
                onChange={(e) => setRememberEmail(e.target.checked)}
                className="w-4 h-4 rounded text-green-600 bg-white/5 border-white/10 focus:ring-green-500 focus:ring-offset-slate-900 focus:ring-2"
              />
              <label htmlFor="checkbox-lembrar" className="ml-2 text-xs text-slate-300 cursor-pointer select-none">
                Lembrar meu e-mail
              </label>
            </div>

            {/* BOTÃO DE AÇÃO COM FORTE DESTAQUE VISUAL */}
            <button
              id="btn-entrar"
              type="submit"
              className="w-full mt-2 py-3 rounded-lg bg-gradient-to-r from-green-600 to-[#00913f] hover:from-green-500 hover:to-green-600 text-white font-bold text-sm tracking-wide shadow-lg shadow-green-900/30 active:scale-[0.98] transition-all focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-900 cursor-pointer"
            >
              Entrar no Sistema
            </button>
          </form>

          {/* Rodapé Acadêmico */}
          <div className="mt-6 pt-4 border-t border-white/10 w-full text-center">
            <p className="text-[10px] text-slate-400 font-mono leading-relaxed">
              Análise e Desenvolvimento de Sistemas<br />
              Java 21 • Spring Boot 3 • JPA/Hibernate
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
