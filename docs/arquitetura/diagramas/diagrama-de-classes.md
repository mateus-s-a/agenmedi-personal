# Diagrama de Classes - Sistema AgenMedi

## Resumo

Este diagrama de classes representa o modelo de domínio do **AgenMedi**, um Sistema de Gerenciamento de Agenda de Consultas Médicas desenvolvido com arquitetura full-stack (NestJS + React + PostgreSQL + Prisma). O diagrama ilustra a estrutura hierárquica de usuários do sistema, onde a classe base `Usuario` é especializada em três perfis distintos: `Diretor`, `Secretario` e `Medico`, cada um com suas responsabilidades específicas e relacionamentos com outras entidades do sistema.

A arquitetura `backend` utiliza padrões como Repository Pattern (implícito via **Prisma**), DTO Pattern para transferência de dados, e autorização baseada em roles com JWT. O diagrama foca nas 16 classes principais do sistema, priorizando clareza visual e representação fiel ao schema do banco de dados, sem sobrecarregar com detalhes de implementação de controllers ou middlewares.

<br>

## Visão Geral da Arquitetura

O diagrama representa três camadas essenciais do sistema:
- **Domínio** (entidades de negócio como `Usuario`, `Hospital`, `Consulta`),
- **Enumerações** (tipos controlados como `Cargo`, `StatusConsulta`, `DiaSemana`) e
- **Configurações** (`AgendaConfig` para gerenciamento de horários).

A camada de domínio concentra-se nas entidades mapeadas no **Prisma Schema** (`schema.prisma`), garantindo que o diagrama reflita fielmente a estrutura do banco de dados **PostgreSQL**.

As tecnologias representadas incluem ([Tecnologias e Frameworks](arquitetura/tecnologias-e-frameworks.md)):
- **NestJS** para estruturação modular do backend com services e controllers,
- **Prisma ORM** para acesso type-safe ao banco de dados com migrations automáticas,
- **PostgreSQL** como SGBD relacional.

<br>

## Diagrama de Classes

