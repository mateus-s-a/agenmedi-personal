## Modelo Entidade-Relacionamento do Banco de Dados

```mermaid
erDiagram
    HOSPITAL {
        string id PK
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
        string id PK
        string hospital_id FK
        string nome
        string email
        string senha
        string cpf
        string telefone
        enum cargo
        boolean ativo
        string genero
        datetime criado_em
        datetime atualizado_em
    }

    DIRETOR {
        string id PK
        string usuario_id FK
    }

    SECRETARIO {
        string id PK
        string usuario_id FK
    }

    MEDICO {
        string id PK
        string usuario_id FK
        string especialidade_id FK
        string crm
        float valor_consulta
        int duracao_consulta
    }

    ESPECIALIDADE {
        string id PK
        string nome
        string descricao
        datetime criado_em
        datetime atualizado_em
    }

    PACIENTE {
        string id PK
        string cadastrado_por_secretario_id FK
        string nome
        string email
        string cpf
        string telefone
        string genero
        datetime data_nascimento
        datetime data_cadastro
    }

    RELATORIO {
        string id PK
        string medico_id FK
        string paciente_id FK
        string conteudo
        datetime criado_em
        datetime atualizado_em
    }

    %% Relacionamentos
    HOSPITAL ||--o{ USUARIO : possui
    USUARIO ||--o| DIRETOR : pode_ser
    USUARIO ||--o| SECRETARIO : pode_ser
    USUARIO ||--o| MEDICO : pode_ser
    ESPECIALIDADE ||--o{ MEDICO : possui
    SECRETARIO ||--o{ PACIENTE : cadastra
    MEDICO ||--o{ RELATORIO : cria
    PACIENTE ||--o{ RELATORIO : possui
```