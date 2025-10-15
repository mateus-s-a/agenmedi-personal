```mermaid
flowchart TD
    %% Inicialização
    A[Iniciar Aplicação] --> B[Bootstrap Function]
    B --> C[Criar NestJS App]
    C --> D[Configurar CORS]
    D --> E[Configurar ValidationPipe Global]
    E --> F[Configurar Swagger/OpenAPI]
    F --> G[Configurar Porta do Servidor]
    G --> H[Iniciar Servidor HTTP]
    
    H --> I[Aguardar Requisições]
    
    %% Roteamento Principal
    I --> J{Tipo de Requisição?}
    
    %% === FLUXO DE CADASTRO DIRETOR + HOSPITAL ===
    J -->|POST /cadastro/diretor-hospital| K1[CadastroController]
    K1 --> L1[Verificar Autenticação]
    L1 --> L2{Token JWT Válido?}
    L2 -->|Não| AUTH_ERROR1[Retornar 401 Unauthorized]
    L2 -->|Sim| M1[Validar Dados DTO]
    M1 --> N1{Dados Válidos?}
    N1 -->|Não| VALIDATION_ERROR1[Retornar 400 Bad Request]
    N1 -->|Sim| P1[Iniciar Transação BD]
    
    P1 --> Q1[Criar Hospital no BD]
    Q1 --> Q2{Hospital Único?}
    Q2 -->|Não| ROLLBACK1[Rollback Transação]
    ROLLBACK1 --> CONFLICT_ERROR1[Retornar 409 Conflict]
    Q2 -->|Sim| R1[Criar Diretor no BD]
    R1 --> R2{Diretor Único?}
    R2 -->|Não| ROLLBACK2[Rollback Transação]
    ROLLBACK2 --> CONFLICT_ERROR2[Retornar 409 Conflict]
    R2 -->|Sim| S1[Confirmar Transação]
    S1 --> T1[Retornar 201 Created + Dados]
    
    %% === FLUXO DE USUÁRIOS ===
    J -->|POST /usuarios/diretor| U1[UsuarioController - Diretor]
    J -->|POST /usuarios/medico| U2[UsuarioController - Médico]
    
    U1 --> AUTH_CHECK1[Verificar Autenticação]
    U2 --> AUTH_CHECK2[Verificar Autenticação]
    
    AUTH_CHECK1 --> AUTH_VALID1{ Token JWT Válido?}
    AUTH_CHECK2 --> AUTH_VALID2{ Token JWT Válido?}
    
    AUTH_VALID1 -->|Não| AUTH_ERROR2[Retornar 401 Unauthorized]
    AUTH_VALID2 -->|Não| AUTH_ERROR3[Retornar 401 Unauthorized]
    
    AUTH_VALID1 -->|Sim| V1[UsuarioService]
    AUTH_VALID2 -->|Sim| V2[UsuarioService]
    
    V1 --> W1[criarDiretor Method]
    V2 --> W2[criarMedico Method]
    
    W1 --> Z1[Validar CPF/Email/CRM Únicos]
    W2 --> Z2[Validar CPF/Email/CRM Únicos]
    
    Z1 --> AA1{Dados Únicos?}
    Z2 --> AA2{Dados Únicos?}
    
    AA1 -->|Não| BB1[Lançar UsuarioJaExisteError - 409]
    AA2 -->|Não| BB2[Lançar CrmJaExisteError - 409]
    
    AA1 -->|Sim| CC1[Hash da Senha]
    AA2 -->|Sim| CC2[Hash da Senha]
    
    CC1 --> DD1[Criar Usuário no BD]
    CC2 --> DD2[Criar Usuário no BD]
    
    DD1 --> EE1[Criar Registro Diretor]
    DD2 --> EE2[Criar Registro Médico]
    
    EE1 --> DB_ERROR_CHECK1{Erro BD?}
    EE2 --> DB_ERROR_CHECK2{Erro BD?}
    
    DB_ERROR_CHECK1 -->|Não| FF1[Retornar 201 Created + Usuário]
    DB_ERROR_CHECK2 -->|Não| FF2[Retornar 201 Created + Usuário]
    
    DB_ERROR_CHECK1 -->|Sim| SERVER_ERROR1[Retornar 500 Internal Server Error]
    DB_ERROR_CHECK2 -->|Sim| SERVER_ERROR2[Retornar 500 Internal Server Error]
    
    %% === FLUXO DE HOSPITAL ===
    J -->|POST /hospitais| GG1[HospitalController]
    GG1 --> HH_AUTH[Verificar Autenticação]
    HH_AUTH --> HH_VALID{ Token JWT Válido?}
    HH_VALID -->|Não| AUTH_ERROR4[Retornar 401 Unauthorized]
    HH_VALID -->|Sim| HH1[HospitalService.criarHospital]
    HH1 --> II1[Validar CNPJ/Email Únicos]
    II1 --> JJ1{CNPJ/Email Únicos?}
    JJ1 -->|Não| KK1[Lançar HospitalJaExisteError - 409]
    JJ1 -->|Sim| LL1[Criar Hospital no BD]
    LL1 --> LL_CHECK{Erro BD?}
    LL_CHECK -->|Não| MM1[Retornar 201 Created + Hospital]
    LL_CHECK -->|Sim| SERVER_ERROR3[Retornar 500 Internal Server Error]
    
    %% === TRATAMENTO DE RESPOSTAS ===
    AUTH_ERROR1 --> RESPONSE[Enviar Resposta HTTP]
    AUTH_ERROR2 --> RESPONSE
    AUTH_ERROR3 --> RESPONSE
    AUTH_ERROR4 --> RESPONSE
    VALIDATION_ERROR1 --> RESPONSE
    CONFLICT_ERROR1 --> RESPONSE
    CONFLICT_ERROR2 --> RESPONSE
    BB1 --> RESPONSE
    BB2 --> RESPONSE
    KK1 --> RESPONSE
    T1 --> RESPONSE
    FF1 --> RESPONSE
    FF2 --> RESPONSE
    MM1 --> RESPONSE
    SERVER_ERROR1 --> RESPONSE
    SERVER_ERROR2 --> RESPONSE
    SERVER_ERROR3 --> RESPONSE
    
    RESPONSE --> I
    
    %% === INFRAESTRUTURA ===
    DD1 -.-> DATABASE[(PostgreSQL)]
    DD2 -.-> DATABASE
    Q1 -.-> DATABASE
    R1 -.-> DATABASE
    LL1 -.-> DATABASE
    
    %% === MÓDULOS E CONFIGURAÇÕES ===
    CONFIG[ConfigModule] -.-> B
    PRISMA[PrismaModule] -.-> B
    JWT_MODULE[ JWTModule] -.-> B
    VALIDATION[ValidationPipes] -.-> E
    
    %% === MÓDULOS PRINCIPAIS ===
    USER_MODULE[UsuarioModule] -.-> B
    HOSPITAL_MODULE[HospitalModule] -.-> B
    CADASTRO_MODULE[CadastroModule] -.-> B
    AUTH_MODULE[AuthModule] -.-> B
    
    %% === GUARDS DE AUTENTICAÇÃO ===
    JWT_GUARD[ JwtAuthGuard] -.-> L1
    JWT_GUARD -.-> AUTH_CHECK1
    JWT_GUARD -.-> AUTH_CHECK2
    JWT_GUARD -.-> HH_AUTH
    
    %% === TRATAMENTO DE EXCEÇÕES ===
    EXCEPTION_FILTER[ExceptionFilter] -.-> RESPONSE
    
    %% Estilos
    classDef successNode fill:#d4edda,stroke:#155724,stroke-width:2px,color:#155724
    classDef errorNode fill:#f8d7da,stroke:#721c24,stroke-width:2px,color:#721c24
    classDef processNode fill:#cce5ff,stroke:#004085,stroke-width:2px,color:#004085
    classDef authNode fill:#fff3cd,stroke:#856404,stroke-width:2px,color:#856404
    classDef dbNode fill:#e2e3e5,stroke:#383d41,stroke-width:2px,color:#383d41
    
    class T1,FF1,FF2,MM1,S1 successNode
    class AUTH_ERROR1,AUTH_ERROR2,AUTH_ERROR3,AUTH_ERROR4,VALIDATION_ERROR1,CONFLICT_ERROR1,CONFLICT_ERROR2,BB1,BB2,KK1,SERVER_ERROR1,SERVER_ERROR2,SERVER_ERROR3 errorNode
    class K1,U1,U2,GG1,V1,V2,HH1 processNode
    class L1,AUTH_CHECK1,AUTH_CHECK2,HH_AUTH,JWT_GUARD,AUTH_MODULE authNode
    class DATABASE,PRISMA,DD1,DD2,Q1,R1,LL1 dbNode
```