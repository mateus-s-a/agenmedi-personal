### UC006 - Editar Dados do Paciente

| **Nome do Caso de Uso** | Editar Dados do Paciente |
|-------------------------|---------------------------|
| **Descrição** | Permite ao Secretário atualizar informações cadastrais de um paciente existente no sistema. |
| **Ator Envolvido** | Secretário |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Acessa lista de pacientes no Dashboard. | Exibe lista de pacientes do hospital. *(UC008, RI01)* |
| Localiza paciente específico (via busca ou visualização). | - |
| Clica em botão "Editar" do paciente desejado. | Busca dados atuais do paciente e exibe formulário pré-preenchido. *(RN01, RI02)* |
| Modifica dados necessários (nome, email, telefone, etc.). | Valida alterações em tempo real. *(RN02, RN03, EX01, EX02, RI03)* |
| Confirma as alterações. | Valida todos os dados, atualiza registro do paciente, exibe confirmação. *(RN04, RI04)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Novo email já está em uso por outro paciente. Sistema exibe mensagem de erro. |
| **EX02** | Novo CPF já está cadastrado para outro paciente. Sistema exibe mensagem de erro. |
| **EX03** | Dados obrigatórios foram removidos. Sistema destaca campos faltantes. |
| **EX04** | Paciente não encontrado ou foi excluído. Sistema exibe mensagem de erro. |
| **EX05** | Secretário não tem permissão para editar este paciente (de outro hospital). Sistema exibe erro de autorização. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Secretário pode cancelar edição a qualquer momento, descartando alterações e retornando à lista. |
| **AL02** | Após edição bem-sucedida, secretário retorna automaticamente à visualização detalhada do paciente com dados atualizados. |
| **AL03** | Secretário pode resetar formulário para valores originais antes de confirmar. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Apenas usuários com cargo SECRETARIO podem editar dados de pacientes. |
| **RN02** | Secretário só pode editar pacientes vinculados ao seu hospital. |
| **RN03** | Não é permitido alterar o CPF do paciente por questões de integridade (CPF é identificador único). Se necessário, deve-se criar novo cadastro. |
| **RN04** | Se email for alterado, deve verificar unicidade no sistema. |
| **RN05** | Campos não alterados devem manter valores originais. |
| **RN06** | Sistema não permite alterar quem cadastrou o paciente (`cadastradoPorSecretarioId`) ou data de cadastro. |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Lista de pacientes deve ter botão "Editar" visível em cada linha ou no painel de detalhes do paciente. |
| **RI02** | Formulário de edição deve ser idêntico ao de cadastro, mas pré-preenchido com dados atuais. |
| **RI03** | Campos alterados devem ser destacados visualmente (ex: borda diferente) para fácil identificação. |
| **RI04** | Após edição bem-sucedida, exibir notificação de sucesso e atualizar visualização do paciente. |
| **RI05** | Campo CPF deve estar desabilitado (somente leitura) por questões de segurança. |
| **RI06** | Botões "Cancelar" e "Salvar Alterações" devem estar claramente visíveis. |

<br>

---

<br>

| **Nome do Campo** | **Tipo de Dado** | **Editável** | **Validação** | **Descrição** |
|-------------------|------------------|--------------|---------------|---------------|
| nome | Texto | Sim | Obrigatório, 3-100 caracteres | Nome completo do paciente |
| email | Email | Sim | Obrigatório, formato válido, único | Email do paciente |
| cpf | Texto | Não | - | CPF (somente leitura) |
| telefone | Texto | Sim | Opcional, 10-11 dígitos | Telefone de contato |
| genero | Seleção | Sim | Opcional | Gênero do paciente |
| dataNascimento | Data | Sim | Opcional, data passada | Data de nascimento |
