### UC002 - Criar Usuário (Médico ou Secretário)

| **Nome do Caso de Uso** | Criar Usuário (Médico ou Secretário) |
|-------------------------|---------------------------------------|
| **Descrição** | Permite ao Diretor criar novos usuários no sistema, especificamente Médicos ou Secretários vinculados ao hospital. |
| **Ator Envolvido** | Diretor |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Acessa o Dashboard do Diretor após autenticação. | Exibe painel administrativo com opção "Gerenciar Usuários". *(RI01)* |
| Clica em "Criar Novo Usuário". | Exibe formulário de criação de usuário com seleção de cargo (Médico/Secretário). *(RI02)* |
| Seleciona o tipo de cargo (Médico ou Secretário). | Adapta formulário para exibir campos específicos do cargo selecionado. *(RN01, RI03)* |
| Preenche dados básicos do usuário (nome, email, CPF, senha, telefone, gênero). | Valida dados em tempo real. *(RN02, RN03, RN04, EX01, EX02)* |
| Se Médico: preenche CRM, especialidade, valor e duração de consulta. | Valida CRM único e formato válido. *(RN05, RN06, EX03)* |
| Confirma criação do usuário. | Valida todos os dados, cria Usuário e perfil específico (Médico ou Secretário), retorna confirmação. *(RN07, RN08, RI04)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Email já cadastrado. Sistema exibe mensagem informando que o email já está em uso. |
| **EX02** | CPF já cadastrado. Sistema exibe mensagem informando duplicidade. |
| **EX03** | CRM já cadastrado (para médicos). Sistema exibe mensagem de erro específica. |
| **EX04** | Dados obrigatórios não preenchidos. Sistema destaca campos faltantes. |
| **EX05** | Diretor não autenticado ou sessão expirada. Sistema redireciona para login. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Diretor pode cancelar a criação a qualquer momento, retornando à lista de usuários. |
| **AL02** | Após criação, diretor pode optar por criar outro usuário imediatamente ou retornar ao dashboard. |
| **AL03** | Diretor pode editar dados antes de confirmar a criação. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Apenas usuários com cargo DIRETOR podem criar novos usuários. Verificação via JWT Guard. |
| **RN02** | Email deve ser único em toda a base de usuários. |
| **RN03** | CPF deve ser único e válido (11 dígitos). |
| **RN04** | Senha deve ter no mínimo 6 caracteres e ser armazenada com hash Bcrypt. |
| **RN05** | Para Médicos: CRM deve ser único e seguir formato válido do conselho regional. |
| **RN06** | Para Médicos: campos valorConsulta (padrão R$ 0,00) e duracaoConsulta (padrão 30 minutos) são opcionais mas devem ter valores válidos se preenchidos. |
| **RN07** | O usuário criado é automaticamente vinculado ao hospital do Diretor que o criou. |
| **RN08** | O usuário é criado com status ativo (campo `ativo = true`) por padrão. |
| **RN09** | Ao criar um Médico, o sistema cria automaticamente um registro na tabela Medico vinculado ao Usuario. |
| **RN10** | Ao criar um Secretário, o sistema cria automaticamente um registro na tabela Secretario vinculado ao Usuario. |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Dashboard deve apresentar botão destacado "Criar Novo Usuário" na seção de gerenciamento. |
| **RI02** | Formulário deve iniciar com seleção clara do tipo de cargo através de botões ou dropdown. |
| **RI03** | Campos específicos de Médico (CRM, especialidade, valor e duração da consulta) só devem aparecer quando cargo Médico for selecionado. |
| **RI04** | Após criação bem-sucedida, exibir notificação de sucesso e atualizar lista de usuários automaticamente. |

<br>

---

<br>

| **Nome do Campo** | **Tipo de Dado** | **Validação** | **Máscara** | **Descrição** |
|-------------------|------------------|---------------|-------------|---------------|
| cargo | Seleção | Obrigatório, valores: MEDICO/SECRETARIO | - | Tipo de usuário a ser criado |
| nome | Texto | Obrigatório, 3-100 caracteres | - | Nome completo do usuário |
| email | Email | Obrigatório, formato válido, único | - | Email para login |
| cpf | Texto | Obrigatório, 11 dígitos, único | 999.999.999-99 | CPF do usuário |
| senha | Password | Obrigatório, mínimo 6 caracteres | - | Senha de acesso |
| telefone | Texto | Opcional, 10-11 dígitos | (99) 99999-9999 | Telefone pessoal |
| genero | Seleção | Opcional | - | Gênero do usuário |
| crm | Texto | Obrigatório p/ Médico, único | 99999/AA | CRM do médico (número/UF) |
| especialidade | Texto | Opcional p/ Médico | - | Especialidade médica |
| valorConsulta | Decimal | Opcional, padrão 0.00 | R$ 9999,99 | Valor da consulta em reais |
| duracaoConsulta | Número | Opcional, padrão 30 | 999 min | Duração padrão em minutos |
