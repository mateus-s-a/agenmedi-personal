### UC011 - Visualizar Agenda Própria

| **Nome do Caso de Uso** | Visualizar Agenda Própria |
|-------------------------|----------------------------|
| **Descrição** | Permite ao Médico visualizar sua própria agenda de consultas, incluindo consultas agendadas, confirmadas e realizadas. |
| **Ator Envolvido** | Médico |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Acessa Dashboard do Médico após autenticação. | Exibe painel com visualização automática da agenda. *(RI01)* |
| Visualiza agenda semanal/mensal. | Sistema busca e exibe consultas do médico logado. *(RN01, RN02, RI02)* |
| Pode navegar entre datas (dia/semana/mês). | Atualiza visualização conforme navegação. *(AL01, RI03)* |
| Clica em consulta específica para ver detalhes. | Exibe modal/painel com informações completas da consulta e dados do paciente. *(RN03, RI04)* |
| Pode acessar relatório médico da consulta (se existir). | Redireciona para visualização/edição do relatório (UC013/UC014). *(AL02)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Médico não possui consultas agendadas. Sistema exibe mensagem "Nenhuma consulta agendada". |
| **EX02** | Erro ao buscar dados da agenda. Sistema exibe mensagem de erro. |
| **EX03** | Médico não autenticado ou sessão expirada. Sistema redireciona para login. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Médico pode alternar visualização entre dia, semana ou mês. |
| **AL02** | Ao clicar em consulta realizada, pode acessar ou criar relatório médico. |
| **AL03** | Pode filtrar visualização por status: Todas, Agendadas, Confirmadas, Realizadas. |
| **AL04** | Pode acessar dados detalhados do paciente de cada consulta. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Apenas usuários com cargo MEDICO podem visualizar agenda própria. |
| **RN02** | Sistema exibe apenas consultas do médico logado (filtro por `medicoId`). |
| **RN03** | Para cada consulta, exibe: data/hora, nome do paciente, status, observações (se houver). |
| **RN04** | Consultas são ordenadas cronologicamente (mais próximas primeiro). |
| **RN05** | Sistema destaca visualmente consultas do dia atual. |
| **RN06** | Status possíveis: AGENDADA, CONFIRMADA, CANCELADA, REALIZADA, NAO_COMPARECEU. |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Dashboard deve ter agenda como componente principal, visível imediatamente após login. |
| **RI02** | Exibir calendário visual com consultas destacadas por cores de acordo com status. |
| **RI03** | Incluir controles de navegação temporal (Dia/Semana/Mês) e botões de navegação. |
| **RI04** | Ao clicar em consulta, abrir modal/painel lateral com: nome completo do paciente, CPF, telefone, data de nascimento, data/horário da consulta, observações, botão "Ver Dados do Paciente", botão "Criar/Ver Relatório". |
| **RI05** | Exibir resumo no topo: "X consultas hoje" ou "Próxima consulta: Paciente Y às HH:MM". |
| **RI06** | Consultas passadas devem ter aparência diferenciada (mais suaves). |
