### UC008 - Pesquisar Paciente

| **Nome do Caso de Uso** | Pesquisar Paciente |
|-------------------------|---------------------|
| **Descrição** | Permite ao Secretário buscar pacientes cadastrados no hospital para consultar informações, editar dados ou agendar consultas. |
| **Ator Envolvido** | Secretário |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Acessa funcionalidade de pesquisa de pacientes no Dashboard. | Exibe interface de busca com campo de pesquisa. *(RI01)* |
| Digite nome, CPF ou email do paciente no campo de pesquisa. | Busca em tempo real e exibe lista de pacientes correspondentes. *(RN01, RN02, RI02)* |
| Seleciona paciente da lista de resultados. | Exibe informações detalhadas do paciente (dados pessoais, contato, histórico resumido). *(RN03, RI03)* |
| Pode editar dados do paciente ou agendar consulta. | Redireciona para UC006 (editar) ou UC010 (agendar). *(AL01, AL02)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Nenhum paciente encontrado com os critérios de busca. Sistema exibe mensagem "Nenhum paciente encontrado". |
| **EX02** | Erro ao buscar dados do servidor. Sistema exibe mensagem de erro e botão "Tentar Novamente". |
| **EX03** | Secretário não autenticado ou sessão expirada. Sistema redireciona para login. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Ao selecionar paciente, secretário pode editar seus dados cadastrais (UC006). |
| **AL02** | Ao selecionar paciente, secretário pode agendar nova consulta para ele (UC010). |
| **AL03** | Secretário pode limpar campo de busca para ver lista completa de pacientes do hospital. |
| **AL04** | Secretário pode visualizar histórico completo de consultas do paciente. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Apenas usuários com cargo SECRETARIO podem pesquisar pacientes. |
| **RN02** | Sistema retorna apenas pacientes vinculados ao hospital do secretário (filtro por `hospitalId`). |
| **RN03** | A busca deve ser realizada por nome completo ou parcial (case-insensitive), CPF (com ou sem máscara) ou email. |
| **RN04** | Informações exibidas incluem: nome, CPF (mascarado), email, telefone, data de nascimento, data de cadastro. |
| **RN05** | Busca por CPF deve funcionar com ou sem pontuação (999.999.999-99 ou 99999999999). |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Interface deve ter campo de pesquisa proeminente com placeholder "Buscar por nome, CPF ou email". |
| **RI02** | Busca deve ser em tempo real, atualizando resultados conforme digitação. |
| **RI03** | Cada resultado deve exibir card com: nome, CPF mascarado, email, telefone, botões "Editar" e "Agendar Consulta". |
| **RI04** | Se nenhum resultado, exibir mensagem amigável com botão "Cadastrar Novo Paciente". |
| **RI05** | Lista de resultados deve ser responsiva e permitir rolagem suave. |
| **RI06** | Ao clicar em paciente, exibir painel lateral ou modal com informações detalhadas. |