```mermaid
classDiagram
    %% ==========================================
    %% ENUMERAÇÕES
    %% ==========================================
    class Cargo {
        <<enumeration>>
        DIRETOR
        SECRETARIO
        MEDICO
    }

    class StatusConsulta {
        <<enumeration>>
        AGENDADA
        CONFIRMADA
        CANCELADA
        REALIZADA
        NAO_COMPARECEU
    }

    class DiaSemana {
        <<enumeration>>
        DOMINGO
        SEGUNDA
        TERCA
        QUARTA
        QUINTA
        SEXTA
        SABADO
    }

    %% ==========================================
    %% ENTIDADE BASE (ABSTRATA)
    %% ==========================================
    class Usuario {
        <<entity>>
        -String id
        -String nome
        -String email
        -String senha
        -String cpf
        -String telefone
        -Cargo cargo
        -Boolean ativo
        -String genero
        -String hospitalId
        -DateTime criadoEm
        -DateTime atualizadoEm
        +autenticar()
        +atualizarDados()
        +desativar()
    }

    %% ==========================================
    %% ESPECIALIZAÇÕES DE USUARIO
    %% ==========================================
    class Diretor {
        <<entity>>
        -String id
        -String usuarioId
        +gerenciarHospital()
        +criarUsuario()
        +excluirUsuario()
        +listarEquipe()
    }

    class Secretario {
        <<entity>>
        -String id
        -String usuarioId
        +cadastrarPaciente()
        +agendarConsulta()
        +pesquisarMedico()
        +editarPaciente()
    }

    class Medico {
        <<entity>>
        -String id
        -String crm
        -String usuarioId
        -String especialidade
        -Float valorConsulta
        -Int duracaoConsulta
        +visualizarAgenda()
        +atenderPaciente()
        +configurarHorarios()
        +listarConsultas()
    }

    %% ==========================================
    %% ENTIDADES DE DOMÍNIO
    %% ==========================================
    class Paciente {
        <<entity>>
        -String id
        -String nome
        -String email
        -String cpf
        -String telefone
        -String genero
        -DateTime dataNascimento
        -DateTime dataCadastro
        -String cadastradoPorSecretarioId
        -String hospitalId
        +visualizarHistorico()
        +agendarConsulta()
    }

    class Hospital {
        <<entity>>
        -String id
        -String nome
        -String cnpj
        -String email
        -String telefone
        -String rua
        -String bairro
        -String cidade
        -String uf
        -DateTime criadoEm
        -DateTime atualizadoEm
        +adicionarUsuario()
        +listarMedicos()
        +listarPacientes()
    }

    class AgendaConfig {
        <<entity>>
        -String id
        -DiaSemana diaSemana
        -String horarioInicio
        -String horarioFim
        -String almocoInicio
        -String almocoFim
        -String medicoId
        -DateTime criadoEm
        -DateTime atualizadoEm
        +validarHorarios()
        +verificarConflitos()
    }

    class Consulta {
        <<entity>>
        -String id
        -DateTime dataHoraInicio
        -DateTime dataHoraFim
        -String observacoes
        -StatusConsulta status
        -String medicoId
        -String pacienteId
        -String agendadoPorId
        -String hospitalId
        -DateTime criadoEm
        -DateTime atualizadoEm
        +confirmar()
        +cancelar()
        +finalizar()
        +reagendar()
    }

    %% ==========================================
    %% RELACIONAMENTOS - HERANÇA
    %% ==========================================
    Usuario <|-- Diretor : herda
    Usuario <|-- Secretario : herda
    Usuario <|-- Medico : herda

    %% ==========================================
    %% RELACIONAMENTOS - COMPOSIÇÃO E ASSOCIAÇÃO
    %% ==========================================
    Hospital "1" *-- "0..*" Usuario : emprega
    Hospital "1" o-- "0..*" Paciente : atende
    Hospital "1" o-- "0..*" Consulta : realiza

    Medico "1" *-- "0..*" AgendaConfig : possui
    Medico "1" --> "0..*" Consulta : atende

    Secretario "1" --> "0..*" Paciente : cadastra
    Secretario "1" --> "0..*" Consulta : agenda

    Paciente "1" --> "0..*" Consulta : participa

    %% ==========================================
    %% RELACIONAMENTOS - ENUMS
    %% ==========================================
    Usuario --> Cargo : define cargo
    Consulta --> StatusConsulta : possui status
    AgendaConfig --> DiaSemana : refere-se ao dia
```

<br>

## Descrição das Classes

### `Usuario` (Abstrata)

Classe base para todos os usuários do sistema, implementando autenticação via **JWT** e gerenciamento de dados pessoais. Não pode ser instanciada diretamente, servindo como template para os três perfis de usuário (`Diretor`, `Médico`, `Secretário`). Mantém a relação com o `Hospital` empregador e armazena credenciais criptografadas (**hash bcrypt**). A flag ativo permite soft delete de usuários.

### `Diretor`

Perfil administrativo responsável pela gestão completa do hospital. Possui permissões exclusivas para criar e excluir outros usuários (**médicos** e **secretários**), além de visualizar relatórios gerenciais. Herda de `Usuario` e mantém vínculo one-to-one com a tabela de usuários através de `usuarioId`. Um hospital deve ter pelo menos um diretor cadastrado durante o registro inicial.

### `Secretario`

Gerencia o fluxo de pacientes e agendamentos de consultas. Responsável pelo cadastro de novos pacientes no sistema, pesquisa de médicos por especialidade e criação de consultas. Mantém rastreabilidade através do campo `cadastradoPorSecretarioId` em `Paciente`, permitindo auditorias de quem registrou cada paciente.

### `Medico`

