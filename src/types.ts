/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Usuario {
  id_usuario: number;
  nome_usuario: string;
  email: string;
  senha?: string; // Hashed with BCrypt in backend
}

export interface Receita {
  id_receitas: number;
  valor: number;
  data: string;
  fonte: string; // e.g., Salário, Bolsa de Estudos, Extra
  id_usuario: number;
}

export interface Despesa {
  id_despesas: number;
  valor: number;
  data: string;
  teto_gasto?: number; // Optional limit
  id_usuario: number;
  categoria?: string; // Linked category type
  tipo_despesa: 'Fixa' | 'Variável';
}

export interface Categoria {
  id_categoria: number;
  tipo: string; // e.g., Alimentação, Lazer, Transporte, etc.
  id_despesas: number;
}

export interface Meta {
  id_metas: number;
  valor_objetivo: number;
  valor_atual: number;
  prazo: string;
  id_usuario: number;
  titulo_meta: string; // "Comprar impressora 3D", etc.
}

export interface ReservaEmergencia {
  id_reserva: number;
  valor_acumulado: number;
  id_usuario: number;
}

export interface Assinatura {
  id_assinaturas: number;
  assinatura: string; // "Netflix", "Spotify", etc.
  cartao_vinculo: string; // Card last 4 digits or card name
  fechamento_fatura: string; // Due date string
  valor_assinatura: number;
  id_usuario: number;
}

export interface Relatorio {
  id_relatorio: number;
  nome_relatorio: string;
  mes_referencia: number;
  ano_referencia: number;
  total_despesas: number;
  total_receitas: number;
  saldo_periodo: number;
  data_geracao: string;
  status_fechamento: string; // "CONCLUÍDO", "EM_ABERTO"
  id_usuario: number;
}

export interface Alerta {
  id: string;
  tipo: 'warning' | 'info' | 'danger' | 'success';
  titulo: string;
  mensagem: string;
  data: string;
}
