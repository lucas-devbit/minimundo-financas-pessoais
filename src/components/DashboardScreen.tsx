/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  AlertTriangle, 
  CheckCircle, 
  Calendar, 
  CreditCard, 
  BarChart3, 
  PieChart as PieIcon, 
  LogOut, 
  User, 
  Briefcase, 
  Settings, 
  HelpCircle,
  PiggyBank,
  ChevronRight,
  Sparkles,
  FileText
} from 'lucide-react';
import { Receita, Despesa, Meta, Assinatura, Relatorio, Alerta } from '../types';
import IFLogo from './IFLogo';
import JavaCompanionScreen from './JavaCompanionScreen';

interface DashboardScreenProps {
  userEmail: string;
  userName: string;
  onLogout: () => void;
}

export default function DashboardScreen({ userEmail, userName, onLogout }: DashboardScreenProps) {
  // Navigation
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeView, setActiveView] = useState<'dashboard' | 'transacoes' | 'metas' | 'assinaturas' | 'relatorios' | 'javaLab'>('dashboard');

  // Personal Finance State
  const [receitas, setReceitas] = useState<Receita[]>([
    { id_receitas: 1, valor: 2500, data: '2026-07-01', fonte: 'Salário de Estágio', id_usuario: 1 },
    { id_receitas: 2, valor: 700, data: '2026-07-05', fonte: 'Bolsa de Pesquisa IF', id_usuario: 1 },
    { id_receitas: 3, valor: 350, data: '2026-07-12', fonte: 'Freelance Design', id_usuario: 1 }
  ]);

  const [despesas, setDespesas] = useState<Despesa[]>([
    { id_despesas: 1, valor: 850, data: '2026-07-02', id_usuario: 1, categoria: 'Moradia', tipo_despesa: 'Fixa' },
    { id_despesas: 2, valor: 120, data: '2026-07-03', id_usuario: 1, categoria: 'Contas', tipo_despesa: 'Fixa' },
    { id_despesas: 3, valor: 150, data: '2026-07-04', id_usuario: 1, categoria: 'Energia', tipo_despesa: 'Fixa' },
    { id_despesas: 4, valor: 450, data: '2026-07-06', id_usuario: 1, categoria: 'Alimentação', tipo_despesa: 'Variável' },
    { id_despesas: 5, valor: 180, data: '2026-07-10', id_usuario: 1, categoria: 'Lazer', tipo_despesa: 'Variável' },
    { id_despesas: 6, valor: 200, data: '2026-07-14', id_usuario: 1, categoria: 'Transporte', tipo_despesa: 'Variável' }
  ]);

  const [metas, setMetas] = useState<Meta[]>([
    { id_metas: 1, titulo_meta: 'Comprar Impressora 3D', valor_objetivo: 1800, valor_atual: 600, prazo: '2026-12-31', id_usuario: 1 },
    { id_metas: 2, titulo_meta: 'Notebook para Desenvolvimento', valor_objetivo: 4500, valor_atual: 2200, prazo: '2026-11-30', id_usuario: 1 }
  ]);

  const [reservaEmergencia, setReservaEmergencia] = useState(1500);

  const [assinaturas, setAssinaturas] = useState<Assinatura[]>([
    { id_assinaturas: 1, assinatura: 'Netflix Premium', cartao_vinculo: 'Cartão Visa Final 4421', fechamento_fatura: '2026-07-25', valor_assinatura: 55.90, id_usuario: 1 },
    { id_assinaturas: 2, assinatura: 'Spotify Estudantil', cartao_vinculo: 'Cartão Master Final 8841', fechamento_fatura: '2026-07-28', valor_assinatura: 21.90, id_usuario: 1 },
    { id_assinaturas: 3, assinatura: 'GitHub Copilot', cartao_vinculo: 'Cartão Visa Final 4421', fechamento_fatura: '2026-07-22', valor_assinatura: 50.00, id_usuario: 1 }
  ]);

  const [tetoGastoVariavel, setTetoGastoVariavel] = useState(1000); // User-defined budget limit for variable expenses
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalType, setModalType] = useState<'receita' | 'despesa'>('receita');

  // Add Form States
  const [newVal, setNewVal] = useState('');
  const [newDate, setNewDate] = useState('2026-07-20');
  const [newFonte, setNewFonte] = useState('Bolsa Extra');
  const [newCategoria, setNewCategoria] = useState('Alimentação');
  const [newTipoDespesa, setNewTipoDespesa] = useState<'Fixa' | 'Variável'>('Variável');

  // Math totals
  const totalReceitas = receitas.reduce((sum, r) => sum + r.valor, 0);
  const despesasFixas = despesas.filter(d => d.tipo_despesa === 'Fixa').reduce((sum, d) => sum + d.valor, 0);
  const despesasVariaveis = despesas.filter(d => d.tipo_despesa === 'Variável').reduce((sum, d) => sum + d.valor, 0);
  const totalDespesas = despesasFixas + despesasVariaveis;
  const saldoLiquido = totalReceitas - totalDespesas;

  // Percentage of variable budget spent
  const variablePercentage = tetoGastoVariavel > 0 ? (despesasVariaveis / tetoGastoVariavel) * 100 : 0;

  // Alerts logic
  const [alerts, setAlerts] = useState<Alerta[]>([]);

  useEffect(() => {
    const list: Alerta[] = [];
    
    // Check variable teto limit (80% and 100%)
    if (variablePercentage >= 100) {
      list.push({
        id: '1',
        tipo: 'danger',
        titulo: 'Teto de Gastos Ultrapassado (100%)',
        mensagem: `Atenção Crítica! Seus gastos variáveis somam R$ ${despesasVariaveis.toFixed(2)}, o que excede 100% do teto definido de R$ ${tetoGastoVariavel.toFixed(2)}.`,
        data: 'Agora mesmo'
      });
    } else if (variablePercentage >= 80) {
      list.push({
        id: '2',
        tipo: 'warning',
        titulo: 'Aviso de Limite de Gastos (80%)',
        mensagem: `Alerta! Seus gastos variáveis atingiram R$ ${despesasVariaveis.toFixed(2)}, ultrapassando o limite prudencial de 80% do teto de R$ ${tetoGastoVariavel.toFixed(2)}.`,
        data: 'Agora mesmo'
      });
    } else {
      list.push({
        id: '3',
        tipo: 'success',
        titulo: 'Gastos Variáveis Controlados',
        mensagem: `Parabéns, seus gastos variáveis de R$ ${despesasVariaveis.toFixed(2)} representam ${variablePercentage.toFixed(0)}% do seu teto mensal de R$ ${tetoGastoVariavel.toFixed(2)}.`,
        data: 'Hoje'
      });
    }

    // Check near signature due dates
    assinaturas.forEach((sub, idx) => {
      list.push({
        id: `sub-${idx}`,
        tipo: 'info',
        titulo: `Vencimento Próximo: ${sub.assinatura}`,
        mensagem: `A cobrança de R$ ${sub.valor_assinatura.toFixed(2)} no ${sub.cartao_vinculo} está prevista para ${sub.fechamento_fatura}.`,
        data: 'Mensagem do Painel'
      });
    });

    setAlerts(list);
  }, [despesasVariaveis, tetoGastoVariavel, variablePercentage, assinaturas]);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedVal = parseFloat(newVal);
    if (isNaN(parsedVal) || parsedVal <= 0) {
      alert('Por favor, insira um valor numérico válido maior que zero.');
      return;
    }

    if (modalType === 'receita') {
      const newRec: Receita = {
        id_receitas: Date.now(),
        valor: parsedVal,
        data: newDate,
        fonte: newFonte,
        id_usuario: 1
      };
      setReceitas([newRec, ...receitas]);
    } else {
      const newDes: Despesa = {
        id_despesas: Date.now(),
        valor: parsedVal,
        data: newDate,
        id_usuario: 1,
        categoria: newCategoria,
        tipo_despesa: newTipoDespesa
      };
      setDespesas([newDes, ...despesas]);
    }

    // Reset and close
    setNewVal('');
    setShowAddModal(false);
  };

  const handleDeleteReceita = (id: number) => {
    setReceitas(receitas.filter(r => r.id_receitas !== id));
  };

  const handleDeleteDespesa = (id: number) => {
    setDespesas(despesas.filter(d => d.id_despesas !== id));
  };

  return (
    <div className="h-screen overflow-hidden bg-slate-950 text-slate-100 font-sans flex flex-col">
      
      {/* 1. BARRA SUPERIOR (Header) */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Menu Hambúrguer */}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all cursor-pointer"
            title="Alternar Barra Lateral"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          
          {/* Logo do IF Reduzida */}
          <div className="bg-white p-1 rounded flex items-center justify-center w-8 h-7 shadow-inner">
            <svg viewBox="0 0 110 80" className="w-full h-full">
              <circle cx="29" cy="15" r="9" fill="#e21a22" />
              <rect x="19" y="30" width="18" height="18" rx="2" fill="#00913f" />
              <rect x="19" y="55" width="18" height="18" rx="2" fill="#00913f" />
              <rect x="49" y="6" width="18" height="18" rx="2" fill="#00913f" />
              <rect x="49" y="30" width="18" height="18" rx="2" fill="#00913f" />
              <rect x="49" y="55" width="18" height="18" rx="2" fill="#00913f" />
              <rect x="73" y="6" width="18" height="18" rx="2" fill="#00913f" />
              <rect x="73" y="30" width="18" height="18" rx="2" fill="#00913f" />
            </svg>
          </div>

          <div className="hidden sm:block">
            <span className="font-bold text-white text-sm tracking-tight flex items-center gap-1.5">
              INSTITUTO FEDERAL
              <span className="text-[10px] bg-green-500/10 text-green-400 border border-green-500/20 px-1.5 py-0.5 rounded font-mono font-medium">
                Pessoa Física
              </span>
            </span>
            <p className="text-[10px] text-slate-400 leading-none">Gerenciador Financeiro Pessoal</p>
          </div>
        </div>

        {/* Canto Direito: Avatar e Usuário */}
        <div className="flex items-center gap-3">
          <div className="hidden md:block text-right">
            <p className="text-xs font-semibold text-slate-300">{userName}</p>
            <p className="text-[10px] text-slate-500 font-mono">{userEmail}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-green-600 to-green-500 border border-green-400/20 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-green-900/20">
            {userName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <button 
            onClick={onLogout}
            className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-all cursor-pointer"
            title="Sair do Sistema"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        
        {/* 2. BARRA LATERAL (Sidebar Navigation) */}
        <aside 
          className={`bg-slate-900 border-r border-slate-800 transition-all duration-300 shrink-0 overflow-y-auto flex flex-col justify-between ${
            sidebarOpen ? 'w-64' : 'w-0 -translate-x-full lg:w-16 lg:translate-x-0'
          }`}
        >
          {/* Opções de Navegação */}
          <div className="p-3 space-y-1">
            <p className={`text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2 font-mono ${!sidebarOpen && 'lg:hidden'}`}>
              Navegação
            </p>
            
            {/* Dashboard Link */}
            <button
              onClick={() => setActiveView('dashboard')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeView === 'dashboard'
                  ? 'bg-green-600 text-white shadow-md shadow-green-950/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <BarChart3 className="w-5 h-5 shrink-0" />
              <span className={`truncate ${!sidebarOpen && 'lg:hidden'}`}>Visão Geral (Gráficos)</span>
            </button>

            {/* Transações Link */}
            <button
              onClick={() => setActiveView('transacoes')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeView === 'transacoes'
                  ? 'bg-green-600 text-white shadow-md shadow-green-950/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <DollarSign className="w-5 h-5 shrink-0" />
              <span className={`truncate ${!sidebarOpen && 'lg:hidden'}`}>Receitas e Despesas</span>
            </button>

            {/* Metas Link */}
            <button
              onClick={() => setActiveView('metas')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeView === 'metas'
                  ? 'bg-green-600 text-white shadow-md shadow-green-950/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <PiggyBank className="w-5 h-5 shrink-0" />
              <span className={`truncate ${!sidebarOpen && 'lg:hidden'}`}>Metas & Reserva</span>
            </button>

            {/* Assinaturas Link */}
            <button
              onClick={() => setActiveView('assinaturas')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeView === 'assinaturas'
                  ? 'bg-green-600 text-white shadow-md shadow-green-950/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <CreditCard className="w-5 h-5 shrink-0" />
              <span className={`truncate ${!sidebarOpen && 'lg:hidden'}`}>Assinaturas e Serviços</span>
            </button>

            {/* Relatórios Link */}
            <button
              onClick={() => setActiveView('relatorios')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeView === 'relatorios'
                  ? 'bg-green-600 text-white shadow-md shadow-green-950/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <FileText className="w-5 h-5 shrink-0" />
              <span className={`truncate ${!sidebarOpen && 'lg:hidden'}`}>Fechamento Mensal</span>
            </button>

            {/* Divider */}
            <div className="border-t border-slate-800 my-4" />

            <p className={`text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2 font-mono ${!sidebarOpen && 'lg:hidden'}`}>
              Suporte Acadêmico
            </p>

            {/* Java & SQL Sandbox */}
            <button
              onClick={() => setActiveView('javaLab')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all border border-dashed ${
                activeView === 'javaLab'
                  ? 'bg-[#00913f] text-white border-transparent'
                  : 'text-green-400 hover:text-green-300 hover:bg-green-950/10 border-green-500/25'
              }`}
            >
              <Settings className="w-5 h-5 shrink-0 animate-spin-slow" />
              <span className={`truncate text-left ${!sidebarOpen && 'lg:hidden'}`}>
                <strong>Código Java & SQL</strong>
                <p className="text-[10px] text-green-500 leading-tight">Mapeamentos JPA</p>
              </span>
            </button>
          </div>

          {/* Rodapé da Sidebar */}
          <div className="p-4 border-t border-slate-800 bg-slate-950/50">
            {sidebarOpen ? (
              <div className="text-center">
                <p className="text-[11px] font-mono text-slate-400">ADS — IFPE</p>
                <p className="text-[9px] text-slate-600">Copyright © 2026</p>
              </div>
            ) : (
              <div className="text-center font-mono text-xs text-slate-500">IF</div>
            )}
          </div>
        </aside>

        {/* 3. ÁREA DE CONTEÚDO PRINCIPAL (Organizada verticalmente) */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-6 relative">
          
          {/* SAUDAÇÃO DINÂMICA */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 font-bold">
                👋
              </div>
              <div>
                <span className="text-xs text-slate-400 font-mono">GERENCIADOR FINANCEIRO PESSOAL</span>
                <h1 className="text-lg md:text-xl font-bold text-white leading-tight">
                  Olá, <span className="text-green-400 font-extrabold">{userName}</span>
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400">Teto Gastos Variáveis:</span>
              <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg">
                <span className="text-xs font-mono text-slate-500">R$</span>
                <input
                  type="number"
                  value={tetoGastoVariavel}
                  onChange={(e) => setTetoGastoVariavel(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-16 bg-transparent text-xs text-white font-mono focus:outline-none focus:ring-0 font-bold"
                  title="Ajuste seu teto de despesas variáveis aqui para ver o Alerta recalcular de 80% para 100%"
                />
              </div>
            </div>
          </div>

          {/* PAINEL DE ALERTA DINÂMICO baseados no teto de despesas variáveis */}
          <div className="space-y-2">
            {alerts.map((alertItem) => (
              <div 
                key={alertItem.id} 
                className={`p-4 rounded-xl border flex items-start gap-3.5 shadow-sm transition-all duration-300 ${
                  alertItem.tipo === 'danger' ? 'bg-red-950/40 border-red-800/60 text-red-100 shadow-red-900/5' :
                  alertItem.tipo === 'warning' ? 'bg-amber-950/30 border-amber-800/50 text-amber-100 shadow-amber-900/5' :
                  alertItem.tipo === 'info' ? 'bg-blue-950/30 border-blue-800/40 text-blue-100' :
                  'bg-green-950/30 border-green-800/40 text-green-100'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {alertItem.tipo === 'danger' && <AlertTriangle className="w-5 h-5 text-red-400" />}
                  {alertItem.tipo === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-400" />}
                  {alertItem.tipo === 'info' && <Calendar className="w-5 h-5 text-blue-400" />}
                  {alertItem.tipo === 'success' && <CheckCircle className="w-5 h-5 text-green-400" />}
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-bold text-sm tracking-tight">{alertItem.titulo}</span>
                    <span className="text-[10px] font-mono opacity-60 bg-slate-900/50 px-1.5 py-0.5 rounded">
                      {alertItem.data}
                    </span>
                  </div>
                  <p className="text-xs mt-1 text-slate-300 leading-relaxed">{alertItem.mensagem}</p>
                </div>
              </div>
            ))}
          </div>

          {/* RENDERING DYNAMIC VIEWPORT VIEWS */}
          {activeView === 'dashboard' && (
            <>
              {/* BLOCOS CONSOLIDADOS (Cards de Categoria) */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                
                {/* Total Receitas */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm hover:border-slate-700/80 transition-all">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                    <span>RECEITAS TOTAIS</span>
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  </div>
                  <p className="text-2xl font-bold text-white mt-1.5">R$ {totalReceitas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                  <p className="text-[10px] text-green-400 font-mono mt-1">
                    +{receitas.length} entradas registradas
                  </p>
                </div>

                {/* Despesas Fixas */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm hover:border-slate-700/80 transition-all">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                    <span>DESPESAS FIXAS</span>
                    <TrendingDown className="w-4 h-4 text-blue-400" />
                  </div>
                  <p className="text-2xl font-bold text-white mt-1.5">R$ {despesasFixas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                  <p className="text-[10px] text-blue-400 font-mono mt-1">
                    Aluguel, Internet, Energia
                  </p>
                </div>

                {/* Despesas Variáveis */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm hover:border-slate-700/80 transition-all">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                    <span>DESPESAS VARIÁVEIS</span>
                    <TrendingDown className="w-4 h-4 text-amber-400" />
                  </div>
                  <p className="text-2xl font-bold text-white mt-1.5">R$ {despesasVariaveis.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-slate-400">
                      Teto: R$ {tetoGastoVariavel}
                    </span>
                    <span className={`text-[10px] font-mono font-bold ${variablePercentage >= 100 ? 'text-red-400' : variablePercentage >= 80 ? 'text-amber-400' : 'text-green-400'}`}>
                      {variablePercentage.toFixed(0)}% do teto
                    </span>
                  </div>
                </div>

                {/* Saldo Líquido */}
                <div className={`border rounded-xl p-4 shadow-sm transition-all ${
                  saldoLiquido >= 0 ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-red-950/20 border-red-900/40'
                }`}>
                  <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                    <span>BALANÇO MENSAL</span>
                    <DollarSign className={`w-4 h-4 ${saldoLiquido >= 0 ? 'text-green-400' : 'text-red-400'}`} />
                  </div>
                  <p className={`text-2xl font-extrabold mt-1.5 ${saldoLiquido >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    R$ {saldoLiquido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-[10px] text-slate-500 font-mono mt-1">
                    Receitas menos Despesas
                  </p>
                </div>
              </div>

              {/* GRÁFICOS FINANCEIROS EM SVG (Pizza e Barras) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* 1. Gráfico de Pizza: Despesas Fixas vs. Despesas Variáveis */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <PieIcon className="w-4.5 h-4.5 text-[#00913f]" />
                      Distribuição de Despesas (Fixas vs. Variáveis)
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">Visualização proporcional dos tipos de saídas financeiras.</p>
                  </div>

                  <div className="my-6 flex flex-col sm:flex-row items-center justify-around gap-6">
                    {/* SVG Pie Chart */}
                    <div className="relative w-36 h-36">
                      {totalDespesas === 0 ? (
                        <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-500">
                          Nenhum gasto
                        </div>
                      ) : (
                        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                          {/* We draw a pie chart with 2 segments */}
                          {(() => {
                            const fixedRatio = despesasFixas / totalDespesas;
                            const fixedAngle = fixedRatio * 360;
                            // Coordinates of point 1 at angle 0 is (100, 50) relative to (50, 50)
                            // coordinate is: x = 50 + 40 * cos(a), y = 50 + 40 * sin(a)
                            const rad = (angle: number) => (angle * Math.PI) / 180;
                            
                            const x1 = 50 + 40 * Math.cos(rad(0));
                            const y1 = 50 + 40 * Math.sin(rad(0));
                            
                            const x2 = 50 + 40 * Math.cos(rad(fixedAngle));
                            const y2 = 50 + 40 * Math.sin(rad(fixedAngle));
                            
                            const largeArc = fixedAngle > 180 ? 1 : 0;
                            
                            return (
                              <>
                                {/* Segment 1: Fixed Expenses (Blue) */}
                                <path
                                  d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                                  fill="#3b82f6"
                                  className="transition-all hover:opacity-90 cursor-help"
                                  title={`Fixas: ${ (fixedRatio * 100).toFixed(1) }%`}
                                />
                                {/* Segment 2: Variable Expenses (Amber) */}
                                <path
                                  d={`M 50 50 L ${x2} ${y2} A 40 40 0 ${1 - largeArc} 1 ${x1} ${y1} Z`}
                                  fill="#f59e0b"
                                  className="transition-all hover:opacity-90 cursor-help"
                                  title={`Variáveis: ${ ((1 - fixedRatio) * 100).toFixed(1) }%`}
                                />
                                {/* Center cutout for donut look */}
                                <circle cx="50" cy="50" r="22" fill="#0f172a" />
                              </>
                            );
                          })()}
                        </svg>
                      )}
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className="text-[10px] font-mono text-slate-500 uppercase">Total</span>
                        <span className="text-xs font-bold text-white">R$ {totalDespesas.toFixed(0)}</span>
                      </div>
                    </div>

                    {/* Legenda */}
                    <div className="space-y-3 font-mono text-xs w-full sm:w-auto">
                      <div className="flex items-center gap-2.5 p-2 bg-slate-950 rounded-lg">
                        <div className="w-3 h-3 bg-blue-500 rounded-sm" />
                        <div>
                          <p className="text-slate-300 font-semibold">Despesas Fixas</p>
                          <p className="text-slate-500 text-[10px]">
                            R$ {despesasFixas.toFixed(2)} ({totalDespesas > 0 ? ((despesasFixas/totalDespesas)*100).toFixed(0) : 0}%)
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 p-2 bg-slate-950 rounded-lg">
                        <div className="w-3 h-3 bg-amber-500 rounded-sm" />
                        <div>
                          <p className="text-slate-300 font-semibold">Despesas Variáveis</p>
                          <p className="text-slate-500 text-[10px]">
                            R$ {despesasVariaveis.toFixed(2)} ({totalDespesas > 0 ? ((despesasVariaveis/totalDespesas)*100).toFixed(0) : 0}%)
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Gráfico de Barras: Balanço Mensal: Receita vs. Despesa */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <BarChart3 className="w-4.5 h-4.5 text-[#00913f]" />
                      Balanço Mensal Comparativo
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">Fluxo de Entradas (Receitas) vs. Saídas (Despesas).</p>
                  </div>

                  <div className="my-6 flex items-end justify-center gap-12 h-36 px-4">
                    {/* Bar 1: Receitas */}
                    <div className="flex flex-col items-center gap-2 w-16">
                      <div className="text-xs font-mono font-bold text-green-400">R$ {totalReceitas.toFixed(0)}</div>
                      <div 
                        className="w-full bg-gradient-to-t from-green-700 to-green-500 rounded-t-md transition-all duration-500"
                        style={{ height: `${totalReceitas > 0 ? 100 : 5}px` }}
                      />
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Receitas</div>
                    </div>

                    {/* Bar 2: Despesas */}
                    <div className="flex flex-col items-center gap-2 w-16">
                      <div className="text-xs font-mono font-bold text-red-400">R$ {totalDespesas.toFixed(0)}</div>
                      <div 
                        className="w-full bg-gradient-to-t from-red-700 to-red-500 rounded-t-md transition-all duration-500"
                        style={{ height: `${totalReceitas > 0 ? (totalDespesas / totalReceitas) * 100 : 25}px` }}
                      />
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Despesas</div>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-lg text-center text-xs font-mono">
                    {saldoLiquido >= 0 ? (
                      <span className="text-green-400">💡 Economia de R$ {saldoLiquido.toFixed(2)} este mês!</span>
                    ) : (
                      <span className="text-red-400">⚠️ Atenção: Você está gastando mais do que ganha!</span>
                    )}
                  </div>
                </div>

              </div>

              {/* SEÇÃO DE RECEITAS CATEGORIZADAS (CARDS MENORES) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-300 font-mono uppercase tracking-wider">
                    Fontes de Receita Cadastradas
                  </h3>
                  <button 
                    onClick={() => {
                      setModalType('receita');
                      setShowAddModal(true);
                    }}
                    className="text-xs text-green-400 hover:text-green-300 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Nova Receita
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {receitas.map((rec) => (
                    <div key={rec.id_receitas} className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex items-center justify-between shadow-sm hover:border-slate-700 transition-all">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider bg-slate-950 px-2 py-0.5 rounded">
                          {rec.fonte}
                        </span>
                        <p className="text-sm font-mono text-slate-500 mt-1">{rec.data}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-green-400 font-mono">
                          + R$ {rec.valor.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SEÇÕES E TABELAS DE DESPESAS (FIXAS vs VARIÁVEIS) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Tabela de Despesas Fixas */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                      Despesas Fixas Mensais
                    </h3>
                    <span className="text-xs font-mono font-bold bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded">
                      R$ {despesasFixas.toFixed(2)}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-mono text-left">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                          <th className="py-2.5 font-semibold">Categoria</th>
                          <th className="py-2.5 font-semibold">Vencimento</th>
                          <th className="py-2.5 text-right font-semibold">Valor</th>
                          <th className="py-2.5 text-right font-semibold">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/50">
                        {despesas.filter(d => d.tipo_despesa === 'Fixa').map((des) => (
                          <tr key={des.id_despesas} className="hover:bg-slate-800/30 transition-all">
                            <td className="py-3 font-semibold text-white">{des.categoria}</td>
                            <td className="py-3 text-slate-400">{des.data}</td>
                            <td className="py-3 text-right text-red-400 font-bold">R$ {des.valor.toFixed(2)}</td>
                            <td className="py-3 text-right">
                              <button 
                                onClick={() => handleDeleteDespesa(des.id_despesas)}
                                className="text-[10px] text-red-500 hover:text-red-400 bg-red-500/5 hover:bg-red-500/10 px-2 py-1 rounded cursor-pointer"
                              >
                                Apagar
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Tabela de Despesas Variáveis */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      Despesas Variáveis Mensais
                    </h3>
                    <span className="text-xs font-mono font-bold bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded">
                      R$ {despesasVariaveis.toFixed(2)}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-mono text-left">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                          <th className="py-2.5 font-semibold">Categoria</th>
                          <th className="py-2.5 font-semibold">Vencimento</th>
                          <th className="py-2.5 text-right font-semibold">Valor</th>
                          <th className="py-2.5 text-right font-semibold">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/50">
                        {despesas.filter(d => d.tipo_despesa === 'Variável').map((des) => (
                          <tr key={des.id_despesas} className="hover:bg-slate-800/30 transition-all">
                            <td className="py-3 font-semibold text-white">{des.categoria}</td>
                            <td className="py-3 text-slate-400">{des.data}</td>
                            <td className="py-3 text-right text-red-400 font-bold">R$ {des.valor.toFixed(2)}</td>
                            <td className="py-3 text-right">
                              <button 
                                onClick={() => handleDeleteDespesa(des.id_despesas)}
                                className="text-[10px] text-red-500 hover:text-red-400 bg-red-500/5 hover:bg-red-500/10 px-2 py-1 rounded cursor-pointer"
                              >
                                Apagar
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            </>
          )}

          {activeView === 'transacoes' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">Transações e Movimentações Financeiras</h2>
                  <p className="text-xs text-slate-400">Controle completo de entradas e saídas de sua Pessoa Física.</p>
                </div>
                <button
                  onClick={() => {
                    setModalType('receita');
                    setShowAddModal(true);
                  }}
                  className="px-4 py-2 bg-[#00913f] hover:bg-green-600 text-white rounded-lg text-xs font-bold font-sans flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Plus className="w-4 h-4" /> Adicionar Lançamento
                </button>
              </div>

              {/* Tabs list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* List of Receipts */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-green-400 border-b border-slate-800 pb-2">Entradas (Receitas)</h3>
                  <div className="space-y-2">
                    {receitas.map(r => (
                      <div key={r.id_receitas} className="bg-slate-950 p-3 rounded-lg flex items-center justify-between border border-slate-800/50">
                        <div>
                          <p className="text-xs font-bold text-slate-200">{r.fonte}</p>
                          <p className="text-[10px] text-slate-500 font-mono mt-0.5">{r.data}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono font-bold text-green-400">+ R$ {r.valor.toFixed(2)}</span>
                          <button 
                            onClick={() => handleDeleteReceita(r.id_receitas)}
                            className="text-[10px] text-slate-500 hover:text-red-400 font-bold"
                          >
                            X
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* List of Expenses */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-amber-500 border-b border-slate-800 pb-2">Saídas (Despesas)</h3>
                  <div className="space-y-2">
                    {despesas.map(d => (
                      <div key={d.id_despesas} className="bg-slate-950 p-3 rounded-lg flex items-center justify-between border border-slate-800/50">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <p className="text-xs font-bold text-slate-200">{d.categoria}</p>
                            <span className={`text-[9px] font-mono px-1 py-0.2 rounded font-bold ${
                              d.tipo_despesa === 'Fixa' ? 'bg-blue-500/10 text-blue-400' : 'bg-amber-500/10 text-amber-400'
                            }`}>
                              {d.tipo_despesa}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 font-mono mt-0.5">{d.data}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono font-bold text-red-400">- R$ {d.valor.toFixed(2)}</span>
                          <button 
                            onClick={() => handleDeleteDespesa(d.id_despesas)}
                            className="text-[10px] text-slate-500 hover:text-red-400 font-bold"
                          >
                            X
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {activeView === 'metas' && (
            <div className="space-y-6">
              
              {/* Reserva de Emergência Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <PiggyBank className="w-5 h-5 text-green-400" />
                    <h3 className="text-base font-bold text-white">Reserva de Emergência Consolidada</h3>
                  </div>
                  <p className="text-xs text-slate-400 max-w-md">
                    Montante de alta liquidez guardado para cobrir imprevistos cotidianos, essencial no planejamento de Pessoa Física.
                  </p>
                </div>

                <div className="text-center md:text-right space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">VALOR ACUMULADO</span>
                  <div className="text-2xl font-extrabold text-green-400 font-mono">R$ {reservaEmergencia.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                  <div className="flex items-center justify-center md:justify-end gap-2">
                    <button 
                      onClick={() => setReservaEmergencia(Math.max(0, reservaEmergencia - 100))}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-xs rounded text-slate-300 font-mono cursor-pointer"
                    >
                      - R$ 100
                    </button>
                    <button 
                      onClick={() => setReservaEmergencia(reservaEmergencia + 100)}
                      className="px-2 py-1 bg-green-500/20 hover:bg-green-500/30 text-xs rounded text-green-300 font-mono cursor-pointer"
                    >
                      + R$ 100
                    </button>
                  </div>
                </div>
              </div>

              {/* Metas Ativas */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Objetivos e Metas Ativas</h3>
                    <p className="text-xs text-slate-400">Acompanhamento e progresso dos objetivos de economia cadastrados.</p>
                  </div>
                  <button 
                    onClick={() => {
                      const tit = prompt('Título do Objetivo (ex: Comprar Impressora 3D):', 'Curso de Inglês');
                      const obj = parseFloat(prompt('Valor do Objetivo (R$):', '1200') || '');
                      if (tit && !isNaN(obj)) {
                        setMetas([...metas, {
                          id_metas: Date.now(),
                          titulo_meta: tit,
                          valor_objetivo: obj,
                          valor_atual: 0,
                          prazo: '2026-12-31',
                          id_usuario: 1
                        }]);
                      }
                    }}
                    className="px-3 py-1.5 bg-green-600 hover:bg-green-500 text-white rounded text-xs font-bold cursor-pointer"
                  >
                    Adicionar Meta
                  </button>
                </div>

                <div className="space-y-4">
                  {metas.map((metaItem) => {
                    const ratio = metaItem.valor_objetivo > 0 ? (metaItem.valor_atual / metaItem.valor_objetivo) * 100 : 0;
                    return (
                      <div key={metaItem.id_metas} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="text-sm font-bold text-white">{metaItem.titulo_meta}</h4>
                            <p className="text-xs text-slate-500 font-mono mt-0.5">Prazo Estimado: {metaItem.prazo}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-mono font-bold text-green-400">R$ {metaItem.valor_atual}</span>
                            <span className="text-xs font-mono text-slate-500"> de R$ {metaItem.valor_objetivo}</span>
                          </div>
                        </div>

                        {/* Progresso bar */}
                        <div className="space-y-1">
                          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                            <div className="bg-gradient-to-r from-green-500 to-[#00913f] h-full transition-all" style={{ width: `${Math.min(100, ratio)}%` }} />
                          </div>
                          <div className="flex justify-between text-[10px] font-mono text-slate-400">
                            <span>Progresso Realizado</span>
                            <span className="font-bold text-green-400">{ratio.toFixed(0)}% concluído</span>
                          </div>
                        </div>

                        {/* Botões para atualizar valor atual */}
                        <div className="flex items-center gap-1.5 pt-1">
                          <button 
                            onClick={() => {
                              const amt = parseFloat(prompt('Valor a somar (R$):', '100') || '');
                              if (!isNaN(amt)) {
                                setMetas(metas.map(m => m.id_metas === metaItem.id_metas ? { ...m, valor_atual: Math.min(m.valor_objetivo, m.valor_atual + amt) } : m));
                              }
                            }}
                            className="px-2 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] font-semibold text-slate-300 rounded cursor-pointer"
                          >
                            + Aportar Valor
                          </button>
                          <button 
                            onClick={() => {
                              setMetas(metas.filter(m => m.id_metas !== metaItem.id_metas));
                            }}
                            className="px-2 py-1 bg-red-950/20 hover:bg-red-950/40 border border-red-900/30 text-[10px] text-red-400 rounded cursor-pointer"
                          >
                            Excluir Meta
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {activeView === 'assinaturas' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Assinaturas e Recorrências Ativas</h3>
                  <p className="text-xs text-slate-400">Serviços vinculados a formas de pagamento e vencimento mensal.</p>
                </div>
                <button
                  onClick={() => {
                    const serv = prompt('Nome do Serviço (ex: Netflix, Spotify):', 'Prime Video');
                    const c = prompt('Cartão de Vínculo (ex: Visa Final 1234):', 'Visa Final 5590');
                    const val = parseFloat(prompt('Valor Mensal (R$):', '19.90') || '');
                    if (serv && c && !isNaN(val)) {
                      setAssinaturas([...assinaturas, {
                        id_assinaturas: Date.now(),
                        assinatura: serv,
                        cartao_vinculo: c,
                        fechamento_fatura: '2026-07-25',
                        valor_assinatura: val,
                        id_usuario: 1
                      }]);
                    }
                  }}
                  className="px-3 py-1.5 bg-[#00913f] hover:bg-green-600 text-white text-xs font-bold rounded cursor-pointer"
                >
                  Nova Assinatura
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {assinaturas.map(sub => (
                  <div key={sub.id_assinaturas} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="p-2.5 bg-slate-900 rounded-lg text-slate-300">
                        <CreditCard className="w-5 h-5 text-green-500" />
                      </div>
                      <span className="text-xs font-mono font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded">
                        R$ {sub.valor_assinatura.toFixed(2)} / mês
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white">{sub.assinatura}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-1">{sub.cartao_vinculo}</p>
                    </div>

                    <div className="border-t border-slate-800/80 pt-2 flex items-center justify-between text-[10px] font-mono">
                      <span className="text-slate-500">Cobrança Mensal:</span>
                      <span className="text-amber-400 font-bold">{sub.fechamento_fatura}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeView === 'relatorios' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Relatórios & Fechamento Mensal Consolidado</h3>
                <p className="text-xs text-slate-400">Consolidação e economias geradas no mês de referência atual.</p>
              </div>

              {/* Consolidação Visual */}
              <div className="bg-slate-950 rounded-xl border border-slate-800 p-6 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div className="p-3 bg-slate-900 rounded-lg">
                    <span className="text-[10px] font-mono text-slate-500 block">TOTAL ENTRADAS</span>
                    <span className="text-base font-bold text-green-400 font-mono">R$ {totalReceitas.toFixed(2)}</span>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-lg">
                    <span className="text-[10px] font-mono text-slate-500 block">TOTAL SAÍDAS</span>
                    <span className="text-base font-bold text-red-400 font-mono">R$ {totalDespesas.toFixed(2)}</span>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-lg">
                    <span className="text-[10px] font-mono text-slate-500 block">TAXA DE ECONOMIA</span>
                    <span className="text-base font-bold text-blue-400 font-mono">
                      {totalReceitas > 0 ? ((saldoLiquido / totalReceitas) * 100).toFixed(0) : 0}%
                    </span>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-lg">
                    <span className="text-[10px] font-mono text-slate-500 block">MAIOR CATEGORIA DE GASTO</span>
                    <span className="text-sm font-bold text-white font-mono truncate block">Moradia</span>
                  </div>
                </div>

                <div className="p-4 bg-green-500/5 rounded-xl border border-green-500/20 text-xs flex flex-col sm:flex-row items-center justify-between gap-3">
                  <p className="text-slate-300">
                    <strong>Tudo Pronto!</strong> O fechamento do mês de Julho/2026 está pronto para ser consolidado e exportado para o banco de dados.
                  </p>
                  <button 
                    onClick={() => alert('Fechamento consolidado e gravado no Relatório id_relatorio=1 com sucesso no banco de dados.')}
                    className="px-3.5 py-1.5 bg-[#00913f] hover:bg-green-600 text-white rounded text-xs font-bold transition-all whitespace-nowrap cursor-pointer"
                  >
                    Consolidar Mês (Salvar Relatório)
                  </button>
                </div>
              </div>

              {/* Tabela de Histórico de Relatórios Salvos */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Histórico de Fechamentos Salvos (Relatórios)</h4>
                <div className="bg-slate-950 rounded-lg border border-slate-800 overflow-hidden text-xs">
                  <div className="grid grid-cols-5 p-3 font-mono font-bold text-slate-500 border-b border-slate-800 bg-slate-900">
                    <div>Mês/Ano</div>
                    <div>Entradas</div>
                    <div>Saídas</div>
                    <div>Resultado</div>
                    <div className="text-right">Status</div>
                  </div>
                  <div className="divide-y divide-slate-800">
                    <div className="grid grid-cols-5 p-3 font-mono text-slate-300">
                      <div>Junho / 2026</div>
                      <div className="text-green-400">R$ 3.200,00</div>
                      <div className="text-red-400">R$ 1.950,00</div>
                      <div className="text-blue-400">+ R$ 1.250,00</div>
                      <div className="text-right text-green-500 font-bold">CONCLUÍDO</div>
                    </div>
                    <div className="grid grid-cols-5 p-3 font-mono text-slate-300">
                      <div>Maio / 2026</div>
                      <div className="text-green-400">R$ 2.900,00</div>
                      <div className="text-red-400">R$ 2.100,00</div>
                      <div className="text-blue-400">+ R$ 800,00</div>
                      <div className="text-right text-green-500 font-bold">CONCLUÍDO</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'javaLab' && (
            <JavaCompanionScreen />
          )}

          {/* BOTÃO DE AÇÃO RÁPIDA FLUTUANTE (FAB) */}
          <button 
            id="fab-adicionar"
            onClick={() => {
              setModalType('despesa');
              setShowAddModal(true);
            }}
            className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-green-600 to-[#00913f] text-white flex items-center justify-center shadow-xl shadow-green-950/50 hover:scale-105 active:scale-95 transition-all cursor-pointer z-40 group"
            title="Inserir Rápido (Receitas ou Despesas)"
          >
            <Plus className="w-7 h-7 group-hover:rotate-90 transition-all duration-300" />
          </button>

          {/* ADD RECEIPT / EXPENSE DIALOG MODAL */}
          {showAddModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
              <div className="bg-slate-900 border border-slate-800 w-full max-w-md p-6 rounded-2xl shadow-2xl relative space-y-4">
                
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="text-center">
                  <h3 className="text-base font-bold text-white">Inserir Lançamento Financeiro</h3>
                  <p className="text-xs text-slate-400">Selecione o tipo de transação para Pessoa Física.</p>
                </div>

                {/* Seleção do tipo: Receita vs Despesa */}
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-lg border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setModalType('receita')}
                    className={`py-2 text-xs font-bold rounded-md transition-all ${
                      modalType === 'receita' ? 'bg-green-600 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Receita (Entrada)
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalType('despesa')}
                    className={`py-2 text-xs font-bold rounded-md transition-all ${
                      modalType === 'despesa' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Despesa (Saída)
                  </button>
                </div>

                <form onSubmit={handleAddSubmit} className="space-y-4">
                  {/* Valor */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Valor em Reais (R$)</label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-2.5 text-xs text-slate-500 font-mono">R$</span>
                      <input
                        type="number"
                        step="0.01"
                        value={newVal}
                        onChange={(e) => setNewVal(e.target.value)}
                        placeholder="0,00"
                        className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:ring-1 focus:ring-green-500 font-mono"
                        required
                        autoFocus
                      />
                    </div>
                  </div>

                  {/* Data */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Data do Lançamento</label>
                    <input
                      type="date"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:ring-1 focus:ring-green-500 font-mono"
                      required
                    />
                  </div>

                  {modalType === 'receita' ? (
                    /* Fonte de Receita */
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Fonte de Entrada</label>
                      <select
                        value={newFonte}
                        onChange={(e) => setNewFonte(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:ring-1 focus:ring-green-500"
                      >
                        <option value="Salário de Estágio">Salário de Estágio</option>
                        <option value="Bolsa de Pesquisa IF">Bolsa de Pesquisa IF</option>
                        <option value="Freelance Design">Freelance Design</option>
                        <option value="Ajuda Familiar">Ajuda Familiar</option>
                        <option value="Rendimentos Extra">Rendimentos Extra</option>
                      </select>
                    </div>
                  ) : (
                    /* Despesa extra inputs */
                    <>
                      {/* Tipo de Despesa */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Tipo de Despesa</label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setNewTipoDespesa('Fixa')}
                            className={`py-1.5 rounded text-xs font-bold border transition-all ${
                              newTipoDespesa === 'Fixa' 
                                ? 'bg-blue-500/20 text-blue-400 border-blue-500' 
                                : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                            }`}
                          >
                            Despesa Fixa
                          </button>
                          <button
                            type="button"
                            onClick={() => setNewTipoDespesa('Variável')}
                            className={`py-1.5 rounded text-xs font-bold border transition-all ${
                              newTipoDespesa === 'Variável' 
                                ? 'bg-amber-500/20 text-amber-400 border-amber-500' 
                                : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                            }`}
                          >
                            Despesa Variável
                          </button>
                        </div>
                      </div>

                      {/* Categoria */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Categoria / Destinação</label>
                        <select
                          value={newCategoria}
                          onChange={(e) => setNewCategoria(e.target.value)}
                          className="w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:ring-1 focus:ring-green-500"
                        >
                          <option value="Alimentação">Alimentação</option>
                          <option value="Moradia">Moradia</option>
                          <option value="Contas & Serviços">Contas & Serviços</option>
                          <option value="Transporte">Transporte</option>
                          <option value="Lazer & Viagens">Lazer & Viagens</option>
                          <option value="Saúde & Bem-estar">Saúde & Bem-estar</option>
                          <option value="Educação">Educação</option>
                        </select>
                      </div>
                    </>
                  )}

                  <div className="flex gap-3 pt-3">
                    <button
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="flex-1 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition-all cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 rounded-lg bg-[#00913f] hover:bg-green-600 text-xs font-bold text-white transition-all cursor-pointer shadow-lg shadow-green-950/50"
                    >
                      Gravar Lançamento
                    </button>
                  </div>
                </form>

              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
