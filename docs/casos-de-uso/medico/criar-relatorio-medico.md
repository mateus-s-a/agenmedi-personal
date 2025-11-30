### UC013 - Criar Relatório Médico

| **Nome do Caso de Uso** | Criar Relatório Médico |
|-------------------------|------------------------|
| **Descrição** | Permite ao Médico criar um relatório médico após realizar uma consulta, documentando diagnóstico, prescrições e observações. |
| **Ator Envolvido** | Médico |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Visualiza agenda e seleciona consulta realizada ou em andamento. | - |
| Clica em "Criar Relatório" para a consulta selecionada. | Valida se consulta pertence ao médico e se não possui relatório já criado. *(RN01, RN02, EX01)* |
| | Sistema exibe editor de relatório com dados da consulta pré-carregados. *(RI01)* |
| Redige conteúdo do relatório médico (diagnóstico, prescrições, observações, etc.). | Permite formatação de texto e organização de informações. *(RI02, RI03)* |
| Salva rascunho do relatório (opcional). | Sistema salva temporariamente conteúdo para evitar perda de dados. *(AL01)* |
| Finaliza e confirma criação do relatório. | Valida conteúdo, cria registro de Relatorio vinculado a médico e paciente, exibe confirmação. *(RN03, RN04, RI04)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Consulta já possui relatório criado. Sistema exibe mensagem e oferece opção de editar relatório existente (UC014). |
| **EX02** | Conteúdo do relatório está vazio. Sistema exige preenchimento mínimo. |
| **EX03** | Erro ao salvar relatório. Sistema exibe mensagem de erro e mantém conteúdo para nova tentativa. |
| **EX04** | Médico não autenticado ou sessão expirada durante edição. Sistema salva rascunho e redireciona para login. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Médico pode salvar rascunho do relatório e retornar para finalizar posteriormente. |
| **AL02** | Pode cancelar criação do relatório antes de finalizar (descartar rascunho ou manter). |
| **AL03** | Pode usar templates pré-definidos para agilizar preenchimento de seções comuns. |
| **AL04** | Após criar relatório, pode atualizá-lo imediatamente (UC014) se necessário. |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Apenas usuários com cargo MEDICO podem criar relatórios médicos. |
| **RN02** | Médico só pode criar relatório para consultas onde ele é o médico responsável. |
| **RN03** | Um relatório deve estar vinculado obrigatoriamente a um médico e um paciente. |
| **RN04** | Sistema registra automaticamente data/hora de criação (`criadoEm`) e última atualização (`atualizadoEm`). |
| **RN05** | Conteúdo do relatório deve ter no mínimo 10 caracteres (para evitar relatórios vazios acidentais). |
| **RN06** | Relatório criado pode ser editado posteriormente pelo mesmo médico. |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Editor deve exibir no topo: nome do paciente, data da consulta, nome do médico (logado). |
| **RI02** | Fornecer editor de texto rico (rich text editor) com formatação básica: negrito, itálico, listas, títulos. |
| **RI03** | Organizar editor em seções sugeridas (podem ser colapsáveis): Anamnese, Exame Físico, Diagnóstico, Prescrição, Observações. |
| **RI04** | Incluir botões claros: "Salvar Rascunho", "Cancelar", "Finalizar Relatório". |
| **RI05** | Exibir contador de caracteres e indicador de salvamento automático (se implementado). |
| **RI06** | Após finalizar, exibir confirmação e opções: "Ver Relatório", "Voltar à Agenda". |

<br>

---

<br>

| **Nome do Campo** | **Tipo de Dado** | **Validação** | **Descrição** |
|-------------------|------------------|---------------|---------------|
| conteudo | Texto longo | Obrigatório, mínimo 10 caracteres | Conteúdo completo do relatório médico |
| medicoId | UUID | Automático (médico logado) | ID do médico autor |
| pacienteId | UUID | Automático (da consulta) | ID do paciente |
| criadoEm | DateTime | Automático | Data/hora de criação |
| atualizadoEm | DateTime | Automático | Data/hora de última atualização |
