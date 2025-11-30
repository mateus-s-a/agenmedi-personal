### UC015 - Definir Horários de Atendimento

| **Nome do Caso de Uso** | Definir Horários de Atendimento |
|-------------------------|----------------------------------|
| **Descrição** | Permite ao Médico configurar sua agenda de atendimento, definindo dias da semana, horários de início/fim e intervalos (almoço). |
| **Ator Envolvido** | Médico |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Acessa seção "Configurar Agenda" ou "Horários de Atendimento" no Dashboard. | Exibe interface de configuração de agenda com dias da semana. *(RI01)* |
| Seleciona dia da semana (Segunda, Terça, etc.). | Habilita campos para configurar horários daquele dia. *(RI02)* |
| Define horário de início e fim do expediente. | Valida se horário fim é posterior ao início. *(RN01, EX01, RI03)* |
| Define horário de intervalo/almoço (opcional). | Valida se intervalo está dentro do expediente. *(RN02, EX02, RI04)* |
| Repete configuração para outros dias da semana. | Permite configurar cada dia individualmente ou copiar configuração. *(AL01, RI05)* |
| Salva configurações de agenda. | Valida todas as configurações, cria/atualiza registros de AgendaConfig, exibe confirmação. *(RN03, RN04, RI06)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Horário de fim anterior ao horário de início. Sistema exibe erro no campo. |
| **EX02** | Horário de intervalo fora do expediente configurado. Sistema exibe erro. |
| **EX03** | Campos obrigatórios não preenchidos. Sistema destaca campos faltantes. |
| **EX04** | Erro ao salvar configurações. Sistema exibe mensagem de erro. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Médico pode copiar configuração de um dia para outros dias da semana (ex: "Copiar Segunda para Quarta e Sexta"). |
| **AL02** | Pode desabilitar atendimento em dias específicos (marcar como "Não atende"). |
| **AL03** | Pode editar configuração existente a qualquer momento. |
| **AL04** | Pode visualizar prévia da agenda semanal antes de salvar. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Apenas usuários com cargo MEDICO podem configurar própria agenda. |
| **RN02** | Horário de início deve ser anterior ao horário de fim no mesmo dia. |
| **RN03** | Se intervalo (almoço) for configurado, deve estar dentro do horário de expediente. |
| **RN04** | Sistema cria um registro de AgendaConfig para cada dia da semana configurado pelo médico. |
| **RN05** | Horários devem ser no formato HH:mm (24 horas). |
| **RN06** | Configurações existentes podem ser atualizadas. Sistema identifica por médico + dia da semana. |
| **RN07** | Se médico não configurar agenda, não poderá receber agendamentos automáticos. |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Exibir interface com lista visual dos 7 dias da semana (checkboxes ou toggle para habilitar/desabilitar). |
| **RI02** | Para cada dia habilitado, exibir campos: "Início do Expediente", "Fim do Expediente", "Início do Intervalo", "Fim do Intervalo". |
| **RI03** | Campos de horário devem ter seletor de tempo (time picker) ou máscara HH:mm. |
| **RI04** | Incluir opção "Sem intervalo" para dias sem pausa. |
| **RI05** | Botão "Copiar para outros dias" deve permitir seleção múltipla de dias destino. |
| **RI06** | Após salvar, exibir confirmação e visualização resumida da agenda semanal configurada. |
| **RI07** | Validação em tempo real para conflitos de horários. |

<br>

---

<br>

| **Nome do Campo** | **Tipo de Dado** | **Validação** | **Máscara** | **Descrição** |
|-------------------|------------------|---------------|-------------|---------------|
| diaSemana | Enum | Obrigatório | - | Dia da semana (SEGUNDA, TERCA, etc.) |
| horarioInicio | Tempo | Obrigatório, formato HH:mm | HH:mm | Horário de início do expediente |
| horarioFim | Tempo | Obrigatório, posterior a início | HH:mm | Horário de fim do expediente |
| almocoInicio | Tempo | Opcional, dentro do expediente | HH:mm | Início do intervalo |
| almocoFim | Tempo | Opcional, posterior a almocoInicio | HH:mm | Fim do intervalo |
