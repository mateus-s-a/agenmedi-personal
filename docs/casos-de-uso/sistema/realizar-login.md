### UC018 - Realizar Login

| **Nome do Caso de Uso** | Realizar Login |
|-------------------------|----------------|
| **Descrição** | Permite que usuários (Diretor, Secretário, Médico) autentiquem-se no sistema usando email e senha para acessar funcionalidades conforme seu cargo. |
| **Ator Envolvido** | Todos os usuários do sistema (Diretor, Secretário, Médico) |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Acessa página de login do sistema. | Exibe formulário com campos email e senha. *(RI01)* |
| Preenche email e senha. | Valida formato de email em tempo real. *(RI02)* |
| Clica em "Entrar" ou pressiona Enter. | Valida credenciais no banco de dados. *(RN01, RN02, RN03)* |
| | Se válido: gera token JWT, retorna dados do usuário e redireciona para dashboard específico do cargo. *(RN04, RN05, RI03)* |
| | Se inválido: exibe mensagem de erro genérica. *(EX01, RI04)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Email ou senha incorretos. Sistema exibe mensagem genérica "Email ou senha inválidos" (não especifica qual campo está errado por segurança). |
| **EX02** | Usuário desativado (campo `ativo = false`). Sistema exibe mensagem "Conta desativada. Entre em contato com o administrador". |
| **EX03** | Campos vazios. Sistema destaca campos obrigatórios. |
| **EX04** | Erro no servidor. Sistema exibe mensagem de erro e sugere tentar novamente. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Após login bem-sucedido, usuário é redirecionado para dashboard específico de seu cargo (Diretor → Dashboard Administrativo, Secretário → Dashboard de Atendimento, Médico → Dashboard Médico). |
| **AL02** | Pode acessar link "Esqueci minha senha" (funcionalidade futura). |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Sistema valida email e senha comparando com registros da tabela Usuario. |
| **RN02** | Senha armazenada é hash Bcrypt, comparação feita através de função de comparação de hash. |
| **RN03** | Apenas usuários com campo `ativo = true` podem realizar login. |
| **RN04** | Em caso de autenticação bem-sucedida, sistema gera token JWT contendo: `id`, `email`, `cargo`, `hospitalId`. |
| **RN05** | Token JWT tem tempo de expiração configurável (padrão: 7 dias). |
| **RN06** | Sistema registra data/hora do último login (opcional para versão futura). |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Página de login deve ser simples, limpa, com foco nos campos de autenticação. |
| **RI02** | Campos devem ter validação em tempo real: email com formato válido, senha com mínimo de caracteres. |
| **RI03** | Após login bem-sucedido, exibir feedback visual (spinner ou mensagem "Entrando...") durante redirecionamento. |
| **RI04** | Mensagens de erro devem ser claras mas genéricas para segurança (não informar se email existe ou não). |
| **RI05** | Incluir opção "Lembrar-me" (manter sessão) e "Esqueci minha senha" (funcionalidade futura). |
| **RI06** | Página responsiva, funcional em todos os dispositivos. |

<br>

---

<br>

| **Nome do Campo** | **Tipo de Dado** | **Validação** | **Descrição** |
|-------------------|------------------|---------------|---------------|
| email | Email | Obrigatório, formato válido | Email cadastrado do usuário |
| senha | Password | Obrigatório, mínimo 6 caracteres | Senha de acesso |
