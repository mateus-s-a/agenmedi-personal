### UC005 - Cadastrar Paciente

| **Nome do Caso de Uso** | Cadastrar Paciente |
|-------------------------|--------------------|
| **Descrição** | Permite ao Secretário cadastrar um novo paciente no sistema, registrando suas informações pessoais e de contato. |
| **Ator Envolvido** | Secretário |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Acessa Dashboard do Secretário após autenticação. | Exibe painel com opção "Cadastrar Paciente" ou "Gerenciar Pacientes". *(RI01)* |
| Clica em "Cadastrar Novo Paciente". | Exibe formulário de cadastro de paciente. *(RI02)* |
| Preenche dados do paciente (nome, email, CPF, telefone, gênero, data de nascimento). | Valida dados em tempo real, destaca erros. *(RN01, RN02, RN03, EX01, EX02, RI03)* |
| Confirma o cadastro. | Valida todos os dados, cria registro de Paciente vinculado ao hospital e ao secretário, exibe confirmação. *(RN04, RN05, RN06, RI04)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Email já cadastrado. Sistema exibe mensagem informando que email já existe. |
| **EX02** | CPF já cadastrado. Sistema exibe mensagem informando duplicidade de CPF. |
| **EX03** | Dados obrigatórios não preenchidos. Sistema destaca campos faltantes. |
| **EX04** | Formato de data de nascimento inválido. Sistema exibe mensagem de erro no campo. |
| **EX05** | Secretário não autenticado ou sessão expirada. Sistema redireciona para login. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Secretário pode cancelar o cadastro a qualquer momento, retornando à lista de pacientes. |
| **AL02** | Após cadastro bem-sucedido, secretário pode optar por cadastrar outro paciente ou agendar consulta imediatamente para o paciente recém-criado. |
| **AL03** | Secretário pode limpar formulário para recomeçar preenchimento. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Apenas usuários com cargo SECRETARIO podem cadastrar pacientes. Verificação via JWT Guard. |
| **RN02** | Email do paciente deve ser único no sistema. |
| **RN03** | CPF do paciente deve ser único e válido (11 dígitos). |
| **RN04** | O paciente é automaticamente vinculado ao hospital do secretário que o cadastrou (campo `hospitalId`). |
| **RN05** | O sistema registra qual secretário cadastrou o paciente (campo `cadastradoPorSecretarioId`). |
| **RN06** | A data de cadastro é automaticamente registrada pelo sistema (campo `dataCadastro`). |
| **RN07** | Data de nascimento é opcional mas, se informada, deve ser uma data válida no passado. |
| **RN08** | Telefone é opcional mas, se informado, deve ter formato válido (10-11 dígitos). |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Dashboard deve ter acesso destacado à funcionalidade de cadastro de pacientes. |
| **RI02** | Formulário deve ser organizado em seção única com campos claramente rotulados. |
| **RI03** | Validação em tempo real para todos os campos, com mensagens de erro exibidas abaixo de cada campo. |
| **RI04** | Após cadastro bem-sucedido, exibir notificação de sucesso e opções: "Cadastrar Outro" ou "Ver Lista de Pacientes" ou "Agendar Consulta". |
| **RI05** | Campos obrigatórios devem ser marcados com asterisco (*). |
| **RI06** | Máscaras de entrada devem ser aplicadas automaticamente (CPF, telefone, data). |

<br>

---

<br>

| **Nome do Campo** | **Tipo de Dado** | **Validação** | **Máscara** | **Descrição** |
|-------------------|------------------|---------------|-------------|---------------|
| nome | Texto | Obrigatório, 3-100 caracteres | - | Nome completo do paciente |
| email | Email | Obrigatório, formato válido, único | - | Email do paciente |
| cpf | Texto | Obrigatório, 11 dígitos, único | 999.999.999-99 | CPF do paciente |
| telefone | Texto | Opcional, 10-11 dígitos | (99) 99999-9999 | Telefone de contato |
| genero | Seleção | Opcional | - | Gênero do paciente |
| dataNascimento | Data | Opcional, data passada | DD/MM/AAAA | Data de nascimento |
