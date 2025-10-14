```mermaid
flowchart TD
    %% Início do Processo Hospital
    START([Início - Cadastro Hospital]) --> VERIFICAR_HOSPITAL{Hospital existe no sistema?}
    
    %% Processo de Cadastro Inicial do Hospital
    VERIFICAR_HOSPITAL -->|Não| FORM_HOSPITAL[Preencher Formulário do Hospital]
    FORM_HOSPITAL --> INSERIR_DADOS[Inserir dados obrigatórios]
    
    %% Validação dos Dados do Hospital
    INSERIR_DADOS --> VALIDAR_CNPJ{CNPJ válido?}
    VALIDAR_CNPJ -->|Não| ERRO_CNPJ[Erro: CNPJ inválido]
    ERRO_CNPJ --> FORM_HOSPITAL
    
    VALIDAR_CNPJ -->|Sim| VERIFICAR_CNPJ_UNICO{CNPJ já existe?}
    VERIFICAR_CNPJ_UNICO -->|Sim| ERRO_CNPJ_DUPLICADO[Erro: CNPJ já cadastrado]
    ERRO_CNPJ_DUPLICADO --> FORM_HOSPITAL
    
    VERIFICAR_CNPJ_UNICO -->|Não| VALIDAR_EMAIL{Email válido?}
    VALIDAR_EMAIL -->|Não| ERRO_EMAIL[Erro: Email inválido]
    ERRO_EMAIL --> FORM_HOSPITAL
    
    VALIDAR_EMAIL -->|Sim| VERIFICAR_EMAIL_UNICO{Email já existe?}
    VERIFICAR_EMAIL_UNICO -->|Sim| ERRO_EMAIL_DUPLICADO[Erro: Email já cadastrado]
    ERRO_EMAIL_DUPLICADO --> FORM_HOSPITAL
    
    %% Validação de Campos Obrigatórios
    VERIFICAR_EMAIL_UNICO -->|Não| VALIDAR_CAMPOS_OBRIGATORIOS{Todos os campos preenchidos?}
    VALIDAR_CAMPOS_OBRIGATORIOS -->|Não| ERRO_CAMPOS[Erro: Campos obrigatórios]
    ERRO_CAMPOS --> FORM_HOSPITAL
    
    %% Criação do Hospital no Banco de Dados
    VALIDAR_CAMPOS_OBRIGATORIOS -->|Sim| PREPARAR_DADOS[Preparar dados para BD]
    PREPARAR_DADOS --> GERAR_UUID[Gerar UUID do Hospital]
    GERAR_UUID --> TIMESTAMP[Adicionar timestamps]
    TIMESTAMP --> SALVAR_HOSPITAL[Salvar Hospital no BD]
    
    %% Verificação de Sucesso
    SALVAR_HOSPITAL --> VERIFICAR_SALVAMENTO{Salvamento bem-sucedido?}
    VERIFICAR_SALVAMENTO -->|Não| ERRO_BD[Erro no banco de dados]
    ERRO_BD --> FORM_HOSPITAL
    
    VERIFICAR_SALVAMENTO -->|Sim| HOSPITAL_CRIADO[Hospital cadastrado com sucesso]
    
    %% Hospital já existe - Acesso direto
    VERIFICAR_HOSPITAL -->|Sim| HOSPITAL_EXISTENTE[Hospital já configurado]
    HOSPITAL_EXISTENTE --> VERIFICAR_STATUS{Hospital ativo?}
    VERIFICAR_STATUS -->|Não| ATIVAR_HOSPITAL[Reativar Hospital]
    ATIVAR_HOSPITAL --> HOSPITAL_ATIVO[Hospital Ativo]
    VERIFICAR_STATUS -->|Sim| HOSPITAL_ATIVO
    
    %% Finalização
    HOSPITAL_CRIADO --> HOSPITAL_ATIVO
    HOSPITAL_ATIVO --> CONFIGURAR_DIRETOR[Configurar Diretor do Hospital]
    CONFIGURAR_DIRETOR --> SISTEMA_PRONTO[Sistema Pronto para Uso]
    SISTEMA_PRONTO --> FIM([Fim do Processo Hospital])
    
    %% Campos obrigatórios do Hospital (comentário)
    %% nome, rua, bairro, cidade, uf, telefone, email, cnpj
    
    %% Estilos
    classDef startEnd fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef process fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef decision fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef error fill:#ffebee,stroke:#b71c1c,stroke-width:2px
    classDef success fill:#e8f5e8,stroke:#2e7d32,stroke-width:2px
    
    class START,FIM startEnd
    class FORM_HOSPITAL,INSERIR_DADOS,PREPARAR_DADOS,GERAR_UUID,TIMESTAMP,SALVAR_HOSPITAL,ATIVAR_HOSPITAL process
    class VERIFICAR_HOSPITAL,VALIDAR_CNPJ,VERIFICAR_CNPJ_UNICO,VALIDAR_EMAIL,VERIFICAR_EMAIL_UNICO,VALIDAR_CAMPOS_OBRIGATORIOS,VERIFICAR_SALVAMENTO,VERIFICAR_STATUS decision
    class ERRO_CNPJ,ERRO_CNPJ_DUPLICADO,ERRO_EMAIL,ERRO_EMAIL_DUPLICADO,ERRO_CAMPOS,ERRO_BD error
    class HOSPITAL_CRIADO,HOSPITAL_EXISTENTE,HOSPITAL_ATIVO,SISTEMA_PRONTO success
```