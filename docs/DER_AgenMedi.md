```mermaid
erDiagram
    HOSPITAL {
      int hospital_id PK
      int diretor_id FK
      string nome
      string rua
      string bairro
      string cidade
      string uf
      string telefone
      string email
      string cnpj
      datetime criado_em
      datetime atualizado_em
    }

    USUARIO {
      int usuario_id PK
      int hospital_id FK
      int diretor_id FK
      int medico_id FK
      int secretario_id FK
      string nome
      string email
      string senha
      string cpf
      string telefone
      string tipo_usuario
      datetime criado_em
      datetime atualizado_em
      boolean ativo
    }

    DIRETOR {
      int diretor_id PK
      int usuario_id FK
      datetime data_criacao
    }
    
    ESPECIALIDADE {
      int especialidade_id PK
      string nome
      string descricao
      datetime criado_em
      datetime atualizado_em
    }

    MEDICO {
      int usuario_id FK
      int medico_id PK
      int especialidade_id FK
      int cadastrado_por_secretario_id FK
      string crm
      float valor_consulta
      int duracao_consulta_padrao
    }

    SECRETARIO {
      int secretario_id PK
      int usuario_id FK
      int cadastrado_por_diretor_id FK
      string setor
    }

    PACIENTE {
      int paciente_id PK
      int hospital_id FK
      int cadastrado_por_secretario_id FK
      string nome
      string cpf
      string rg
      date data_nascimento
      string telefone
      string email
      string endereco
      datetime data_cadastro
      boolean ativo
    }

    AGENDA_MEDICO {
      int agenda_id PK
      int medico_id FK
      date data_agenda
      string hora_inicio
      string hora_fim
      boolean disponivel
      string motivo_bloqueio
      datetime data_criacao
    }

    CONSULTA {
      int consulta_id PK
      int paciente_id FK
      int medico_id FK
      int agenda_id FK
      date data_consulta
      string hora_consulta
      string status_consulta
      string observacoes
      float valor
      datetime data_agendamento
      datetime data_atualizacao
      int usuario_agendamento FK
    }

    LEMBRETE {
      int lembrete_id PK
      int consulta_id FK
      string tipo_lembrete
      datetime data_envio
      string status_envio
      string mensagem
      int tentativas
    }

    RELATORIO {
      int relatorio_id PK
      int hospital_id FK
      int secretario_id FK
      int medico_id FK
      string tipo_relatorio
      date data_inicio
      date data_fim
      datetime criado_em
      datetime atualizado_em
      string arquivo_caminho
    }
```