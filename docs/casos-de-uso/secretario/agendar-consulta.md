### UC010 - Agendar Consulta

| **Nome do Caso de Uso** | Agendar Consulta |
|-------------------------|-------------------|
| **Descrição** | Permite ao Secretário criar um novo agendamento de consulta, vinculando um paciente a um médico em data e horário específicos. |
| **Ator Envolvido** | Secretário |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Acessa funcionalidade "Agendar Consulta" no Dashboard. | Exibe formulário de agendamento. *(RI01)* |
| Seleciona ou pesquisa paciente. | Busca e exibe lista de pacientes, permite seleção. *(RN01, RI02)* |
| Seleciona ou pesquisa médico. | Busca e exibe lista de médicos, permite seleção. *(RN02, RI03)* |
| Após selecionar médico, visualiza horários disponíveis na data desejada. | Sistema calcula e exibe horários disponíveis baseado na agenda do médico. *(RN03, RN04, RI04)* |
| Seleciona data e horário desejado. | Valida disponibilidade do horário. *(RN05, EX01, RI05)* |
| Adiciona observações sobre a consulta (opcional). | - |
| Confirma o agendamento. | Valida todos os dados, cria registro de Consulta, vincula a secretário/médico/paciente/hospital, exibe confirmação. *(RN06, RN07, RN08, RI06)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Horário selecionado não está mais disponível (outro secretário agendou simultaneamente). Sistema exibe erro e atualiza horários disponíveis. |
| **EX02** | Médico não possui agenda configurada. Sistema exibe mensagem de erro. |
| **EX03** | Data/horário selecionado está no passado. Sistema impede seleção. |
| **EX04** | Dados obrigatórios não preenchidos (paciente ou médico). Sistema destaca campos. |
| **EX05** | Erro ao salvar agendamento. Sistema exibe mensagem de erro. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Secretário pode cancelar agendamento a qualquer momento antes de confirmar. |
| **AL02** | Após agendamento bem-sucedido, pode optar por: agendar outra consulta, visualizar agenda do médico, visualizar dados do paciente. |
| **AL03** | Se paciente não existir, pode cadastrar novo paciente diretamente (atalho para UC005). |
| **AL04** | Pode alterar seleção de médico ou paciente antes de confirmar. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Apenas usuários com cargo SECRETARIO podem agendar consultas. |
| **RN02** | Paciente e médico devem estar vinculados ao mesmo hospital do secretário. |
| **RN03** | Sistema calcula horários disponíveis baseado em: configuração de agenda do médico (AgendaConfig), duração padrão da consulta do médico, consultas já agendadas. |
| **RN04** | Não é possível agendar em horários já ocupados ou em intervalos (almoço) configurados. |
| **RN05** | Não é possível agendar consultas em datas/horários passados. |
| **RN06** | Status inicial da consulta é AGENDADA. |
| **RN07** | Sistema registra automaticamente: secretário que agendou (`agendadoPorId`), hospital (`hospitalId`), data/hora de criação (`criadoEm`). |
| **RN08** | Campo `dataHoraInicio` é o horário selecionado, `dataHoraFim` é calculado automaticamente (início + duração da consulta do médico). |
| **RN09** | Observações são opcionais e podem conter informações relevantes para a consulta. |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Formulário deve ser organizado em etapas claras: 1) Selecionar Paciente, 2) Selecionar Médico, 3) Escolher Data/Horário, 4) Confirmar. |
| **RI02** | Campo de seleção de paciente deve ter busca/autocomplete e botão "Cadastrar Novo Paciente". |
| **RI03** | Campo de seleção de médico deve ter busca/autocomplete e exibir especialidade de cada médico. |
| **RI04** | Após selecionar médico, exibir calendário interativo com horários disponíveis destacados. |
| **RI05** | Horários indisponíveis devem estar desabilitados visualmente (acinzentados). |
| **RI06** | Após agendamento, exibir confirmação com resumo: nome paciente, nome médico, data/horário, e opções de ação. |
| **RI07** | Incluir campo de observações (textarea) com contador de caracteres (limite 500). |

<br>

---

<br>

| **Nome do Campo** | **Tipo de Dado** | **Validação** | **Descrição** |
|-------------------|------------------|---------------|---------------|
| pacienteId | Seleção | Obrigatório | ID do paciente selecionado |
| medicoId | Seleção | Obrigatório | ID do médico selecionado |
| dataHoraInicio | DateTime | Obrigatório, futuro | Data e hora de início da consulta |
| dataHoraFim | DateTime | Calculado automaticamente | Data e hora de fim (início + duração) |
| observacoes | Texto longo | Opcional, max 500 caracteres | Observações sobre a consulta |
| status | Enum | Automático: AGENDADA | Status inicial da consulta |
