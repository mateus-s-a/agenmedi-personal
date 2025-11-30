### UC007 - Pesquisar Médico

| **Nome do Caso de Uso** | Pesquisar Médico |
|-------------------------|-------------------|
| **Descrição** | Permite ao Secretário buscar médicos cadastrados no hospital para consultar informações, especialidades e disponibilidade para agendamento. |
| **Ator Envolvido** | Secretário |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Acessa funcionalidade de pesquisa de médicos no Dashboard. | Exibe interface de busca com campo de pesquisa e filtros. *(RI01)* |
| Digite nome ou CRM do médico no campo de pesquisa. | Busca em tempo real e exibe lista de médicos correspondentes. *(RN01, RN02, RI02)* |
| Aplica filtro por especialidade (opcional). | Refina busca e atualiza lista de resultados. *(AL01, RI03)* |
| Seleciona médico da lista de resultados. | Exibe informações detalhadas do médico (nome, CRM, especialidade, contato, valor e duração da consulta). *(RN03, RI04)* |
| Pode acessar agenda do médico diretamente. | Redireciona para visualização de agenda (UC009). *(AL02)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Nenhum médico encontrado com os critérios de busca. Sistema exibe mensagem "Nenhum médico encontrado". |
| **EX02** | Erro ao buscar dados do servidor. Sistema exibe mensagem de erro e botão "Tentar Novamente". |
| **EX03** | Secretário não autenticado ou sessão expirada. Sistema redireciona para login. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Secretário pode filtrar resultados por especialidade médica para refinar busca. |
| **AL02** | Ao selecionar um médico, secretário pode visualizar agenda ou agendar consulta diretamente. |
| **AL03** | Secretário pode limpar filtros e campo de busca para ver todos os médicos do hospital. |
| **AL04** | Resultados podem ser ordenados por nome, especialidade ou disponibilidade. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Apenas usuários com cargo SECRETARIO podem pesquisar médicos. |
| **RN02** | Sistema retorna apenas médicos vinculados ao hospital do secretário (filtro por `hospitalId`). |
| **RN03** | A busca deve ser realizada por nome completo ou parcial (case-insensitive) ou por CRM. |
| **RN04** | Informações exibidas incluem: nome, CRM, especialidade, telefone, email, valor da consulta, duração padrão da consulta. |
| **RN05** | Apenas médicos ativos devem ser retornados na pesquisa (campo `ativo = true`). |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Interface deve ter campo de pesquisa proeminente com placeholder "Buscar por nome ou CRM". |
| **RI02** | Busca deve ser em tempo real, atualizando resultados conforme digitação. |
| **RI03** | Filtros (especialidade) devem estar visíveis e ser facilmente aplicáveis (dropdown ou checkboxes). |
| **RI04** | Cada resultado deve exibir card com: foto/avatar, nome, CRM, especialidade, botões "Ver Agenda" e "Agendar Consulta". |
| **RI05** | Se nenhum resultado, exibir mensagem amigável com ilustração e sugestão de verificar ortografia. |
| **RI06** | Lista de resultados deve ser responsiva e funcionar bem em dispositivos móveis. |
