# agenmedi
Sistema de gerenciamento de agenda de consultas médicas.

### Fluxograma do Sistema **AgenMedi**

Este fluxograma representa o fluxo de execução principal do sistema **AgenMedi**, mostrando desde a inicialização da aplicação até o processamento das principais funcionalidades de cadastro de usuários, hospitais e a integração entre eles, incluindo validações de negócio e tratamento de erros.

> [!warning] IMPORTANT
> This is a **read-only notebook**, all attempts to make changes here will fail. To create your own notes, create a new notebook. 

---

```mermaid
flowchart TD
    A((Início da Aplicação)) --> B[Bootstrap - main.ts]
    B --> C[Configuração do **NestJS**]
    C --> D[Habilitação **CORS**]
    D --> E[Configuração ValidationPipe Global]
    E --> F[Configuração **Swagger / OpenAPI**]
    F --> G[Carregamento de Variáveis de Ambiente]
    G --> H(Inicialização do Servidor na Porta Definida)
    
    H --> I{Requisição HTTP Recebida}
    
    I -->|POST /usuarios/diretor| J[/**UsuarioController.criarDiretor**\]
    I -->|POST /usuarios/medico| K[/**UsuarioController.criarMedico**\]
    I -->|POST /hospitais| L[/**HospitalController.criarHospital**\]
    I -->|POST /cadastro/diretor-hospital| M[/**CadastroController.cadastrarDiretorEHospital**\]
    
    J --> N[/**UsuarioService.criarDiretor**\]
    K --> O[/**UsuarioService.criarMedico**\]
    L --> P[/**HospitalService.criarHospital**\]
    M --> Q[/**CadastroService.cadastrarDiretorEHospital**\]
    
    N --> R{Email já existe?}
    R -->|Sim| S[UsuarioJaExisteError]
    R -->|Não| T[Hash da Senha]
    T --> U[Criar Usuário no Banco]
    U --> V[Criar Diretor no Banco]
    V --> W[Retornar Usuário sem Senha]
    
    O --> X{Email já existe?}
    X -->|Sim| Y[**UsuarioJaExisteError**]
    X -->|Não| Z{CRM já existe?}
    Z -->|Sim| AA[**CrmJaExisteError**]
    Z -->|Não| BB[Hash da Senha]
    BB --> CC[Criar Usuário no Banco]
    CC --> DD[Criar Médico no Banco]
    DD --> EE[Retornar Usuário sem Senha]
    
    P --> FF[Criar Hospital no Banco]
    FF --> GG[Retornar Hospital Criado]
    
    Q --> HH[Transação de Banco]
    HH --> II[Criar Diretor via **UsuarioService**]
    II --> JJ[Criar Hospital via **HospitalService**]
    JJ --> KK[Associar Diretor ao Hospital]
    KK --> LL[Commit da Transação]
    
    W --> MM([Resposta HTTP **201**])
    EE --> MM
    GG --> MM
    LL --> MM
    S --> NN([Resposta HTTP **400 / 409**])
    Y --> NN
    AA --> NN
    
    MM --> OO{{Fim do Processamento}}
    NN --> OO
    
    OO el@==> I
    el@{ animate: true }
```
