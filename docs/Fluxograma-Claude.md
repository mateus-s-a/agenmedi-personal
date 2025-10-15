```mermaid
flowchart TD
    A[Inicializar Aplicação] --> B[Carregar Configurações]
    B --> C{Banco de Dados Conectado?}
    C -->|Não| D[Falha de Conexão]
    C -->|Sim| E[Configurar Swagger]
    E --> F[Configurar CORS]
    F --> G[Configurar Pipes de Validação]
    G --> H[Aplicação Pronta - Porta 3333]
    
    H --> I[Aguardar Requisições HTTP]
    
    I --> J{Tipo de Requisição?}
    
    J -->|POST /usuarios/diretor| K[Criar Diretor]
    J -->|POST /usuarios/medico| L[Criar Médico]
    J -->|POST /hospitais| M[Criar Hospital]
    J -->|POST /cadastro/diretor-hospital| N[Cadastro Conjunto]
    
    K --> O[Validar Dados Diretor]
    O --> P{Email já existe?}
    P -->|Sim| Q[Retornar Erro 400]
    P -->|Não| R[Criptografar Senha]
    R --> S[Salvar Usuário no DB]
    S --> T[Criar Registro Diretor]
    T --> U[Retornar Sucesso 201]
    
    L --> V[Validar Dados Médico]
    V --> W{Email já existe?}
    W -->|Sim| Q
    W -->|Não| X{CRM já existe?}
    X -->|Sim| Y[Retornar Erro CRM]
    X -->|Não| Z[Criptografar Senha]
    Z --> AA[Salvar Usuário no DB]
    AA --> BB[Criar Registro Médico]
    BB --> CC[Definir Valores Padrão]
    CC --> U
    
    M --> DD[Validar Dados Hospital]
    DD --> EE[Salvar Hospital no DB]
    EE --> FF[Retornar Hospital Criado]
    
    N --> GG[Validar Dados Completos]
    GG --> HH[Iniciar Transação DB]
    HH --> II[Criar Hospital]
    II --> JJ[Criar Diretor]
    JJ --> KK[Vincular Diretor ao Hospital]
    KK --> LL[Confirmar Transação]
    LL --> MM[Retornar Dados Completos]
    
    Q --> I
    Y --> I
    U --> I
    FF --> I
    MM --> I
    
    D --> NN[Encerrar Aplicação]
```