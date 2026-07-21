/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const JAVA_TEMPLATES = {
  ddlSql: `-- ==========================================
-- SCRIPT SQL DDL - GERENCIADOR FINANCEIRO
-- ORDEM CORRETA DE CRIAÇÃO PARA EVITAR CONFLITOS DE CHAVE ESTRANGEIRA (FK)
-- COMPATÍVEL COM POSTGRESQL E MYSQL
-- ==========================================

-- 1. Tabela Principal de Usuário
CREATE TABLE usuario (
    id_usuario INT AUTO_INCREMENT,
    nome_usuario VARCHAR(45) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL, -- Senha criptografada com BCrypt
    CONSTRAINT pk_usuario PRIMARY KEY (id_usuario)
);

-- 2. Tabela de Receitas (Relacionamento 1:N com Usuario)
CREATE TABLE receitas (
    id_receitas INT AUTO_INCREMENT,
    valor DECIMAL(10,2) NOT NULL,
    data DATE NOT NULL,
    fonte VARCHAR(45) NOT NULL,
    id_usuario INT NOT NULL,
    CONSTRAINT pk_receitas PRIMARY KEY (id_receitas),
    CONSTRAINT fk_receitas_usuario FOREIGN KEY (id_usuario) 
        REFERENCES usuario(id_usuario) ON DELETE CASCADE
);

-- 3. Tabela de Despesas (Relacionamento 1:N com Usuario)
CREATE TABLE despesas (
    id_despesas INT AUTO_INCREMENT,
    valor DECIMAL(10,2) NOT NULL,
    data DATE NOT NULL,
    teto_gasto INT, -- Teto mensal definido para gastos variáveis
    tipo_despesa VARCHAR(20) NOT NULL, -- 'Fixa' ou 'Variável'
    id_usuario INT NOT NULL,
    CONSTRAINT pk_despesas PRIMARY KEY (id_despesas),
    CONSTRAINT fk_despesas_usuario FOREIGN KEY (id_usuario) 
        REFERENCES usuario(id_usuario) ON DELETE CASCADE
);

-- 4. Tabela de Categoria (Relacionamento 1:1 ou 1:N com Despesas)
CREATE TABLE categoria (
    id_categoria INT AUTO_INCREMENT,
    tipo VARCHAR(45) NOT NULL,
    id_despesas INT NOT NULL,
    CONSTRAINT pk_categoria PRIMARY KEY (id_categoria),
    CONSTRAINT fk_categoria_despesa FOREIGN KEY (id_despesas) 
        REFERENCES despesas(id_despesas) ON DELETE CASCADE
);

-- 5. Tabela de Metas (Relacionamento 1:N com Usuario)
CREATE TABLE metas (
    id_metas INT AUTO_INCREMENT,
    titulo_meta VARCHAR(100) NOT NULL,
    valor_objetivo DECIMAL(10,2) NOT NULL,
    valor_atual DECIMAL(10,2) DEFAULT 0.00,
    prazo DATE NOT NULL,
    id_usuario INT NOT NULL,
    CONSTRAINT pk_metas PRIMARY KEY (id_metas),
    CONSTRAINT fk_metas_usuario FOREIGN KEY (id_usuario) 
        REFERENCES usuario(id_usuario) ON DELETE CASCADE
);

-- 6. Tabela de Reserva de Emergência (Relacionamento 1:1 com Usuario)
CREATE TABLE reserva_emergencia (
    id_reserva INT AUTO_INCREMENT,
    valor_acumulado DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    id_usuario INT UNIQUE NOT NULL,
    CONSTRAINT pk_reserva PRIMARY KEY (id_reserva),
    CONSTRAINT fk_reserva_usuario FOREIGN KEY (id_usuario) 
        REFERENCES usuario(id_usuario) ON DELETE CASCADE
);

-- 7. Tabela de Assinaturas (Relacionamento 1:N com Usuario)
CREATE TABLE assinaturas (
    id_assinaturas INT AUTO_INCREMENT,
    assinatura VARCHAR(45) NOT NULL,
    cartao_vinculo VARCHAR(45) NOT NULL,
    fechamento_fatura DATE NOT NULL,
    valor_assinatura DECIMAL(10,2) NOT NULL,
    id_usuario INT NOT NULL,
    CONSTRAINT pk_assinaturas PRIMARY KEY (id_assinaturas),
    CONSTRAINT fk_assinaturas_usuario FOREIGN KEY (id_usuario) 
        REFERENCES usuario(id_usuario) ON DELETE CASCADE
);

-- 8. Tabela de Relatórios (Relacionamento 1:N com Usuario)
CREATE TABLE relatorios (
    id_relatorio INT AUTO_INCREMENT,
    nome_relatorio VARCHAR(45) NOT NULL,
    mes_referencia INT NOT NULL,
    ano_referencia INT NOT NULL,
    total_despesas DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    total_receitas DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    saldo_periodo DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    data_geracao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status_fechamento VARCHAR(20) NOT NULL, -- 'CONCLUÍDO' ou 'EM_ABERTO'
    id_usuario INT NOT NULL,
    CONSTRAINT pk_relatorios PRIMARY KEY (id_relatorio),
    CONSTRAINT fk_relatorios_usuario FOREIGN KEY (id_usuario) 
        REFERENCES usuario(id_usuario) ON DELETE CASCADE
);`,

  usuarioJava: `package com.projeto.financaspessoal.models;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "usuario")
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_usuario")
    private Long idUsuario;

    @Column(name = "nome_usuario", length = 45, nullable = false)
    private String nomeUsuario;

    @Column(name = "email", length = 100, unique = true, nullable = false)
    private String email;

    @Column(name = "senha", length = 255, nullable = false)
    private String senha; // Salva criptografada com BCrypt

    // Getters and Setters
    public Long getIdUsuario() { return idUsuario; }
    public void setIdUsuario(Long idUsuario) { this.idUsuario = idUsuario; }

    public String getNomeUsuario() { return nomeUsuario; }
    public void setNomeUsuario(String nomeUsuario) { this.nomeUsuario = nomeUsuario; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getSenha() { return senha; }
    public void setSenha(String senha) { this.senha = senha; }
}`,

  despesaJava: `package com.projeto.financaspessoal.models;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "despesas")
public class Despesa {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_despesas")
    private Long idDespesa;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal valor;

    @Column(nullable = false)
    private LocalDate data;

    @Column(name = "teto_gasto")
    private Integer tetoGasto;

    @Column(name = "tipo_despesa", length = 20, nullable = false)
    private String tipoDespesa; // "Fixa" ou "Variável"

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_usuario", nullable = false)
    private Usuario usuario;

    // Getters and Setters
    public Long getIdDespesa() { return idDespesa; }
    public void setIdDespesa(Long idDespesa) { this.idDespesa = idDespesa; }

    public BigDecimal getValor() { return valor; }
    public void setValor(BigDecimal valor) { this.valor = valor; }

    public LocalDate getData() { return data; }
    public void setData(LocalDate data) { this.data = data; }

    public Integer getTetoGasto() { return tetoGasto; }
    public void setTetoGasto(Integer tetoGasto) { this.tetoGasto = tetoGasto; }

    public String getTipoDespesa() { return tipoDespesa; }
    public void setTipoDespesa(String tipoDespesa) { this.tipoDespesa = tipoDespesa; }

    public Usuario getUsuario() { return usuario; }
    public void setUsuario(Usuario usuario) { this.usuario = usuario; }
}`,

  alertaServiceJava: `package com.projeto.financaspessoal.services;

import com.projeto.financaspessoal.models.Despesa;
import com.projeto.financaspessoal.repositories.DespesaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class AlertaService {

    @Autowired
    private DespesaRepository despesaRepository;

    /**
     * LÓGICA DE NEGÓCIO: Verifica se o total de despesas variáveis do usuário 
     * atingiu ou ultrapassou 80% ou 100% do teto definido de gastos variáveis.
     */
    public String verificarTetoGastosVariaveis(Long idUsuario, Integer tetoDefinido) {
        if (tetoDefinido == null || tetoDefinido <= 0) {
            return "Nenhum teto de gastos definido para este usuário.";
        }

        LocalDate inicioMes = LocalDate.now().withDayOfMonth(1);
        LocalDate fimMes = LocalDate.now().withWithLastDayOfMonth();

        // Busca todas as despesas variáveis do usuário no mês atual
        List<Despesa> despesasVariaveis = despesaRepository
            .findByUsuarioIdAndTipoDespesaAndDataBetween(idUsuario, "Variável", inicioMes, fimMes);

        BigDecimal totalGasto = despesasVariaveis.stream()
            .map(Despesa::getValor)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal teto = BigDecimal.valueOf(tetoDefinido);
        BigDecimal limite80Percent = teto.multiply(BigDecimal.valueOf(0.8));

        if (totalGasto.compareTo(teto) >= 0) {
            return "ALERTA CRÍTICO (100%): Seus gastos variáveis de R$ " + totalGasto + 
                   " atingiram ou superaram o teto de R$ " + teto + "!";
        } else if (totalGasto.compareTo(limite80Percent) >= 0) {
            return "AVISO DE ATENÇÃO (80%): Seus gastos variáveis acumulados estão em R$ " + totalGasto + 
                   " (80% ou mais do teto limite de R$ " + teto + "). Recomenda-se cautela!";
        }

        return "Gastos sob controle. Você utilizou R$ " + totalGasto + " de R$ " + teto + " (Teto de Gastos).";
    }
}`,

  securityConfigJava: `package com.projeto.financaspessoal.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class SecurityConfig {

    /**
     * EXIGÊNCIA DE SEGURANÇA (RNF): Fornece o codificador BCrypt 
     * para criptografia forte de senhas de usuários antes de salvar no banco.
     */
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}`,

  repositoryJava: `package com.projeto.financaspessoal.repositories;

import com.projeto.financaspessoal.models.Despesa;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface DespesaRepository extends JpaRepository<Despesa, Long> {
    
    // Busca despesas filtradas por Usuário, Tipo (Fixa/Variável) e intervalo de datas
    List<Despesa> findByUsuarioIdAndTipoDespesaAndDataBetween(
        Long idUsuario, 
        String tipoDespesa, 
        LocalDate dataInicio, 
        LocalDate dataFim
    );
}`,

  controllerJava: `package com.projeto.financaspessoal.controllers;

import com.projeto.financaspessoal.models.Despesa;
import com.projeto.financaspessoal.services.AlertaService;
import com.projeto.financaspessoal.repositories.DespesaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/despesas")
@CrossOrigin(origins = "*") // Permite integração simples com o Front-end
public class DespesaController {

    @Autowired
    private DespesaRepository despesaRepository;

    @Autowired
    private AlertaService alertaService;

    @PostMapping("/adicionar")
    public ResponseEntity<Despesa> salvarDespesa(@RequestBody Despesa despesa) {
        Despesa despesaSalva = despesaRepository.save(despesa);
        return ResponseEntity.ok(despesaSalva);
    }

    @GetMapping("/verificar-teto/{idUsuario}")
    public ResponseEntity<String> verificarTeto(@PathVariable Long idUsuario, @RequestParam Integer teto) {
        String resultadoAlerta = alertaService.verificarTetoGastosVariaveis(idUsuario, teto);
        return ResponseEntity.ok(resultadoAlerta);
    }
}`
};
