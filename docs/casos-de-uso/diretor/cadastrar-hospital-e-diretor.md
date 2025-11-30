### UC001 - Cadastrar Hospital e Diretor

| **Nome do Caso de Uso** | Cadastrar Hospital e Diretor |
|-------------------------|------------------------------|
| **Descrição** | Este caso de uso permite o cadastro inicial de um hospital no sistema junto com a criação do primeiro usuário Diretor responsável pela instituição. É o primeiro passo para utilização do sistema. |
| **Ator Envolvido** | Diretor (novo usuário) |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Acessa a página de cadastro do sistema. | Exibe formulário de cadastro de Hospital e Diretor. *(RI01)* |
| Preenche dados do Hospital (nome, endereço, CNPJ, telefone, email). | Valida formato dos campos em tempo real. *(RN01, RN02, RI02)* |
| Preenche dados do Diretor (nome, email, CPF, senha, telefone, gênero). | Valida unicidade de email e CPF, força da senha. *(RN03, RN04, RN05, EX01, EX02, RI02)* |
| Confirma o cadastro. | Valida todos os dados, cria Hospital e Diretor em transação atômica, retorna confirmação. *(RN06, RN07, RI03)* |
| | Sistema envia para página de login. *(AL01)* |

<br>

---
<br>

| **Exceções** | |
|--------------|---|
| **EX01** | CNPJ já cadastrado no sistema. Sistema exibe mensagem de erro informando que o hospital já está cadastrado. |
| **EX02** | Email ou CPF já cadastrado. Sistema exibe mensagem de erro específica indicando o campo duplicado. |
| **EX03** | Dados obrigatórios não preenchidos. Sistema destaca os campos faltantes e exibe mensagens de validação. |
| **EX04** | Erro no servidor durante transação. Sistema realiza rollback e exibe mensagem de erro genérica, solicitando nova tentativa. |

<br>

---
<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Após cadastro bem-sucedido, usuário pode fazer login imediatamente ou explorar o sistema. |
| **AL02** | Usuário pode cancelar o cadastro a qualquer momento, retornando à página inicial. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | O CNPJ deve ser único no sistema e seguir formato válido (14 dígitos numéricos). |
| **RN02** | O email do hospital deve ser único e seguir formato válido de email. |
| **RN03** | O CPF do diretor deve ser único e válido (11 dígitos). |
| **RN04** | O email do diretor deve ser único no sistema. |
| **RN05** | A senha deve ter no mínimo 6 caracteres e passar por hash Bcrypt antes do armazenamento. |
| **RN06** | O cadastro de Hospital e Diretor deve ser realizado em uma transação atômica (tudo ou nada). |
| **RN07** | O cargo do primeiro usuário criado é automaticamente definido como DIRETOR. |
| **RN08** | O usuário criado é automaticamente ativado (campo `ativo = true`). |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | A página deve apresentar formulário em duas seções visualmente distintas: "Dados do Hospital" e "Dados do Diretor". |
| **RI02** | Todos os campos devem apresentar validação em tempo real com mensagens claras de erro abaixo de cada campo. |
| **RI03** | Após cadastro bem-sucedido, exibir mensagem de confirmação visual (toast/notificação) e redirecionar para página login. |

<br>

---

<br>

| **Nome do Campo** | **Tipo de Dado** | **Validação** | **Máscara** | **Descrição** |
|-------------------|------------------|---------------|-------------|---------------|
| nome (hospital) | Texto | Obrigatório, 3-100 caracteres | - | Nome oficial do hospital |
| cnpj | Texto | Obrigatório, 14 dígitos numéricos, único | 99.999.999/9999-99 | CNPJ do hospital |
| email (hospital) | Email | Obrigatório, formato válido, único | - | Email institucional |
| telefone (hospital) | Texto | Obrigatório, 10-11 dígitos | (99) 99999-9999 | Telefone principal |
| rua | Texto | Obrigatório, 3-100 caracteres | - | Nome da rua e número |
| bairro | Texto | Obrigatório, 3-50 caracteres | - | Bairro do hospital |
| cidade | Texto | Obrigatório, 3-50 caracteres | - | Cidade |
| uf | Texto | Obrigatório, 2 caracteres | AA | Unidade Federativa (sigla) |
| nome (diretor) | Texto | Obrigatório, 3-100 caracteres | - | Nome completo do diretor |
| email (diretor) | Email | Obrigatório, formato válido, único | - | Email pessoal para login |
| cpf | Texto | Obrigatório, 11 dígitos, único | 999.999.999-99 | CPF do diretor |
| senha | Password | Obrigatório, mínimo 6 caracteres | - | Senha de acesso (armazenada com hash) |
| telefone (diretor) | Texto | Opcional, 10-11 dígitos | (99) 99999-9999 | Telefone pessoal |
| genero | Seleção | Opcional, valores: Masculino/Feminino/Outro | - | Gênero do diretor |