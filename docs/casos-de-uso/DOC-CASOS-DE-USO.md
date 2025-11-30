# Casos de Uso - Sistema AgenMedi

## 1. Introdução

### 1.1 Propósito do Documento

Este documento apresenta a especificação completa dos Casos de Uso do Sistema AgenMedi, descrevendo as interações entre os atores (usuários) e o sistema. A documentação segue as melhores práticas de Engenharia de Software, fornecendo uma base sólida para desenvolvimento, testes e manutenção.

### 1.2 Escopo do Sistema

O AgenMedi permite:

- **Gerenciamento de Hospitais**: Cadastro e administração de dados institucionais
- **Gestão de Usuários**: Controle de Diretores, Secretários e Médicos
- **Cadastro de Pacientes**: Registro e manutenção de dados de pacientes
- **Agendamento de Consultas**: Sistema completo de marcação e controle de consultas
- **Configuração de Agenda**: Definição de horários de atendimento médico
- **Autenticação e Autorização**: Sistema baseado em JWT com controle de permissões por cargo

### 1.3 Tecnologias Utilizadas

**Backend**: NestJS, TypeScript, Prisma ORM, PostgreSQL, JWT  
**Frontend**: React 19, TypeScript, Vite, Tailwind CSS, Radix UI  
**Infraestrutura**: Docker, Docker Compose

---

## 2. Atores do Sistema

### 2.1 Diretor

**Descrição**: Responsável pela administração do hospital e gerenciamento de usuários do sistema.

**Responsabilidades**:
- Cadastrar e gerenciar Hospital
- Criar e excluir usuários (Médicos e Secretários)
- Visualizar lista de usuários do hospital
- Gerenciar configurações institucionais

**Cargo no Sistema**: `DIRETOR`

### 2.2 Secretário

**Descrição**: Responsável pelo atendimento administrativo, gerenciamento de pacientes e agendamento de consultas.

**Responsabilidades**:
- Cadastrar e editar dados de pacientes
- Pesquisar médicos e pacientes
- Visualizar agenda dos médicos
- Agendar consultas médicas
- Gerenciar informações de contato e histórico

**Cargo no Sistema**: `SECRETARIO`

### 2.3 Médico

**Descrição**: Profissional de saúde responsável por realizar consultas e gerar relatórios médicos.

**Responsabilidades**:
- Visualizar agenda própria de consultas
- Consultar dados dos pacientes
- Criar e atualizar relatórios médicos
- Definir e configurar horários de atendimento
- Gerenciar especialidade e valor de consulta

**Cargo no Sistema**: `MEDICO`

### 2.4 Paciente

**Descrição**: Usuário que recebe atendimento médico e possui histórico de consultas no sistema.

**Observação**: O paciente não possui login direto no sistema na versão atual. Acesso é mediado por Secretário.
