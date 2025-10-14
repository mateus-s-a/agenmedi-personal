```mermaid
flowchart LR
    %% Início do Processo Diretor
    START([Login como Diretor]) --> AUTENTICAR{Credenciais válidas?}
    AUTENTICAR -->|Não| LOGIN_ERRO[Erro de autenticação]
    LOGIN_ERRO --> START
    
    AUTENTICAR -->|Sim| VERIFICAR_CARGO{Cargo = DIRETOR?}
    VERIFICAR_CARGO -->|Não| ACESSO_NEGADO[Acesso negado]
    ACESSO_NEGADO --> START
    
    VERIFICAR_CARGO -->|Sim| DASHBOARD_DIRETOR[Dashboard do Diretor]
    
    %% Opções do Dashboard do Diretor
    DASHBOARD_DIRETOR --> OPCOES_DIRETOR{Escolher ação}
    OPCOES_DIRETOR --> CADASTRAR_MEDICO[Cadastrar Médico]
    OPCOES_DIRETOR --> CADASTRAR_SECRETARIO[Cadastrar Secretário]
    OPCOES_DIRETOR --> GERENCIAR_HOSPITAL[Gerenciar Hospital]
    OPCOES_DIRETOR --> VISUALIZAR_RELATORIOS[Visualizar Relatórios]
    OPCOES_DIRETOR --> LOGOUT_DIRETOR[Fazer Logout]
    
    %% === PROCESSO DE CADASTRO DE MÉDICO ===
    CADASTRAR_MEDICO --> FORM_MEDICO[Formulário de Cadastro Médico]
    FORM_MEDICO --> DADOS_USUARIO_MEDICO[Preencher dados do usuário]
    DADOS_USUARIO_MEDICO --> DADOS_ESPECIFICOS_MEDICO[Preencher dados específicos]
    
    %% Validações do Médico
    DADOS_ESPECIFICOS_MEDICO --> VALIDAR_CPF_MEDICO{CPF válido e único?}
    VALIDAR_CPF_MEDICO -->|Não| ERRO_CPF_MEDICO[Erro: CPF inválido/duplicado]
    ERRO_CPF_MEDICO --> FORM_MEDICO
    
    VALIDAR_CPF_MEDICO -->|Sim| VALIDAR_EMAIL_MEDICO{Email válido e único?}
    VALIDAR_EMAIL_MEDICO -->|Não| ERRO_EMAIL_MEDICO[Erro: Email inválido/duplicado]
    ERRO_EMAIL_MEDICO --> FORM_MEDICO
    
    VALIDAR_EMAIL_MEDICO -->|Sim| VALIDAR_CRM{CRM válido e único?}
    VALIDAR_CRM -->|Não| ERRO_CRM[Erro: CRM inválido/duplicado]
    ERRO_CRM --> FORM_MEDICO
    
    VALIDAR_CRM -->|Sim| VALIDAR_ESPECIALIDADE{Especialidade selecionada?}
    VALIDAR_ESPECIALIDADE -->|Não| ERRO_ESPECIALIDADE[Erro: Selecionar especialidade]
    ERRO_ESPECIALIDADE --> FORM_MEDICO
    
    %% Criação do Médico
    VALIDAR_ESPECIALIDADE -->|Sim| HASH_SENHA_MEDICO[Criptografar senha]
    HASH_SENHA_MEDICO --> CRIAR_USUARIO_MEDICO[Criar usuário no BD]
    CRIAR_USUARIO_MEDICO --> CRIAR_MEDICO_BD[Criar médico no BD]
    CRIAR_MEDICO_BD --> MEDICO_CRIADO[Médico cadastrado com sucesso]
    MEDICO_CRIADO --> NOTIFICAR_MEDICO[Notificar médico por email]
    NOTIFICAR_MEDICO --> DASHBOARD_DIRETOR
    
    %% === PROCESSO DE CADASTRO DE SECRETÁRIO ===
    CADASTRAR_SECRETARIO --> FORM_SECRETARIO[Formulário de Cadastro Secretário]
    FORM_SECRETARIO --> DADOS_USUARIO_SECRETARIO[Preencher dados do usuário]
    
    %% Validações do Secretário
    DADOS_USUARIO_SECRETARIO --> VALIDAR_CPF_SEC{CPF válido e único?}
    VALIDAR_CPF_SEC -->|Não| ERRO_CPF_SEC[Erro: CPF inválido/duplicado]
    ERRO_CPF_SEC --> FORM_SECRETARIO
    
    VALIDAR_CPF_SEC -->|Sim| VALIDAR_EMAIL_SEC{Email válido e único?}
    VALIDAR_EMAIL_SEC -->|Não| ERRO_EMAIL_SEC[Erro: Email inválido/duplicado]
    ERRO_EMAIL_SEC --> FORM_SECRETARIO
    
    %% Criação do Secretário
    VALIDAR_EMAIL_SEC -->|Sim| HASH_SENHA_SEC[Criptografar senha]
    HASH_SENHA_SEC --> CRIAR_USUARIO_SEC[Criar usuário no BD]
    CRIAR_USUARIO_SEC --> CRIAR_SECRETARIO_BD[Criar secretário no BD]
    CRIAR_SECRETARIO_BD --> SECRETARIO_CRIADO[Secretário cadastrado com sucesso]
    SECRETARIO_CRIADO --> NOTIFICAR_SECRETARIO[Notificar secretário por email]
    NOTIFICAR_SECRETARIO --> DASHBOARD_DIRETOR
    
    %% === GERENCIAR HOSPITAL ===
    GERENCIAR_HOSPITAL --> OPCOES_HOSPITAL{Opções do Hospital}
    OPCOES_HOSPITAL --> EDITAR_DADOS_HOSPITAL[Editar dados do hospital]
    OPCOES_HOSPITAL --> LISTAR_USUARIOS[Listar usuários do hospital]
    OPCOES_HOSPITAL --> GERENCIAR_ESPECIALIDADES[Gerenciar especialidades]
    OPCOES_HOSPITAL --> CONFIGURACOES[Configurações gerais]
    
    EDITAR_DADOS_HOSPITAL --> VALIDAR_ALTERACOES{Alterações válidas?}
    VALIDAR_ALTERACOES -->|Não| ERRO_ALTERACOES[Erro nas alterações]
    ERRO_ALTERACOES --> EDITAR_DADOS_HOSPITAL
    VALIDAR_ALTERACOES -->|Sim| SALVAR_ALTERACOES[Salvar alterações]
    SALVAR_ALTERACOES --> DASHBOARD_DIRETOR
    
    LISTAR_USUARIOS --> FILTRAR_USUARIOS{Filtrar usuários?}
    FILTRAR_USUARIOS -->|Sim| APLICAR_FILTRO_USER[Aplicar filtros]
    FILTRAR_USUARIOS -->|Não| MOSTRAR_TODOS_USERS[Mostrar todos usuários]
    APLICAR_FILTRO_USER --> MOSTRAR_USUARIOS[Exibir lista filtrada]
    MOSTRAR_TODOS_USERS --> MOSTRAR_USUARIOS
    MOSTRAR_USUARIOS --> DASHBOARD_DIRETOR
    
    GERENCIAR_ESPECIALIDADES --> OPCOES_ESPECIALIDADES{Ação especialidades}
    OPCOES_ESPECIALIDADES --> CRIAR_ESPECIALIDADE[Criar nova especialidade]
    OPCOES_ESPECIALIDADES --> EDITAR_ESPECIALIDADE[Editar especialidade]
    OPCOES_ESPECIALIDADES --> DESATIVAR_ESPECIALIDADE[Desativar especialidade]
    
    CRIAR_ESPECIALIDADE --> VALIDAR_NOME_ESP{Nome único?}
    VALIDAR_NOME_ESP -->|Não| ERRO_NOME_ESP[Erro: Nome já existe]
    ERRO_NOME_ESP --> CRIAR_ESPECIALIDADE
    VALIDAR_NOME_ESP -->|Sim| SALVAR_ESPECIALIDADE[Salvar especialidade]
    SALVAR_ESPECIALIDADE --> DASHBOARD_DIRETOR
    
    EDITAR_ESPECIALIDADE --> VALIDAR_EDICAO_ESP{Edição válida?}
    VALIDAR_EDICAO_ESP -->|Não| ERRO_EDICAO_ESP[Erro na edição]
    ERRO_EDICAO_ESP --> EDITAR_ESPECIALIDADE
    VALIDAR_EDICAO_ESP -->|Sim| ATUALIZAR_ESPECIALIDADE[Atualizar especialidade]
    ATUALIZAR_ESPECIALIDADE --> DASHBOARD_DIRETOR
    
    DESATIVAR_ESPECIALIDADE --> CONFIRMAR_DESATIVACAO{Confirmar desativação?}
    CONFIRMAR_DESATIVACAO -->|Não| DASHBOARD_DIRETOR
    CONFIRMAR_DESATIVACAO -->|Sim| VERIFICAR_MEDICOS_ESP{Médicos usando especialidade?}
    VERIFICAR_MEDICOS_ESP -->|Sim| ERRO_DESATIVACAO[Erro: Especialidade em uso]
    ERRO_DESATIVACAO --> DASHBOARD_DIRETOR
    VERIFICAR_MEDICOS_ESP -->|Não| EXECUTAR_DESATIVACAO[Desativar especialidade]
    EXECUTAR_DESATIVACAO --> DASHBOARD_DIRETOR
    
    %% === VISUALIZAR RELATÓRIOS ===
    VISUALIZAR_RELATORIOS --> TIPO_RELATORIO{Tipo de relatório}
    TIPO_RELATORIO --> RELATORIO_USUARIOS[Relatório de usuários]
    TIPO_RELATORIO --> RELATORIO_CONSULTAS[Relatório de consultas]
    TIPO_RELATORIO --> RELATORIO_FINANCEIRO[Relatório financeiro]
    
    RELATORIO_USUARIOS --> GERAR_REL_USUARIOS[Gerar relatório de usuários]
    RELATORIO_CONSULTAS --> GERAR_REL_CONSULTAS[Gerar relatório de consultas]
    RELATORIO_FINANCEIRO --> GERAR_REL_FINANCEIRO[Gerar relatório financeiro]
    
    GERAR_REL_USUARIOS --> EXIBIR_RELATORIO[Exibir relatório]
    GERAR_REL_CONSULTAS --> EXIBIR_RELATORIO
    GERAR_REL_FINANCEIRO --> EXIBIR_RELATORIO
    EXIBIR_RELATORIO --> EXPORTAR_RELATORIO{Exportar relatório?}
    EXPORTAR_RELATORIO -->|Sim| ESCOLHER_FORMATO[Escolher formato]
    EXPORTAR_RELATORIO -->|Não| DASHBOARD_DIRETOR
    ESCOLHER_FORMATO --> GERAR_ARQUIVO[Gerar arquivo]
    GERAR_ARQUIVO --> DOWNLOAD_RELATORIO[Download do relatório]
    DOWNLOAD_RELATORIO --> DASHBOARD_DIRETOR
    
    CONFIGURACOES --> DASHBOARD_DIRETOR
    
    %% Logout
    LOGOUT_DIRETOR --> FIM([Fim da Sessão])
    
    %% Estilos
    classDef startEnd fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef process fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef decision fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef error fill:#ffebee,stroke:#b71c1c,stroke-width:2px
    classDef success fill:#e8f5e8,stroke:#2e7d32,stroke-width:2px
    
    class START,FIM startEnd
    class FORM_MEDICO,FORM_SECRETARIO,CRIAR_USUARIO_MEDICO,CRIAR_MEDICO_BD,CRIAR_USUARIO_SEC,CRIAR_SECRETARIO_BD process
    class AUTENTICAR,VERIFICAR_CARGO,OPCOES_DIRETOR,VALIDAR_CPF_MEDICO,VALIDAR_EMAIL_MEDICO,VALIDAR_CRM decision
    class LOGIN_ERRO,ACESSO_NEGADO,ERRO_CPF_MEDICO,ERRO_EMAIL_MEDICO,ERRO_CRM,ERRO_CPF_SEC,ERRO_EMAIL_SEC error
    class MEDICO_CRIADO,SECRETARIO_CRIADO,DASHBOARD_DIRETOR success
```