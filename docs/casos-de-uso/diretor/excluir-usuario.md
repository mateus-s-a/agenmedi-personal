### UC004 - Excluir Usuário

| **Nome do Caso de Uso** | Excluir Usuário |
|-------------------------|------------------|
| **Descrição** | Permite ao Diretor remover um usuário (Médico ou Secretário) do sistema. A exclusão é em cascata, removendo também dados relacionados. |
| **Ator Envolvido** | Diretor |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Visualiza lista de usuários no Dashboard. | Exibe lista com botões de ação para cada usuário. *(UC003, RI01)* |
| Clica no botão "Excluir" de um usuário específico. | Exibe modal de confirmação com detalhes do usuário e aviso sobre exclusão. *(RN01, RI02)* |
| Confirma a exclusão no modal. | Verifica permissões, realiza exclusão em cascata do usuário e registros relacionados, exibe confirmação. *(RN02, RN03, RN04, EX01, RI03)* |
| | Sistema atualiza lista automaticamente removendo o usuário excluído. *(AL01, RI04)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Usuário possui consultas agendadas. Sistema exibe alerta informando que não é possível excluir e sugere desativar o usuário. *(RN05)* |
| **EX02** | Erro no servidor durante exclusão. Sistema exibe mensagem de erro e mantém usuário na lista. |
| **EX03** | Tentativa de excluir o próprio Diretor logado. Sistema bloqueia ação e exibe mensagem de aviso. |
| **EX04** | Diretor não autenticado ou sem permissão. Sistema redireciona para login ou exibe erro de autorização. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Usuário excluído com sucesso, lista é atualizada automaticamente sem recarregar página. |
| **AL02** | Diretor cancela a exclusão no modal de confirmação, retornando à lista sem alterações. |
| **AL03** | Se houver impedimento (consultas agendadas), sistema oferece opção de desativar ao invés de excluir. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Apenas usuários com cargo DIRETOR podem excluir outros usuários. Verificação via JWT Guard. |
| **RN02** | Um Diretor só pode excluir usuários do seu próprio hospital (verificação por `hospitalId`). |
| **RN03** | A exclusão é em cascata: remove Usuario e automaticamente remove registros relacionados em Medico ou Secretario (configurado no Prisma com `onDelete: Cascade`). |
| **RN04** | Um Diretor não pode excluir a si próprio. |
| **RN05** | Antes da exclusão, sistema deve verificar se o usuário (especialmente Médico) possui consultas agendadas. Se sim, bloquear exclusão ou oferecer opção de desativação. |
| **RN06** | A exclusão é definitiva e irreversível. Todos os dados relacionados são permanentemente removidos do banco. |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Botão "Excluir" deve estar claramente visível em cada linha da tabela de usuários, usando ícone de lixeira. |
| **RI02** | Modal de confirmação deve ser destacado (overlay escuro), exibir nome e cargo do usuário a ser excluído, e apresentar mensagem de aviso: "Esta ação é irreversível. Deseja continuar?". |
| **RI03** | Modal deve ter dois botões contrastantes: "Cancelar" (secundário) e "Confirmar Exclusão" (primário, cor de perigo/vermelho). |
| **RI04** | Após exclusão bem-sucedida, exibir notificação de sucesso (toast) e remover linha da tabela com animação suave. |
| **RI05** | Exibir indicador de carregamento durante o processo de exclusão. |
| **RI06** | Se houver impedimento, exibir mensagem clara explicando o motivo e oferecendo alternativa (desativação). |
