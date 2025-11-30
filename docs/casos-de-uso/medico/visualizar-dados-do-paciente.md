### UC012 - Visualizar Dados do Paciente

| **Nome do Caso de Uso** | Visualizar Dados do Paciente |
|-------------------------|-------------------------------|
| **Descrição** | Permite ao Médico consultar informações detalhadas de um paciente, incluindo dados pessoais e histórico de consultas. |
| **Ator Envolvido** | Médico |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Visualiza agenda própria (UC011) e seleciona consulta. | - |
| Clica em "Ver Dados do Paciente" ou similar. | Busca e exibe informações completas do paciente. *(RN01, RN02, RI01)* |
| Visualiza dados pessoais do paciente. | Apresenta: nome, CPF, email, telefone, data de nascimento, gênero. *(RI02)* |
| Visualiza histórico de consultas anteriores do paciente. | Exibe lista de consultas realizadas previamente com este médico ou outros do hospital. *(RN03, AL01, RI03)* |
| Pode acessar relatórios médicos anteriores. | Exibe lista de relatórios com opção de visualizar detalhes. *(AL02, RI04)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Paciente não encontrado ou dados inconsistentes. Sistema exibe mensagem de erro. |
| **EX02** | Erro ao buscar dados do servidor. Sistema exibe mensagem de erro. |
| **EX03** | Médico não autenticado ou sessão expirada. Sistema redireciona para login. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Médico pode visualizar histórico completo de consultas do paciente (incluindo consultas com outros médicos do hospital). |
| **AL02** | Pode acessar e visualizar relatórios médicos anteriores do paciente. |
| **AL03** | Pode exportar dados do paciente (PDF) para impressão. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Apenas usuários com cargo MEDICO podem visualizar dados de pacientes. |
| **RN02** | Médico só pode visualizar dados de pacientes que têm ou tiveram consulta agendada com ele ou que pertencem ao mesmo hospital. |
| **RN03** | Histórico de consultas deve incluir: data, médico responsável, status, observações resumidas. |
| **RN04** | Dados sensíveis do paciente (CPF completo) podem ser parcialmente mascarados dependendo da política do sistema. |
| **RN05** | Sistema não permite edição de dados do paciente pelo médico (apenas visualização). |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Exibir dados do paciente em layout organizado e visualmente claro (cards ou seções). |
| **RI02** | Seção "Dados Pessoais" deve apresentar: avatar/iniciais, nome completo, CPF (mascarado), email, telefone, data de nascimento (com idade calculada), gênero. |
| **RI03** | Seção "Histórico de Consultas" deve apresentar timeline ou lista ordenada cronologicamente (mais recentes primeiro). |
| **RI04** | Seção "Relatórios Médicos" deve listar relatórios com data, médico autor e botão "Visualizar". |
| **RI05** | Incluir botão "Voltar" para retornar à agenda ou consulta anterior. |
