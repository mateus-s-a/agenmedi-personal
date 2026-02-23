# Documentação dos Diagramas de Processos de Negócio (BPMN 2.0)

---

## 1. Visão Geral

Este documento descreve os principais processos de negócio do sistema AgenMedi modelados em BPMN 2.0. Os diagramas representam fluxos operacionais essenciais do sistema, desde o cadastro de usuários até o atendimento médico completo.

### 1.1 Arquivos Gerados

| Arquivo | Processo | Complexidade |
|---------|----------|--------------|
| `processo-cadastro-usuario.bpmn` | Cadastro de Usuário | Média |
| `processo-configuracao-agenda.bpmn` | Configuração de Agenda Médica | Média |
| `processo-agendamento-consulta.bpmn` | Agendamento de Consulta | Alta |
| `processo-atendimento-medico.bpmn` | Atendimento Médico | Alta |
| `processo-autenticacao-sistema.bpmn` | Autenticação e Autorização do Sistema | Alta |

---

## 2. Processos Documentados

### 2.1 Processo de Cadastro de Usuário
**Arquivo:** `processo-cadastro-usuario.bpmn`

**Descrição:** Fluxo completo de criação de novos usuários no sistema (Médico, Secretário ou Administrador).

**Atores:**
- Administrador
- Sistema AgenMedi

**Etapas Principais:**
1. Administrador acessa formulário de cadastro
2. Preenche dados do novo usuário
3. Sistema valida unicidade de email e CPF
4. Cria registro de usuário e perfil específico
5. Envia credenciais por email

**Decisões Críticas:**
- Tipo de usuário (MEDICO, SECRETARIO, ADMIN)
- Email já cadastrado? (Sim → Erro / Não → Continuar)
- CPF já cadastrado? (Sim → Erro / Não → Continuar)

---

### 2.2 Processo de Configuração de Agenda Médica
**Arquivo:** `processo-configuracao-agenda.bpmn`

**Descrição:** Médico define sua disponibilidade semanal de atendimento (dias, horários e intervalos).

**Atores:**
- Médico
- Sistema AgenMedi

**Etapas Principais:**
1. Médico acessa seção de agenda
2. Seleciona dia da semana
3. Define horários de início/fim e pausa para almoço
4. Sistema valida conflitos e consistência
5. Salva configuração de agenda

**Decisões Críticas:**
- Agenda já existe para este dia? (Sim → Erro / Não → Criar)
- Horários válidos? (Sim → Continuar / Não → Erro)

---

### 2.3 Processo de Agendamento de Consulta
**Arquivo:** `processo-agendamento-consulta.bpmn`

**Descrição:** Processo mais complexo do sistema. Secretário agenda consulta verificando disponibilidade, agenda do médico e conflitos de horário.

**Atores:**
- Secretário
- Sistema AgenMedi
- Paciente

**Etapas Principais:**
1. Secretário acessa tela de agendamento
2. Busca/cadastra paciente
3. Seleciona médico e data/horário
4. Sistema verifica agenda do médico para o dia
5. Sistema verifica conflitos de horário
6. Calcula horário de término automaticamente
7. Cria consulta com status AGENDADA
8. Notifica paciente

**Decisões Críticas:**
- Paciente já cadastrado? (Sim → Prosseguir / Não → Cadastrar)
- Médico possui agenda configurada? (Sim → Prosseguir / Não → Erro)
- Horário disponível? (Sim → Criar / Não → Erro)

---

### 2.4 Processo de Atendimento Médico
**Arquivo:** `processo-atendimento-medico.bpmn`

**Descrição:** Fluxo completo de atendimento desde a visualização da agenda até a finalização com registro de observações e relatório.

**Atores:**
- Médico
- Sistema AgenMedi
- Paciente

**Etapas Principais:**
1. Médico visualiza consultas do dia
2. Seleciona consulta e visualiza histórico do paciente
3. Inicia atendimento presencial
4. Realiza consulta (anamnese, exame, diagnóstico)
5. Registra observações no sistema
6. Cria relatório médico (opcional)
7. Finaliza consulta (status → REALIZADA)

**Decisões Críticas:**
- Paciente compareceu? (Sim → Atender / Não → Marcar falta)
- Criar relatório médico? (Sim → Criar / Não → Apenas observações)

---

### 2.5 Processo de Autenticação do Sistema
**Arquivo:** `processo-autenticacao-sistema.bpmn`

**Descrição:** Processo de autenticação e autorização do sistema.

**Atores:**
- Módulo de Autenticação e Autorização
- Usuário

**Etapas Principais:**
1. Módulo de Autenticação e Autorização recebe requisição de autenticação
2. Módulo de Autenticação e Autorização valida credenciais do usuário
3. Módulo de Autenticação e Autorização gera token JWT
4. Módulo de Autenticação e Autorização retorna token JWT

**Decisões Críticas:**
- Credenciais inválidas? (Sim → Erro / No → Continuar)
- Token JWT gerado com sucesso? (Sim → Retornar token / Não → Erro)

---

## 3. Padrões e Convenções

### 3.1 Nomenclatura
- **IDs de elementos:** Padrão `TipoElemento_NomeDescritivo` (ex: `Task_BuscarPaciente`)
- **Flows:** Padrão `Flow_OrigemDestino` (ex: `Flow_M01`, `Flow_S02`)
- **Gateways:** Nomes no formato de pergunta (ex: "Paciente já cadastrado?")

### 3.2 Atores (Participants/Lanes)
- **Médico:** Profissional responsável por atendimentos
- **Secretário:** Responsável por agendamentos
- **Administrador:** Gerencia cadastros e configurações
- **Sistema AgenMedi:** Executa validações e operações no banco
- **Paciente:** Recebe serviços (presença física ou notificações)

### 3.3 Status de Consulta
- `AGENDADA`: Consulta criada e confirmada
- `CONFIRMADA`: Médico iniciou atendimento
- `REALIZADA`: Consulta finalizada com sucesso
- `NAO_COMPARECEU`: Paciente não compareceu
