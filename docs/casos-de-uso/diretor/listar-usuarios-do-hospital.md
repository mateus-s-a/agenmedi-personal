### UC003 - Listar Usuários do Hospital

| **Nome do Caso de Uso** | Listar Usuários do Hospital |
|-------------------------|------------------------------|
| **Descrição** | Permite ao Diretor visualizar todos os usuários (Médicos e Secretários) cadastrados e vinculados ao seu hospital. |
| **Ator Envolvido** | Diretor |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Acessa o Dashboard do Diretor. | Exibe painel com opção "Gerenciar Usuários" ou "Lista de Usuários". *(RI01)* |
| Clica em "Lista de Usuários" ou "Gerenciar Usuários". | Busca e exibe lista de todos os usuários do hospital do Diretor logado. *(RN01, RN02, RI02)* |
| Visualiza informações dos usuários apresentadas. | Apresenta tabela com dados: Nome, Email, CPF, Cargo, Status, Ações. *(RI03)* |
| Pode filtrar usuários por cargo (Médico/Secretário). | Filtra e reexibe lista conforme critério selecionado. *(AL01, RI04)* |
| Pode pesquisar usuário por nome ou email. | Filtra lista em tempo real conforme digitação. *(AL02, RI05)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Nenhum usuário cadastrado no hospital. Sistema exibe mensagem informativa "Nenhum usuário cadastrado ainda" com botão para criar primeiro usuário. |
| **EX02** | Erro ao buscar dados do servidor. Sistema exibe mensagem de erro e botão "Tentar Novamente". |
| **EX03** | Diretor não autenticado ou sessão expirada. Sistema redireciona para login. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Diretor pode filtrar lista por tipo de cargo (exibir apenas Médicos ou apenas Secretários). |
| **AL02** | Diretor pode usar campo de busca para localizar usuário específico por nome ou email. |
| **AL03** | Diretor pode clicar em usuário específico para visualizar detalhes completos. |
| **AL04** | Diretor pode ordenar lista por qualquer coluna (Nome, Email, Cargo, Status). |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Sistema deve retornar apenas usuários vinculados ao hospital do Diretor autenticado (filtro por `hospitalId`). |
| **RN02** | A listagem exclui automaticamente o próprio Diretor da lista (exibe apenas Médicos e Secretários). |
| **RN03** | Informações sensíveis (senha) não devem ser exibidas ou retornadas pela API. |
| **RN04** | A lista deve incluir status do usuário (ativo/inativo) para controle visual. |
| **RN05** | Para Médicos, exibir informações adicionais como CRM e especialidade. |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Dashboard deve ter acesso fácil e visível à funcionalidade de listagem de usuários. |
| **RI02** | Lista deve ser apresentada em formato de tabela responsiva, adaptável a dispositivos móveis. |
| **RI03** | Cada linha da tabela deve exibir: Nome, Email, CPF (mascarado), Cargo (badge colorido), Status (ativo/inativo), botões de ação (Editar/Excluir). |
| **RI04** | Incluir filtros visuais (dropdown ou abas) para selecionar cargo: "Todos", "Médicos", "Secretários". |
| **RI05** | Campo de pesquisa deve ter placeholder "Buscar por nome ou email" e filtrar em tempo real (debounce de 300ms). |
| **RI06** | Exibir quantidade total de usuários no topo da lista. |
| **RI07** | Indicar visualmente quando lista está vazia ou carregando (skeleton ou spinner). |

<br>

---

<br>

| **Nome do Campo Exibido** | **Tipo de Dado** | **Formato de Exibição** | **Descrição** |
|---------------------------|------------------|-------------------------|---------------|
| Nome | Texto | Nome completo | Nome do usuário |
| Email | Email | email@exemplo.com | Email de login |
| CPF | Texto | 999.999.999-99 | CPF mascarado para privacidade |
| Cargo | Badge | MÉDICO / SECRETÁRIO | Tipo de usuário com cor distintiva |
| Status | Badge | ATIVO / INATIVO | Status atual do usuário |
| CRM | Texto | 99999/UF | Exibido apenas para Médicos |
| Especialidade | Texto | Nome da especialidade | Exibido apenas para Médicos |
| Ações | Botões | Ícones Editar/Excluir | Ações disponíveis |
