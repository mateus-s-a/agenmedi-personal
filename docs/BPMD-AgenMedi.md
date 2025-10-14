```mermaid
flowchart LR
    %% Início do Sistema
    START([Início do Sistema AgenMedi]) --> SETUP_HOSPITAL{Hospital já existe?}
    
    %% Processo de Cadastro Inicial - Hospital e Diretor
    SETUP_HOSPITAL -->|Não| CADASTRO_HOSPITAL[Cadastrar Hospital e Diretor]
    CADASTRO_HOSPITAL --> VALIDAR_DADOS_HOSPITAL{Dados válidos?}
    VALIDAR_DADOS_HOSPITAL -->|Não| ERRO_CADASTRO_HOSPITAL[Exibir erro de validação]
    ERRO_CADASTRO_HOSPITAL --> CADASTRO_HOSPITAL
    VALIDAR_DADOS_HOSPITAL -->|Sim| CRIAR_HOSPITAL[Criar Hospital no BD]
    CRIAR_HOSPITAL --> CRIAR_DIRETOR[Criar Usuário Diretor]
    CRIAR_DIRETOR --> HOSPITAL_ATIVO[Hospital e Diretor Ativos]
    
    %% Acesso ao Sistema
    SETUP_HOSPITAL -->|Sim| LOGIN[Tela de Login]
    HOSPITAL_ATIVO --> LOGIN
    LOGIN --> AUTENTICAR{Credenciais válidas?}
    AUTENTICAR -->|Não| LOGIN_ERRO[Erro de autenticação]
    LOGIN_ERRO --> LOGIN
    AUTENTICAR -->|Sim| VERIFICAR_CARGO{Qual cargo?}
    
    %% Fluxos por Cargo
    VERIFICAR_CARGO -->|Diretor| DASHBOARD_DIRETOR[Dashboard do Diretor]
    VERIFICAR_CARGO -->|Secretário| DASHBOARD_SECRETARIO[Dashboard do Secretário]
    VERIFICAR_CARGO -->|Médico| DASHBOARD_MEDICO[Dashboard do Médico]
    
    %% === PROCESSOS DO DIRETOR ===
    DASHBOARD_DIRETOR --> OPCOES_DIRETOR{Escolher ação}
    OPCOES_DIRETOR --> CADASTRAR_MEDICO[Cadastrar Médico]
    OPCOES_DIRETOR --> CADASTRAR_SECRETARIO[Cadastrar Secretário]
    OPCOES_DIRETOR --> GERENCIAR_HOSPITAL[Gerenciar Hospital]
    
    %% Processo de Cadastro de Médico
    CADASTRAR_MEDICO --> FORM_MEDICO[Preencher dados do Médico]
    FORM_MEDICO --> VALIDAR_MEDICO{Dados válidos?}
    VALIDAR_MEDICO -->|Não| ERRO_MEDICO[Exibir erros]
    ERRO_MEDICO --> FORM_MEDICO
    VALIDAR_MEDICO -->|Sim| VERIFICAR_CRM{CRM único?}
    VERIFICAR_CRM -->|Não| ERRO_CRM[CRM já existe]
    ERRO_CRM --> FORM_MEDICO
    VERIFICAR_CRM -->|Sim| CRIAR_USUARIO_MEDICO[Criar Usuário]
    CRIAR_USUARIO_MEDICO --> CRIAR_MEDICO_BD[Criar Médico no BD]
    CRIAR_MEDICO_BD --> MEDICO_CRIADO[Médico cadastrado com sucesso]
    MEDICO_CRIADO --> DASHBOARD_DIRETOR
    
    %% Processo de Cadastro de Secretário
    CADASTRAR_SECRETARIO --> FORM_SECRETARIO[Preencher dados do Secretário]
    FORM_SECRETARIO --> VALIDAR_SECRETARIO{Dados válidos?}
    VALIDAR_SECRETARIO -->|Não| ERRO_SECRETARIO[Exibir erros]
    ERRO_SECRETARIO --> FORM_SECRETARIO
    VALIDAR_SECRETARIO -->|Sim| VERIFICAR_CPF_SEC{CPF único?}
    VERIFICAR_CPF_SEC -->|Não| ERRO_CPF_SEC[CPF já existe]
    ERRO_CPF_SEC --> FORM_SECRETARIO
    VERIFICAR_CPF_SEC -->|Sim| CRIAR_USUARIO_SEC[Criar Usuário]
    CRIAR_USUARIO_SEC --> CRIAR_SECRETARIO_BD[Criar Secretário no BD]
    CRIAR_SECRETARIO_BD --> SECRETARIO_CRIADO[Secretário cadastrado com sucesso]
    SECRETARIO_CRIADO --> DASHBOARD_DIRETOR
    
    %% === PROCESSOS DO SECRETÁRIO ===
    DASHBOARD_SECRETARIO --> OPCOES_SECRETARIO{Escolher ação}
    OPCOES_SECRETARIO --> CADASTRAR_PACIENTE[Cadastrar Paciente]
    OPCOES_SECRETARIO --> AGENDAR_CONSULTA[Agendar Consulta]
    OPCOES_SECRETARIO --> GERENCIAR_AGENDA[Gerenciar Agenda]
    
    %% Processo de Cadastro de Paciente
    CADASTRAR_PACIENTE --> FORM_PACIENTE[Preencher dados do Paciente]
    FORM_PACIENTE --> VALIDAR_PACIENTE{Dados válidos?}
    VALIDAR_PACIENTE -->|Não| ERRO_PACIENTE[Exibir erros]
    ERRO_PACIENTE --> FORM_PACIENTE
    VALIDAR_PACIENTE -->|Sim| VERIFICAR_CPF_PAC{CPF único?}
    VERIFICAR_CPF_PAC -->|Não| ERRO_CPF_PAC[CPF já existe]
    ERRO_CPF_PAC --> FORM_PACIENTE
    VERIFICAR_CPF_PAC -->|Sim| CRIAR_PACIENTE_BD[Criar Paciente no BD]
    CRIAR_PACIENTE_BD --> PACIENTE_CRIADO[Paciente cadastrado com sucesso]
    PACIENTE_CRIADO --> DASHBOARD_SECRETARIO
    
    %% Processo de Agendamento de Consulta
    AGENDAR_CONSULTA --> SELECIONAR_PACIENTE[Selecionar Paciente]
    SELECIONAR_PACIENTE --> SELECIONAR_MEDICO[Selecionar Médico]
    SELECIONAR_MEDICO --> VERIFICAR_AGENDA[Verificar agenda do médico]
    VERIFICAR_AGENDA --> MOSTRAR_HORARIOS[Mostrar horários disponíveis]
    MOSTRAR_HORARIOS --> SELECIONAR_HORARIO[Selecionar horário]
    SELECIONAR_HORARIO --> CONFIRMAR_AGENDAMENTO{Confirmar?}
    CONFIRMAR_AGENDAMENTO -->|Não| MOSTRAR_HORARIOS
    CONFIRMAR_AGENDAMENTO -->|Sim| CRIAR_AGENDAMENTO[Criar Agendamento no BD]
    CRIAR_AGENDAMENTO --> NOTIFICAR_PACIENTE[Notificar Paciente]
    NOTIFICAR_PACIENTE --> NOTIFICAR_MEDICO[Notificar Médico]
    NOTIFICAR_MEDICO --> AGENDAMENTO_CONFIRMADO[Agendamento Confirmado]
    AGENDAMENTO_CONFIRMADO --> DASHBOARD_SECRETARIO
    
    %% === PROCESSOS DO MÉDICO ===
    DASHBOARD_MEDICO --> OPCOES_MEDICO{Escolher ação}
    OPCOES_MEDICO --> VER_AGENDA_MEDICO[Ver Agenda]
    OPCOES_MEDICO --> REALIZAR_CONSULTA[Realizar Consulta]
    OPCOES_MEDICO --> VER_HISTORICO[Ver Histórico de Consultas]
    
    %% Processo de Consulta Médica
    REALIZAR_CONSULTA --> SELECIONAR_CONSULTA[Selecionar Consulta Agendada]
    SELECIONAR_CONSULTA --> INICIAR_CONSULTA[Iniciar Consulta]
    INICIAR_CONSULTA --> EXAMINAR_PACIENTE[Examinar Paciente]
    EXAMINAR_PACIENTE --> CRIAR_RELATORIO[Criar Relatório da Consulta]
    CRIAR_RELATORIO --> SALVAR_RELATORIO[Salvar Relatório no BD]
    SALVAR_RELATORIO --> FINALIZAR_CONSULTA[Finalizar Consulta]
    FINALIZAR_CONSULTA --> CONSULTA_REALIZADA[Consulta Realizada]
    CONSULTA_REALIZADA --> DASHBOARD_MEDICO
    
    %% Processo de Visualização de Agenda
    VER_AGENDA_MEDICO --> FILTRAR_AGENDA{Filtrar por data?}
    FILTRAR_AGENDA -->|Sim| SELECIONAR_DATA[Selecionar data]
    FILTRAR_AGENDA -->|Não| MOSTRAR_AGENDA_COMPLETA[Mostrar agenda completa]
    SELECIONAR_DATA --> MOSTRAR_AGENDA_DIA[Mostrar agenda do dia]
    MOSTRAR_AGENDA_DIA --> DASHBOARD_MEDICO
    MOSTRAR_AGENDA_COMPLETA --> DASHBOARD_MEDICO
    
    %% Visualização de Histórico
    VER_HISTORICO --> LISTAR_CONSULTAS[Listar consultas realizadas]
    LISTAR_CONSULTAS --> FILTRAR_HISTORICO{Filtrar histórico?}
    FILTRAR_HISTORICO -->|Sim| APLICAR_FILTRO[Aplicar filtros]
    FILTRAR_HISTORICO -->|Não| MOSTRAR_HISTORICO_COMPLETO[Mostrar histórico completo]
    APLICAR_FILTRO --> MOSTRAR_HISTORICO_FILTRADO[Mostrar histórico filtrado]
    MOSTRAR_HISTORICO_FILTRADO --> DASHBOARD_MEDICO
    MOSTRAR_HISTORICO_COMPLETO --> DASHBOARD_MEDICO
    
    %% Finalização e Logout
    DASHBOARD_DIRETOR --> LOGOUT{Fazer logout?}
    DASHBOARD_SECRETARIO --> LOGOUT
    DASHBOARD_MEDICO --> LOGOUT
    LOGOUT -->|Sim| FIM([Fim da Sessão])
    LOGOUT -->|Não| VERIFICAR_CARGO
    
    %% Estilos
    classDef startEnd fill:#01579b,stroke:#e1f5fe,stroke-width:2px
    classDef process fill:#4a148c,stroke:#f3e5f5,stroke-width:2px
    classDef decision fill:#e65100,stroke:#fff3e0,stroke-width:2px
    classDef error fill:#b71c1c,stroke:#ffebee,stroke-width:2px
    classDef success fill:#2e7d32,stroke:#e8f5e8,stroke-width:2px
    
    class START,FIM startEnd
    class CADASTRO_HOSPITAL,CADASTRAR_MEDICO,CADASTRAR_SECRETARIO,CADASTRAR_PACIENTE,AGENDAR_CONSULTA,REALIZAR_CONSULTA process
    class SETUP_HOSPITAL,VALIDAR_DADOS_HOSPITAL,AUTENTICAR,VERIFICAR_CARGO,OPCOES_DIRETOR,OPCOES_SECRETARIO,OPCOES_MEDICO decision
    class ERRO_CADASTRO_HOSPITAL,LOGIN_ERRO,ERRO_MEDICO,ERRO_CRM,ERRO_SECRETARIO,ERRO_CPF_SEC,ERRO_PACIENTE,ERRO_CPF_PAC error
    class HOSPITAL_ATIVO,MEDICO_CRIADO,SECRETARIO_CRIADO,PACIENTE_CRIADO,AGENDAMENTO_CONFIRMADO,CONSULTA_REALIZADA success
```