Realiza consultas médicas e configura sua própria agenda de atendimentos através de `AgendaConfig`. Cada médico possui um **CRM** único (validado no `backend`), define seu valor de consulta e duração padrão por atendimento. A especialidade médica é armazenada como `string` (sem tabela normalizada de `Especialidade` no schema atual). O médico visualiza sua agenda e lista de consultas filtradas por data.

### `Paciente`

Representa os pacientes atendidos no hospital, com informações pessoais completas (**CPF**, **email**, **telefone**, **data de nascimento**). Mantém vínculo com o `Secretário` que realizou o cadastro inicial e o `Hospital` de atendimento. Não possui credenciais de login próprias - o acesso ao histórico é gerenciado através dos profissionais de saúde.

### `Hospital`

Instituição de saúde que centraliza todos os **usuários**, **pacientes** e **consultas** do sistema. Contém informações completas de **endereço** (**rua**, **bairro**, **cidade**, **UF**) e **contato**. Um hospital pode ter múltiplos **diretores**, **secretários**, **médicos** e **pacientes** vinculados. A arquitetura multitenancy permite que o sistema suporte múltiplos hospitais independentes.

### `AgendaConfig`

Gerencia os horários de disponibilidade de cada médico por dia da semana. Permite configurar horário de **início/fim** do expediente e intervalo de almoço. Múltiplas configurações podem existir para o mesmo **médico** (*ex: segunda-feira das 8h às 12h e das 14h às 18h*). O sistema valida conflitos de horários e gera slots disponíveis para agendamento baseado nestas configurações.

### `Consulta`

Representa um agendamento confirmado entre **paciente** e **médico** em **data/hora** específica. Armazena data de início e fim (calculada com base em `duracaoConsulta` do **médico**), observações do atendimento e status atual (`enum StatusConsulta`). Mantém referências ao **secretário** que agendou (auditoria), ao **hospital** onde será realizada, e suporta operações de confirmação, cancelamento e finalização com mudança de status.

<br>

## Relacionamentos Principais

| **Relacionamento**                      | **Tipo**       | **Cardinalidade** | **Descrição**                                                                        |
| ----------------------------------- | ---------- | ------------- | -------------------------------------------------------------------------------- |
| `Usuario` → `Diretor`/`Medico`/`Secretario` | Herança    | *1:1*           | Especialização de usuários por cargo, implementada via `onDelete: Cascade` no Prisma |
| `Hospital` → `Usuario`                  | Composição | *1:N*           | `Hospital` emprega múltiplos usuários com cargos diferentes                        |
| `Hospital` → `Paciente`                 | Agregação  | *1:N*           | `Hospital` atende múltiplos pacientes, mas paciente pode existir sem hospital      |
| `Hospital` → `Consulta`                 | Agregação  | *1:N*           | `Hospital` realiza múltiplas consultas, mantém histórico completo                  |
| `Medico` → `AgendaConfig`               | Composição | *1:N*           | `Medico` possui múltiplas configurações de agenda (uma por dia da semana)          |
| `Medico` → `Consulta`                   | Associação | *1:N*           | `Medico` atende múltiplas consultas ao longo do tempo                              |
| `Secretario` → `Paciente`               | Associação | *1:N*           | `Secretario` cadastra múltiplos pacientes (rastreabilidade)                        |
| `Secretario` → `Consulta`               | Associação | *1:N*           | `Secretario` agenda múltiplas consultas                                            |
| `Paciente` → `Consulta`                 | Associação | *1:N*           | `Paciente` pode ter múltiplas consultas no histórico                               |
| `Usuario` → `Cargo`                     | Uso        | *N:1*           | Todo usuário possui exatamente um cargo (`enum`)                                   |
| `Consulta` → `StatusConsulta`           | Uso        | *N:1*           | Toda consulta possui um status atual (`enum`)                                      |
| `AgendaConfig` → `DiaSemana`            | Uso        | *N:1*           | Cada configuração refere-se a um dia da semana (`enum`)                            |

