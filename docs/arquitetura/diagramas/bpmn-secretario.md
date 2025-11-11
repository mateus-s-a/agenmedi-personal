## Processo de Ações - Dashboard do Secretário

> Esta estrutura está sujeita a mudanças no decorrer do desenvolvimento do projeto.

```mermaid
flowchart TD
    %% Início do Processo Secretário
    START([Login como Secretário]) --> AUTENTICAR{Credenciais válidas?}
    AUTENTICAR -->|Não| LOGIN_ERRO[Erro de autenticação]
    LOGIN_ERRO --> START
    
    AUTENTICAR -->|Sim| VERIFICAR_CARGO{Cargo = SECRETARIO?}
    VERIFICAR_CARGO -->|Não| ACESSO_NEGADO[Acesso negado]
    ACESSO_NEGADO --> START
    
    VERIFICAR_CARGO -->|Sim| DASHBOARD_SECRETARIO[Dashboard do Secretário]
    
    %% Opções do Dashboard do Secretário
    DASHBOARD_SECRETARIO --> OPCOES_SECRETARIO{Escolher ação}
    OPCOES_SECRETARIO --> CADASTRAR_PACIENTE[Cadastrar Paciente]
    OPCOES_SECRETARIO --> AGENDAR_CONSULTA[Agendar Consulta]
    OPCOES_SECRETARIO --> GERENCIAR_AGENDA[Gerenciar Agenda]
    OPCOES_SECRETARIO --> BUSCAR_PACIENTE[Buscar Paciente]
    OPCOES_SECRETARIO --> VISUALIZAR_CONSULTAS[Visualizar Consultas]
    OPCOES_SECRETARIO --> LOGOUT_SECRETARIO[Fazer Logout]
    
    %% === PROCESSO DE CADASTRO DE PACIENTE ===
    CADASTRAR_PACIENTE --> FORM_PACIENTE[Formulário de Cadastro Paciente]
    FORM_PACIENTE --> DADOS_PESSOAIS[Preencher dados pessoais]
    DADOS_PESSOAIS --> DADOS_CONTATO[Preencher dados de contato]
    DADOS_CONTATO --> DADOS_COMPLEMENTARES[Dados complementares]
    
    %% Validações do Paciente
    DADOS_COMPLEMENTARES --> VALIDAR_CPF_PAC{CPF válido e único?}
    VALIDAR_CPF_PAC -->|Não| ERRO_CPF_PAC[Erro: CPF inválido/duplicado]
    ERRO_CPF_PAC --> FORM_PACIENTE
    
    VALIDAR_CPF_PAC -->|Sim| VALIDAR_EMAIL_PAC{Email válido e único?}
    VALIDAR_EMAIL_PAC -->|Não| ERRO_EMAIL_PAC[Erro: Email inválido/duplicado]
    ERRO_EMAIL_PAC --> FORM_PACIENTE
    
    VALIDAR_EMAIL_PAC -->|Sim| VALIDAR_CAMPOS_PAC{Campos obrigatórios preenchidos?}
    VALIDAR_CAMPOS_PAC -->|Não| ERRO_CAMPOS_PAC[Erro: Campos obrigatórios]
    ERRO_CAMPOS_PAC --> FORM_PACIENTE
    
    %% Criação do Paciente
    VALIDAR_CAMPOS_PAC -->|Sim| GERAR_ID_PAC[Gerar ID do paciente]
    GERAR_ID_PAC --> REGISTRAR_SECRETARIO[Registrar secretário responsável]
    REGISTRAR_SECRETARIO --> SALVAR_PACIENTE[Salvar paciente no BD]
    SALVAR_PACIENTE --> PACIENTE_CRIADO[Paciente cadastrado com sucesso]
    PACIENTE_CRIADO --> DASHBOARD_SECRETARIO
    
    %% === PROCESSO DE AGENDAMENTO DE CONSULTA ===
    AGENDAR_CONSULTA --> BUSCAR_PAC_AGENDA[Buscar paciente para agendamento]
    BUSCAR_PAC_AGENDA --> PACIENTE_ENCONTRADO{Paciente encontrado?}
    PACIENTE_ENCONTRADO -->|Não| ERRO_PAC_NAO_ENCONTRADO[Paciente não encontrado]
    ERRO_PAC_NAO_ENCONTRADO --> OPCOES_PAC_NAO_ENCONTRADO{Cadastrar novo paciente?}
    OPCOES_PAC_NAO_ENCONTRADO -->|Sim| CADASTRAR_PACIENTE
    OPCOES_PAC_NAO_ENCONTRADO -->|Não| DASHBOARD_SECRETARIO
    
    PACIENTE_ENCONTRADO -->|Sim| SELECIONAR_ESPECIALIDADE[Selecionar especialidade]
    SELECIONAR_ESPECIALIDADE --> LISTAR_MEDICOS[Listar médicos da especialidade]
    LISTAR_MEDICOS --> MEDICOS_DISPONIVEIS{Médicos disponíveis?}
    MEDICOS_DISPONIVEIS -->|Não| ERRO_SEM_MEDICOS[Nenhum médico disponível]
    ERRO_SEM_MEDICOS --> DASHBOARD_SECRETARIO
    
    MEDICOS_DISPONIVEIS -->|Sim| SELECIONAR_MEDICO[Selecionar médico]
    SELECIONAR_MEDICO --> VERIFICAR_AGENDA_MEDICO[Verificar agenda do médico]
    VERIFICAR_AGENDA_MEDICO --> CALCULAR_HORARIOS[Calcular horários disponíveis]
    CALCULAR_HORARIOS --> HORARIOS_DISPONIVEIS{Horários disponíveis?}
    HORARIOS_DISPONIVEIS -->|Não| ERRO_SEM_HORARIOS[Nenhum horário disponível]
    ERRO_SEM_HORARIOS --> SELECIONAR_MEDICO
    
    HORARIOS_DISPONIVEIS -->|Sim| MOSTRAR_HORARIOS[Mostrar horários disponíveis]
    MOSTRAR_HORARIOS --> SELECIONAR_HORARIO[Selecionar horário]
    SELECIONAR_HORARIO --> CONFIRMAR_DADOS[Confirmar dados do agendamento]
    CONFIRMAR_DADOS --> VALIDAR_AGENDAMENTO{Dados corretos?}
    VALIDAR_AGENDAMENTO -->|Não| MOSTRAR_HORARIOS
    
    VALIDAR_AGENDAMENTO -->|Sim| VERIFICAR_CONFLITO[Verificar conflitos de horário]
    VERIFICAR_CONFLITO --> CONFLITO_DETECTADO{Conflito detectado?}
    CONFLITO_DETECTADO -->|Sim| ERRO_CONFLITO[Erro: Conflito de horário]
    ERRO_CONFLITO --> MOSTRAR_HORARIOS
    
    CONFLITO_DETECTADO -->|Não| SALVAR_AGENDAMENTO[Salvar agendamento no BD]
    SALVAR_AGENDAMENTO --> GERAR_NOTIFICACOES[Gerar notificações]
    GERAR_NOTIFICACOES --> NOTIFICAR_PACIENTE[Notificar paciente]
    NOTIFICAR_PACIENTE --> NOTIFICAR_MEDICO[Notificar médico]
    NOTIFICAR_MEDICO --> AGENDAMENTO_CONFIRMADO[Agendamento confirmado]
    AGENDAMENTO_CONFIRMADO --> DASHBOARD_SECRETARIO
    
    %% === GERENCIAR AGENDA ===
    GERENCIAR_AGENDA --> OPCOES_AGENDA{Opções da agenda}
    OPCOES_AGENDA --> VISUALIZAR_AGENDA_DIA[Ver agenda do dia]
    OPCOES_AGENDA --> VISUALIZAR_AGENDA_SEMANA[Ver agenda da semana]
    OPCOES_AGENDA --> CANCELAR_CONSULTA[Cancelar consulta]
    OPCOES_AGENDA --> REMARCAR_CONSULTA[Remarcar consulta]
    OPCOES_AGENDA --> FILTRAR_CONSULTAS[Filtrar consultas]
    
    VISUALIZAR_AGENDA_DIA --> SELECIONAR_DATA[Selecionar data]
    SELECIONAR_DATA --> CARREGAR_CONSULTAS_DIA[Carregar consultas do dia]
    CARREGAR_CONSULTAS_DIA --> EXIBIR_AGENDA_DIA[Exibir agenda do dia]
    EXIBIR_AGENDA_DIA --> DASHBOARD_SECRETARIO
    
    VISUALIZAR_AGENDA_SEMANA --> SELECIONAR_SEMANA[Selecionar semana]
    SELECIONAR_SEMANA --> CARREGAR_CONSULTAS_SEMANA[Carregar consultas da semana]
    CARREGAR_CONSULTAS_SEMANA --> EXIBIR_AGENDA_SEMANA[Exibir agenda da semana]
    EXIBIR_AGENDA_SEMANA --> DASHBOARD_SECRETARIO
    
    %% Cancelamento de Consulta
    CANCELAR_CONSULTA --> SELECIONAR_CONSULTA_CANCEL[Selecionar consulta]
    SELECIONAR_CONSULTA_CANCEL --> VERIFICAR_PRAZO{Dentro do prazo?}
    VERIFICAR_PRAZO -->|Não| ERRO_PRAZO_CANCELAMENTO[Erro: Fora do prazo]
    ERRO_PRAZO_CANCELAMENTO --> DASHBOARD_SECRETARIO
    
    VERIFICAR_PRAZO -->|Sim| CONFIRMAR_CANCELAMENTO{Confirmar cancelamento?}
    CONFIRMAR_CANCELAMENTO -->|Não| DASHBOARD_SECRETARIO
    CONFIRMAR_CANCELAMENTO -->|Sim| MOTIVO_CANCELAMENTO[Informar motivo]
    MOTIVO_CANCELAMENTO --> EXECUTAR_CANCELAMENTO[Cancelar consulta]
    EXECUTAR_CANCELAMENTO --> NOTIFICAR_CANCEL_PAC[Notificar paciente]
    NOTIFICAR_CANCEL_PAC --> NOTIFICAR_CANCEL_MED[Notificar médico]
    NOTIFICAR_CANCEL_MED --> CONSULTA_CANCELADA[Consulta cancelada]
    CONSULTA_CANCELADA --> DASHBOARD_SECRETARIO
    
    %% Reagendamento de Consulta
    REMARCAR_CONSULTA --> SELECIONAR_CONSULTA_REAG[Selecionar consulta]
    SELECIONAR_CONSULTA_REAG --> VERIFICAR_PRAZO_REAG{Dentro do prazo?}
    VERIFICAR_PRAZO_REAG -->|Não| ERRO_PRAZO_REAGENDAMENTO[Erro: Fora do prazo]
    ERRO_PRAZO_REAGENDAMENTO --> DASHBOARD_SECRETARIO
    
    VERIFICAR_PRAZO_REAG -->|Sim| NOVO_HORARIO[Selecionar novo horário]
    NOVO_HORARIO --> VERIFICAR_DISPONIBILIDADE[Verificar disponibilidade]
    VERIFICAR_DISPONIBILIDADE --> DISPONIVEL{Horário disponível?}
    DISPONIVEL -->|Não| ERRO_HORARIO_OCUPADO[Horário não disponível]
    ERRO_HORARIO_OCUPADO --> NOVO_HORARIO
    
    DISPONIVEL -->|Sim| CONFIRMAR_REAGENDAMENTO{Confirmar reagendamento?}
    CONFIRMAR_REAGENDAMENTO -->|Não| DASHBOARD_SECRETARIO
    CONFIRMAR_REAGENDAMENTO -->|Sim| EXECUTAR_REAGENDAMENTO[Reagendar consulta]
    EXECUTAR_REAGENDAMENTO --> NOTIFICAR_REAG_PAC[Notificar paciente]
    NOTIFICAR_REAG_PAC --> NOTIFICAR_REAG_MED[Notificar médico]
    NOTIFICAR_REAG_MED --> CONSULTA_REAGENDADA[Consulta reagendada]
    CONSULTA_REAGENDADA --> DASHBOARD_SECRETARIO
    
    %% === BUSCAR PACIENTE ===
    BUSCAR_PACIENTE --> FORM_BUSCA[Formulário de busca]
    FORM_BUSCA --> CRITERIO_BUSCA{Critério de busca}
    CRITERIO_BUSCA --> BUSCAR_POR_CPF[Buscar por CPF]
    CRITERIO_BUSCA --> BUSCAR_POR_NOME[Buscar por nome]
    CRITERIO_BUSCA --> BUSCAR_POR_EMAIL[Buscar por email]
    
    BUSCAR_POR_CPF --> EXECUTAR_BUSCA_CPF[Executar busca por CPF]
    BUSCAR_POR_NOME --> EXECUTAR_BUSCA_NOME[Executar busca por nome]
    BUSCAR_POR_EMAIL --> EXECUTAR_BUSCA_EMAIL[Executar busca por email]
    
    EXECUTAR_BUSCA_CPF --> RESULTADO_BUSCA{Paciente encontrado?}
    EXECUTAR_BUSCA_NOME --> RESULTADO_BUSCA
    EXECUTAR_BUSCA_EMAIL --> RESULTADO_BUSCA
    
    RESULTADO_BUSCA -->|Não| SEM_RESULTADO[Nenhum paciente encontrado]
    SEM_RESULTADO --> DASHBOARD_SECRETARIO
    
    RESULTADO_BUSCA -->|Sim| EXIBIR_PACIENTE[Exibir dados do paciente]
    EXIBIR_PACIENTE --> OPCOES_PACIENTE{Ações do paciente}
    OPCOES_PACIENTE --> EDITAR_PACIENTE[Editar dados]
    OPCOES_PACIENTE --> VER_HISTORICO_PAC[Ver histórico]
    OPCOES_PACIENTE --> AGENDAR_PARA_PACIENTE[Agendar consulta]
    
    EDITAR_PACIENTE --> SALVAR_EDICAO[Salvar alterações]
    SALVAR_EDICAO --> DASHBOARD_SECRETARIO
    
    VER_HISTORICO_PAC --> EXIBIR_HISTORICO[Exibir histórico de consultas]
    EXIBIR_HISTORICO --> DASHBOARD_SECRETARIO
    
    AGENDAR_PARA_PACIENTE --> SELECIONAR_ESPECIALIDADE
    
    %% === VISUALIZAR CONSULTAS ===
    VISUALIZAR_CONSULTAS --> FILTRO_CONSULTAS{Aplicar filtros?}
    FILTRO_CONSULTAS -->|Sim| DEFINIR_FILTROS[Definir filtros]
    FILTRO_CONSULTAS -->|Não| LISTAR_TODAS_CONSULTAS[Listar todas consultas]
    
    DEFINIR_FILTROS --> APLICAR_FILTROS[Aplicar filtros]
    APLICAR_FILTROS --> EXIBIR_CONSULTAS_FILTRADAS[Exibir consultas filtradas]
    LISTAR_TODAS_CONSULTAS --> EXIBIR_TODAS_CONSULTAS[Exibir todas consultas]
    
    EXIBIR_CONSULTAS_FILTRADAS --> DASHBOARD_SECRETARIO
    EXIBIR_TODAS_CONSULTAS --> DASHBOARD_SECRETARIO
    
    %% Filtros disponíveis
    FILTRAR_CONSULTAS --> DASHBOARD_SECRETARIO
    
    %% Logout
    LOGOUT_SECRETARIO --> FIM([Fim da Sessão])
    
    %% Estilos
    classDef startEnd fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef process fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef decision fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef error fill:#ffebee,stroke:#b71c1c,stroke-width:2px
    classDef success fill:#e8f5e8,stroke:#2e7d32,stroke-width:2px
    
    class START,FIM startEnd
    class FORM_PACIENTE,FORM_BUSCA,SALVAR_PACIENTE,SALVAR_AGENDAMENTO,EXECUTAR_CANCELAMENTO process
    class AUTENTICAR,VERIFICAR_CARGO,OPCOES_SECRETARIO,VALIDAR_CPF_PAC,PACIENTE_ENCONTRADO,HORARIOS_DISPONIVEIS decision
    class LOGIN_ERRO,ACESSO_NEGADO,ERRO_CPF_PAC,ERRO_EMAIL_PAC,ERRO_CAMPOS_PAC,ERRO_CONFLITO error
    class PACIENTE_CRIADO,AGENDAMENTO_CONFIRMADO,CONSULTA_CANCELADA,CONSULTA_REAGENDADA,DASHBOARD_SECRETARIO success
```