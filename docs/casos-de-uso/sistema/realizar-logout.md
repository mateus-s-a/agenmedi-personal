### UC019 - Realizar Logout

| **Nome do Caso de Uso** | Realizar Logout |
|-------------------------|-----------------|
| **Descrição** | Permite que usuários autenticados encerrem sua sessão no sistema de forma segura, invalidando o token de autenticação. |
| **Ator Envolvido** | Todos os usuários autenticados (Diretor, Secretário, Médico) |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Clica em botão "Sair" ou "Logout" (geralmente no menu/header). | Exibe modal de confirmação (opcional). *(AL01, RI01)* |
| Confirma logout. | Remove token JWT do armazenamento local/sessão, limpa dados de usuário em cache. *(RN01, RN02)* |
| | Redireciona para página de login ou página inicial pública. *(RN03, RI02)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Erro ao processar logout (raro). Sistema força remoção local do token e redireciona para login. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Sistema pode pedir confirmação antes de realizar logout ("Tem certeza que deseja sair?"). |
| **AL02** | Logout automático após período de inatividade (sessão expirada). |
| **AL03** | Pode cancelar logout se modal de confirmação for exibido. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Sistema remove token JWT do armazenamento local (localStorage ou sessionStorage) no navegador. |
| **RN02** | Todos os dados de sessão do usuário são limpos (cache, estado da aplicação). |
| **RN03** | Após logout, usuário é redirecionado para página de login ou home pública. |
| **RN04** | Tentativas de acessar rotas protegidas após logout devem redirecionar automaticamente para login. |
| **RN05** | Token JWT no servidor (se houver blacklist implementado) deve ser invalidado. |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Botão "Sair/Logout" deve estar visível e acessível em todas as páginas autenticadas (geralmente no header/menu). |
| **RI02** | Após logout, exibir mensagem de confirmação breve "Você saiu com sucesso" antes de redirecionar. |
| **RI03** | Modal de confirmação (se usado) deve ser claro: "Deseja sair do sistema?" com botões "Sim" e "Não". |
| **RI04** | Ícone de logout deve ser reconhecível (ícone de porta/seta de saída). |
