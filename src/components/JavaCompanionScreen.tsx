/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { JAVA_TEMPLATES } from '../data/javaTemplates';
import { Copy, Check, FileCode, Database, Cpu, ShieldCheck, HelpCircle } from 'lucide-react';

export default function JavaCompanionScreen() {
  const [activeTab, setActiveTab] = useState<'sql' | 'models' | 'services' | 'repositories' | 'controllers' | 'security'>('sql');
  const [activeModelClass, setActiveModelClass] = useState<'Usuario' | 'Despesa'>('Usuario');
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCodeToCopy = () => {
    switch (activeTab) {
      case 'sql':
        return JAVA_TEMPLATES.ddlSql;
      case 'models':
        return activeModelClass === 'Usuario' ? JAVA_TEMPLATES.usuarioJava : JAVA_TEMPLATES.despesaJava;
      case 'services':
        return JAVA_TEMPLATES.alertaServiceJava;
      case 'repositories':
        return JAVA_TEMPLATES.repositoryJava;
      case 'controllers':
        return JAVA_TEMPLATES.controllerJava;
      case 'security':
        return JAVA_TEMPLATES.securityConfigJava;
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header explicativo */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Cpu className="text-green-500 w-5 h-5" />
            Laboratório do Desenvolvedor Java & SQL
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Arquivos de código-fonte Java 21, JPA, Spring Boot e scripts DDL SQL prontos para implementação acadêmica.
          </p>
        </div>
        <div className="px-3 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg text-xs font-mono">
          com.projeto.financaspessoal
        </div>
      </div>

      {/* Grid de Conteúdo */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Barra lateral de seleção de arquivos */}
        <div className="lg:col-span-1 space-y-2">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2 mb-3">
            Estrutura de Pacotes:
          </p>
          
          {/* SQL */}
          <button
            onClick={() => setActiveTab('sql')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
              activeTab === 'sql'
                ? 'bg-[#00913f] text-white shadow-lg shadow-green-900/20'
                : 'bg-slate-900/50 hover:bg-slate-800/80 text-slate-300 border border-slate-800'
            }`}
          >
            <Database className="w-4 h-4 shrink-0" />
            <div className="truncate">
              <div className="font-mono text-xs opacity-75">/db</div>
              <div className="font-semibold">schema_ddl.sql</div>
            </div>
          </button>

          {/* Models */}
          <button
            onClick={() => {
              setActiveTab('models');
              setActiveModelClass('Usuario');
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
              activeTab === 'models'
                ? 'bg-[#00913f] text-white shadow-lg shadow-green-900/20'
                : 'bg-slate-900/50 hover:bg-slate-800/80 text-slate-300 border border-slate-800'
            }`}
          >
            <FileCode className="w-4 h-4 shrink-0" />
            <div className="truncate">
              <div className="font-mono text-xs opacity-75">/models</div>
              <div className="font-semibold">Entidades JPA (Java)</div>
            </div>
          </button>

          {/* Repositories */}
          <button
            onClick={() => setActiveTab('repositories')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
              activeTab === 'repositories'
                ? 'bg-[#00913f] text-white shadow-lg shadow-green-900/20'
                : 'bg-slate-900/50 hover:bg-slate-800/80 text-slate-300 border border-slate-800'
            }`}
          >
            <FileCode className="w-4 h-4 shrink-0" />
            <div className="truncate">
              <div className="font-mono text-xs opacity-75">/repositories</div>
              <div className="font-semibold">Interfaces Spring Data</div>
            </div>
          </button>

          {/* Services */}
          <button
            onClick={() => setActiveTab('services')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
              activeTab === 'services'
                ? 'bg-[#00913f] text-white shadow-lg shadow-green-900/20'
                : 'bg-slate-900/50 hover:bg-slate-800/80 text-slate-300 border border-slate-800'
            }`}
          >
            <FileCode className="w-4 h-4 shrink-0" />
            <div className="truncate">
              <div className="font-mono text-xs opacity-75">/services</div>
              <div className="font-semibold">AlertaService.java</div>
            </div>
          </button>

          {/* Controllers */}
          <button
            onClick={() => setActiveTab('controllers')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
              activeTab === 'controllers'
                ? 'bg-[#00913f] text-white shadow-lg shadow-green-900/20'
                : 'bg-slate-900/50 hover:bg-slate-800/80 text-slate-300 border border-slate-800'
            }`}
          >
            <FileCode className="w-4 h-4 shrink-0" />
            <div className="truncate">
              <div className="font-mono text-xs opacity-75">/controllers</div>
              <div className="font-semibold">DespesaController.java</div>
            </div>
          </button>

          {/* Security Config */}
          <button
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
              activeTab === 'security'
                ? 'bg-[#00913f] text-white shadow-lg shadow-green-900/20'
                : 'bg-slate-900/50 hover:bg-slate-800/80 text-slate-300 border border-slate-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <div className="truncate">
              <div className="font-mono text-xs opacity-75">/config</div>
              <div className="font-semibold">SecurityConfig (BCrypt)</div>
            </div>
          </button>
        </div>

        {/* Painel de Código Principal */}
        <div className="lg:col-span-3 flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          
          {/* Sub-Header com botões extras para Modelos se selecionado */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-slate-950 border-b border-slate-800 text-slate-300">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs px-2 py-0.5 bg-slate-800 rounded text-slate-300">
                {activeTab === 'sql' ? 'DDL SQL' : 'JAVA 21 / SPRING BOOT'}
              </span>
              <span className="text-sm font-mono font-medium text-slate-300">
                {activeTab === 'sql' && 'schema_ddl.sql'}
                {activeTab === 'models' && `${activeModelClass}.java`}
                {activeTab === 'services' && 'AlertaService.java'}
                {activeTab === 'repositories' && 'DespesaRepository.java'}
                {activeTab === 'controllers' && 'DespesaController.java'}
                {activeTab === 'security' && 'SecurityConfig.java'}
              </span>
            </div>

            {/* Ações de cópia */}
            <button
              onClick={() => handleCopy(getCodeToCopy())}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700/80 text-xs font-medium text-white rounded-lg transition-all active:scale-95 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-400" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copiar Código
                </>
              )}
            </button>
          </div>

          {/* Se for Models, exibe seletores adicionais de classes */}
          {activeTab === 'models' && (
            <div className="flex items-center gap-2 px-5 py-2 bg-slate-900 border-b border-slate-800 text-xs">
              <span className="text-slate-400 font-medium">Visualizar Entidade:</span>
              <button
                onClick={() => setActiveModelClass('Usuario')}
                className={`px-2.5 py-1 rounded font-mono ${
                  activeModelClass === 'Usuario' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                Usuario.java
              </button>
              <button
                onClick={() => setActiveModelClass('Despesa')}
                className={`px-2.5 py-1 rounded font-mono ${
                  activeModelClass === 'Despesa' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                Despesa.java
              </button>
              <span className="text-slate-500 italic ml-2">*(Mapeamento JPA com Chaves Estrangeiras)</span>
            </div>
          )}

          {/* Código Renderizado */}
          <div className="flex-1 p-5 overflow-auto max-h-[500px] font-mono text-xs leading-relaxed text-slate-300 bg-slate-950">
            <pre className="whitespace-pre">{getCodeToCopy()}</pre>
          </div>

          {/* Notas de Arquitetura Sênior */}
          <div className="p-4 bg-slate-900 border-t border-slate-800 text-xs text-slate-400">
            <h4 className="font-bold text-slate-300 flex items-center gap-1 mb-1">
              <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
              Parecer Técnico do Arquiteto Sênior:
            </h4>
            {activeTab === 'sql' && (
              <p>
                O script DDL acima utiliza tipos padronizados ANSI SQL (compatível com MySQL e PostgreSQL). As restrições de integridade <code className="text-green-400">ON DELETE CASCADE</code> garantem que ao remover um usuário, todas as suas despesas, receitas e configurações vinculadas sejam limpas automaticamente para evitar registros órfãos.
              </p>
            )}
            {activeTab === 'models' && (
              <p>
                Mapeamento feito com as especificações Jakarta Persistence (JPA). Observe que as chaves estrangeiras são referenciadas utilizando <code className="text-green-400">@ManyToOne</code> com <code className="text-green-400">FetchType.LAZY</code> para melhor desempenho (evita carregar o usuário inteiro desnecessariamente na memória).
              </p>
            )}
            {activeTab === 'services' && (
              <p>
                Lógica de alertas de 80% e 100% isolada na camada de Serviço (<code className="text-green-400">@Service</code>), seguindo boas práticas do Domain-Driven Design (DDD). Isso garante que o cálculo não onere o controlador ou a camada de persistência.
              </p>
            )}
            {activeTab === 'repositories' && (
              <p>
                Utiliza a mágica das convenções do Spring Data JPA. O método <code className="text-green-400">findByUsuarioIdAndTipoDespesaAndDataBetween</code> é gerado dinamicamente em tempo de execução sem requerer escrita manual de query SQL!
              </p>
            )}
            {activeTab === 'controllers' && (
              <p>
                O endpoint <code className="text-green-400">/api/despesas/verificar-teto</code> expõe de forma reativa a lógica de negócio dos limites variáveis. Ele pode ser integrado diretamente com o aplicativo React atual.
              </p>
            )}
            {activeTab === 'security' && (
              <p>
                A segurança atende à RNF de hashing forte. O <code className="text-green-400">BCryptPasswordEncoder</code> aplica um salt aleatório automaticamente para cada senha armazenada, mitigando ataques de dicionário ou Rainbow Tables.
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
