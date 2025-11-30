### UC014 - Atualizar Relatório Médico

| **Nome do Caso de Uso** | Atualizar Relatório Médico |
|-------------------------|----------------------------|
| **Descrição** | Permite ao Médico editar e atualizar um relatório médico existente para corrigir informações ou adicionar novos dados. |
| **Ator Envolvido** | Médico |

<br>

---

<br>

| **Interação entre Ator e Sistema** | |
|-------------------------------------|---|
| **Ator** | **Sistema** |
| Acessa relatório existente (via agenda, histórico ou busca). | - |
| Clica em "Editar Relatório". | Valida se médico logado é o autor do relatório. *(RN01, EX01)* |
| | Sistema exibe editor de relatório pré-preenchido com conteúdo atual. *(RI01)* |
| Modifica conteúdo do relatório conforme necessário. | Permite edição com formatação de texto. *(RI02)* |
| Salva alterações. | Valida conteúdo, atualiza registro de Relatorio, atualiza campo `atualizadoEm`, exibe confirmação. *(RN02, RN03, RI03)* |

<br>

---

<br>

| **Exceções** | |
|--------------|---|
| **EX01** | Médico logado não é o autor do relatório. Sistema bloqueia edição e exibe mensagem informativa. |
| **EX02** | Relatório não encontrado ou foi excluído. Sistema exibe mensagem de erro. |
| **EX03** | Conteúdo modificado está vazio. Sistema impede salvamento. |
| **EX04** | Erro ao salvar alterações. Sistema mantém conteúdo editado e exibe erro. |

<br>

---

<br>

| **Alternativas** | |
|------------------|---|
| **AL01** | Médico pode cancelar edição e descartar alterações, retornando à visualização anterior. |
| **AL02** | Pode salvar múltiplas vezes durante edição (salvamento incremental). |
| **AL03** | Após salvar, pode continuar visualizando o relatório ou retornar à origem (agenda/histórico). |

<br>

---

<br>

| **Regras de Negócio** | |
|-----------------------|---|
| **RN01** | Apenas o médico autor do relatório pode editá-lo (verificação por `medicoId`). |
| **RN02** | Campo `atualizadoEm` é automaticamente atualizado para data/hora da última modificação. |
| **RN03** | Não é possível alterar quem é o autor (`medicoId`) ou paciente (`pacienteId`) do relatório. |
| **RN04** | Conteúdo atualizado deve continuar tendo no mínimo 10 caracteres. |
| **RN05** | Sistema mantém histórico de atualizações através do campo `atualizadoEm` (versionamento completo é opcional para versões futuras). |

<br>

---

<br>

| **Requisitos de Interface com o Usuário** | |
|--------------------------------------------|---|
| **RI01** | Editor deve ser idêntico ao de criação (UC013), mas pré-preenchido com conteúdo atual do relatório. |
| **RI02** | Destacar visualmente que está em modo de edição (ex: banner no topo "Editando Relatório"). |
| **RI03** | Após salvar, exibir notificação de sucesso "Relatório atualizado" com timestamp. |
| **RI04** | Incluir botões: "Salvar Alterações", "Cancelar". |
| **RI05** | Mostrar data de última atualização na interface ("Última atualização: DD/MM/AAAA HH:MM"). |
