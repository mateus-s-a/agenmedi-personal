### UC009 - Visualizar Agenda de Médico

| **Nome do Caso de Uso** | Visualizar Agenda de Médico |
|-------------------------|------------------------------|
| **Descrição** | Permite ao Secretário visualizar a agenda de consultas de um médico específico, incluindo horários disponíveis e ocupados, para facilitar agendamento. |
| **Ator Envolvido** | Secretário |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Pesquisa médico desejado (UC007) ou acessa lista de médicos. | - |
| Seleciona médico e clica em "Ver Agenda". | Busca configurações de agenda (AgendaConfig) e consultas agendadas do médico. *(RN01, RN02)* |
| | Sistema exibe calendário visual com horários configurados e consultas marcadas. *(RI01, RI02)* |
| Visualiza agenda semanal/mensal do médico. | Apresenta visualmente horários de atendimento, consultas agendadas e intervalos (almoço). *(RN03, RI03)* |
| Pode navegar entre diferentes datas/semanas. | Atualiza visualização conforme navegação. *(AL01, RI04)* |
| Pode selecionar horário disponível para agendar. | Redireciona para UC010 com médico e horário pré-selecionados. *(AL02)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Médico não possui configuração de agenda definida. Sistema exibe mensagem "Agenda não configurada para este médico". |
| **EX02** | Erro ao buscar dados da agenda. Sistema exibe mensagem de erro. |
| **EX03** | Secretário não autenticado ou sem permissão. Sistema redireciona para login. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Secretário pode navegar entre dias/semanas/meses para visualizar disponibilidade futura. |
| **AL02** | Ao clicar em horário disponível, pode iniciar processo de agendamento (UC010). |
| **AL03** | Pode visualizar detalhes de consultas já agendadas (paciente, status, observações). |
| **AL04** | Pode filtrar visualização para mostrar apenas horários disponíveis ou todos. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Apenas usuários com cargo SECRETARIO podem visualizar agenda de médicos. |
| **RN02** | Sistema busca configurações de agenda (AgendaConfig) do médico, que define dias da semana, horários de início/fim e intervalos de almoço. |
| **RN03** | Sistema calcula horários disponíveis baseado em: configuração de agenda (dias/horários), duração padrão da consulta do médico, consultas já agendadas. |
| **RN04** | Horários de intervalo (almoço) devem ser exibidos mas não disponíveis para agendamento. |
| **RN05** | Consultas com status CANCELADA ou NAO_COMPARECEU liberam o horário novamente. |
| **RN06** | Sistema deve considerar apenas consultas do hospital do secretário. |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Exibir calendário visual (semanal ou mensal) com grade de horários. |
| **RI02** | Cada slot de horário deve indicar visualmente: disponível (verde), ocupado (vermelho), intervalo (cinza), fora do expediente (branco/vazio). |
| **RI03** | Exibir legenda clara explicando as cores/estados dos horários. |
| **RI04** | Incluir controles de navegação: botões "Semana Anterior/Próxima" ou "Mês Anterior/Próximo", seletor de data rápida. |
| **RI05** | Ao passar mouse sobre consulta agendada, exibir tooltip com informações: nome do paciente, horário, status. |
| **RI06** | Destacar dia atual no calendário. |
| **RI07** | Incluir resumo no topo: "X consultas agendadas hoje" ou "Próxima consulta: HH:MM". |
