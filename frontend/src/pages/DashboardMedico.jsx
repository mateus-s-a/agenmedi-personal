import { useState, useEffect } from "react";
import { Hospital, Trash2, House, Calendar, Clock, LogOut, Plus, Edit, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function DashboardMedico() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("Painel");

  // Estados para agenda
  const [showModal, setShowModal] = useState(false);
  const [editingType, setEditingType] = useState(null);
  const [agendas, setAgendas] = useState([]);

  // Estados para pacientes
  const [pacientes, setPacientes] = useState([]);
  const [consultas, setConsultas] = useState([]);

  // status das consultas dos pacientes
  const statusConfig = {
    AGENDADA: { label: "Agendada", color: "bg-yellow-100 text-yellow-800" },
    CONFIRMADA: { label: "Confirmada", color: "bg-blue-100 text-blue-800" },
    CANCELADA: { label: "Cancelada", color: "bg-red-100 text-red-800" },
    REALIZADA: { label: "Realizada", color: "bg-green-100 text-green-800" },
    NAO_COMPARECEU: { label: "Não compareceu", color: "bg-gray-200 text-gray-700" },
  };

  const statusAtiva = ["AGENDADA", "CONFIRMADA", "REMARCADA"];

  // Exibe a quantidade de consultas da semana
  function inicioDaSemana(data) {
    const d = new Date(data);
    const dia = d.getDay(); // 0 = domingo, 6 = sábado
    d.setDate(d.getDate() - dia); // volta até o domingo
    d.setHours(0, 0, 0, 0); // zera horário
    return d;
  }

  function fimDaSemana(data) {
    const inicio = inicioDaSemana(data);
    const fim = new Date(inicio);
    fim.setDate(fim.getDate() + 6); // vai até sábado
    fim.setHours(23, 59, 59, 999); // final do dia
    return fim;
  }

  const hoje = new Date();
  const inicioSemana = inicioDaSemana(hoje);
  const fimSemana = fimDaSemana(hoje);

  const consultasSemana = consultas.filter((consulta) => {
  if (!consulta.dataHoraInicio) return false;

  const dataISO = consulta.dataHoraInicio.split("T")[0]; // "2025-11-30"
  const [ano, mes, dia] = dataISO.split("-").map(Number);
  const dataConsulta = new Date(ano, mes - 1, dia);
  dataConsulta.setHours(0, 0, 0, 0);

  return (
    dataConsulta >= inicioSemana &&
    dataConsulta <= fimSemana &&
    ["AGENDADA", "CONFIRMADA", "REMARCADA"].includes(consulta.status)
  );
});


  // formatar telefone 
  function formatarTelefoneExibicao(telefone) {
  if (!telefone) return "-";

  const limpo = telefone.replace(/\D/g, '').slice(0, 11);

  if (limpo.length === 11) {
    return limpo.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
  }

  if (limpo.length === 10) {
    return limpo.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3');
  }

  return telefone; // fallback
  }

  // formatação de hora para exibição 
  function formatarDataHora(dataISO) {
  if (!dataISO) return "-";

  const dataSemUTC = dataISO.replace("Z", "");
  const data = new Date(dataSemUTC);

  const dataFormatada = data.toLocaleDateString("pt-BR");
  const horaFormatada = data.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return `${dataFormatada} às ${horaFormatada}`;
}
  // Formulário da agenda
  const [formAgenda, setFormAgenda] = useState({
    diaSemana: "",
    horarioInicio: "",
    horarioFim: "",
    almocoInicio: "",
    almocoFim: ""
  });

  const [error, setError] = useState("");

  const apiUrl = import.meta.env.VITE_BACKEND_URL;
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");


  // Dias da semana 
  const dias = [
    { valor: "SEGUNDA", label: "Segunda-feira" },
    { valor: "TERCA", label: "Terça-feira" },
    { valor: "QUARTA", label: "Quarta-feira" },
    { valor: "QUINTA", label: "Quinta-feira" },
    { valor: "SEXTA", label: "Sexta-feira" },
    { valor: "SABADO", label: "Sábado" },
    { valor: "DOMINGO", label: "Domingo" }
  ];

  // Formulário inicial da agenda
  const inicialFormAgenda = {
    diaSemana: "",
    horarioInicio: "",
    horarioFim: "",
    almocoInicio: "",
    almocoFim: ""
  };

  // Carrega as agendas e pacientes do médico
  useEffect(() => {
    carregarAgendas();
    carregarPacientes();
  }, []);

  // GET: Carrega agendas do médico
  async function carregarAgendas() {
    try {
      const resposta = await fetch(`${apiUrl}/agendas/${user.perfilId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!resposta.ok) {
        throw new Error("Erro ao carregar agendas");
      }

      const listaAgendas = await resposta.json();
      setAgendas(listaAgendas);
    } catch (error) {

    }
  }

  // GET: Carrega pacientes do médico
  async function carregarPacientes() {
    try {
      const respostaConsultas = await fetch(`${apiUrl}/consultas/por-medico/${user.perfilId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      if (!respostaConsultas.ok) {
        throw new Error('Erro ao buscar consultas do médico')
      }

      const listaConsultas = await respostaConsultas.json()
      console.log('CONSULTAS DO MÉDICO:', listaConsultas)

      setConsultas(listaConsultas)

      const pacientesRespostas = await fetch(`${apiUrl}/pacientes`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      if (!pacientesRespostas.ok) {
        throw new Error('Erro ao buscar pacientes')
      }

      const listaPacientes = await pacientesRespostas.json()
      console.log('LISTA DE PACIENTES:', listaPacientes)

      setPacientes(listaPacientes)
    } catch (error) {
      console.error('ERRO NO carregarPacientes:', error)
    }
  }

  // Valida formulário da agenda
  function validarAgenda() {
    const f = formAgenda;

    if (!f.diaSemana) return "Dia da semana é obrigatório.";
    if (!f.horarioInicio) return "Horário de início é obrigatório.";
    if (!f.horarioFim) return "Horário de fim é obrigatório.";

    // Valida se horário fim é depois do início
    if (f.horarioInicio >= f.horarioFim) {
      return "Horário de fim deve ser após o horário de início.";
    }

    // Valida horário de almoço se preenchido
    if (f.almocoInicio || f.almocoFim) {
      if (!f.almocoInicio || !f.almocoFim) {
        return "Preencha ambos os horários de almoço.";
      }
      if (f.almocoInicio >= f.almocoFim) {
        return "Horário de fim do almoço deve ser após o início.";
      }
      if (f.almocoInicio < f.horarioInicio || f.almocoFim > f.horarioFim) {
        return "Horário de almoço deve estar dentro do expediente.";
      }
    }

    // Verifica se já existe agenda para este dia
    const agendaExistente = agendas.find(agenda =>
      agenda.diaSemana === f.diaSemana && agenda.id !== editingType?.id
    );
    if (agendaExistente) {
      return "Já existe uma agenda para este dia da semana.";
    }

    return null;
  }

  // POST: Cria nova agenda
  async function criarAgenda() {
    const erro = validarAgenda();
    if (erro) {
      setError(erro);
      return;
    }

    const body = {
      medicoId: user.perfilId,
      diaSemana: formAgenda.diaSemana,
      horarioInicio: formAgenda.horarioInicio,
      horarioFim: formAgenda.horarioFim,
      almocoInicio: formAgenda.almocoInicio || null,
      almocoFim: formAgenda.almocoFim || null
    };
    console.log("BODY ENVIADO PARA O BACKEND:", body);  // <-- AQUI

    try {
      const resposta = await fetch(`${apiUrl}/agendas`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!resposta.ok) {
        const erroText = await resposta.text();
        console.error("ERRO BACKEND AGENDA:", erroText);
        throw new Error(erroText || "Erro ao criar agenda");
      }

      await carregarAgendas();
      limparFormularios();
      setShowModal(false);
    } catch (error) {
      alert("Erro ao criar agenda:");
    }
  }

  // PATCH: Atualiza agenda existente
  async function atualizarAgenda() {
    const erro = validarAgenda();
    if (erro) {
      setError(erro);
      return;
    }

    const body = {
      diaSemana: formAgenda.diaSemana,
      horarioInicio: formAgenda.horarioInicio,
      horarioFim: formAgenda.horarioFim,
      almocoInicio: formAgenda.almocoInicio || null,
      almocoFim: formAgenda.almocoFim || null
    };

    try {
      const resposta = await fetch(`${apiUrl}/agendas/${editingType.id}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!resposta.ok) {
        const erroText = await resposta.text();
        throw new Error(erroText || "Erro ao atualizar agenda");
      }

      await carregarAgendas();
      limparFormularios();
      setShowModal(false);
      setEditingType(null);
    } catch (error) {
      console.error("Erro:", error);
      alert(`Erro ao atualizar agenda: ${error.message}`);
    }
  }

  // DELETE: Exclui agenda
  async function excluirAgenda(id) {
    if (!confirm("Tem certeza que deseja excluir esta agenda?")) {
      return;
    }

    try {
      const resposta = await fetch(`${apiUrl}/agendas/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!resposta.ok) {
        const erroText = await resposta.text();
        throw new Error(erroText || "Erro ao excluir agenda");
      }

      await carregarAgendas();
    } catch (error) {
      console.error("Erro:", error);
      alert(`Erro ao excluir agenda: ${error.message}`);
    }
  }

  // Prepara formulário para edição
  function editarAgenda(agenda) {
    setFormAgenda({
      diaSemana: agenda.diaSemana,
      horarioInicio: agenda.horarioInicio.substring(0, 5),
      horarioFim: agenda.horarioFim.substring(0, 5),
      almocoInicio: agenda.almocoInicio ? agenda.almocoInicio.substring(0, 5) : "",
      almocoFim: agenda.almocoFim ? agenda.almocoFim.substring(0, 5) : ""
    });
    setEditingType(agenda);
    setShowModal("agenda");
  }

  // Limpa formulários
  function limparFormularios() {
    setFormAgenda(inicialFormAgenda);
    setError("");
  }

  // Modal para novo cadastro
  const handleNew = (tipo) => {
    setEditingType(null);
    limparFormularios();
    setShowModal(tipo);
  };

  // Formata horário para exibição
  function formatarHorario(horario) {
    if (!horario) return "-";
    return horario.substring(0, 5);
  }

  // Formata dia da semana para exibição
  function formatarDiaSemana(dia) {
    const diaEncontrado = dias.find(d => d.valor === dia);
    return diaEncontrado ? diaEncontrado.label : dia;
  }

  // Modal
  const renderModal = (title, fields) => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="absolute inset-0" onClick={() => setShowModal(false)}></div>
      <div
        className="relative bg-white rounded-2xl shadow-2xl p-6 w-[400px] max-h-[90vh] overflow-y-auto animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold mb-4 text-[#215f5b]">{title}</h2>
        <form
          className="flex flex-col gap-3"
          onSubmit={async (e) => {
            e.preventDefault();
            const erro = validarAgenda();
            if (erro) return setError(erro);

            if (editingType) {
              await atualizarAgenda();
            } else {
              await criarAgenda();
            }
          }}
        >
          {fields.map((field, i) => (
            <div key={i} className="flex flex-col">
              <label className="text-gray-700 mb-1 font-medium">{field.label}</label>
              {field.type === "select" ? (
                <select
                  name={field.name}
                  value={formAgenda[field.name]}
                  onChange={(e) => setFormAgenda({ ...formAgenda, [field.name]: e.target.value })}
                  className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#215f5b] focus:border-transparent"
                >
                  <option value="" disabled hidden>Selecione</option>
                  {field.options?.map((op) => (
                    <option key={op.valor} value={op.valor}>{op.label}</option>
                  ))}
                </select>
              ) : (
                <input
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={formAgenda[field.name]}
                  onChange={(e) => {
                    setFormAgenda(prev => ({ ...prev, [field.name]: e.target.value }));
                  }}
                  className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#215f5b] focus:border-transparent"
                />
              )}
            </div>
          ))}
          {error && (
            <p className="text-red-600 text-sm font-semibold mt-2">
              {error}
            </p>
          )}
          <div className="flex justify-end mt-4 gap-3">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="cursor-pointer px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="cursor-pointer px-4 py-2 bg-[#215f5b] text-white rounded-lg hover:bg-[#2a706b] transition"
            >
              {editingType ? "Atualizar" : "Salvar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#e1f3f4] text-gray-800">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-[#338b85] via-[#5dc1b9] to-[#9ce0db] shadow-xl flex flex-col justify-between overflow-hidden">
        <div>
          <div className="p-6 border-b border-gray-200">
            <div className="flex item-center justify-center gap-2">
              <Hospital className="text-gray-800 h-7 w-7" />
              <h1 className="text-2xl font-bold text-gray"> AgenMedi</h1>
            </div>
          </div>

          <nav className="mt-6 flex flex-col gap-2 px-4">
            <button
              className={`cursor-pointer p-2 rounded-xl flex items-center gap-2 transition-colors duration-200 ${activeSection === "Painel"
                ? "bg-[#215f5b] text-white"
                : "text-gray-900 hover:bg-blue-50 hover:text-[#215f5b]"
                }`}
              onClick={() => setActiveSection("Painel")}
            >
              <House className="h-5 w-5" /> Painel
            </button>

            <button
              className={`cursor-pointer p-2 rounded-xl flex items-center gap-2 transition-colors duration-200 ${activeSection === "agenda"
                ? "bg-[#215f5b] text-white"
                : "text-gray-900 hover:bg-blue-50 hover:text-[#215f5b]"
                }`}
              onClick={() => setActiveSection("agenda")}
            >
              <Calendar className="h-5 w-5" /> Minha Agenda
            </button>

            <button
              className={`cursor-pointer p-2 rounded-xl flex items-center gap-2 transition-colors duration-200 ${activeSection === "pacientes"
                ? "bg-[#215f5b] text-white"
                : "text-gray-900 hover:bg-blue-50 hover:text-[#215f5b]"
                }`}
              onClick={() => setActiveSection("pacientes")}
            >
              <Users className="h-5 w-5" /> Meus Pacientes
            </button>

            <button onClick={() => navigate('/login')} className="cursor-pointer p-2 rounded-2xl flex items-center gap-2 text-gray-900 hover:bg-red-50 hover:text-red-600 transition">
              <LogOut className="h-5 w-5" /> Sair
            </button>
          </nav>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        {activeSection === "Painel" && (
          <section className="space-y-8">
            {/* Header do Painel */}
            <div className="bg-[#215f5b] text-white rounded-2xl shadow-xl p-6">
              <h1 className="text-2xl font-bold mb-4">Dr(a). {user.nome}, bem-vindo(a)!</h1>
              <p className="text-lg mb-2"><strong>E-mail:</strong> {user.email}</p>
              <p className="text-white/80">Gerencie sua agenda e consultas</p>
            </div>

            {/* Cards de Resumo */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center">
                <Calendar className="h-10 w-10 text-[#215f5b] mb-3" />
                <h3 className="text-sm font-medium text-gray-600">Dias na Agenda</h3>
                <p className="text-3xl font-bold text-[#215f5b]">{agendas.length}</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center">
                <Users className="h-10 w-10 text-[#215f5b] mb-3" />
                <h3 className="text-sm font-medium text-gray-600">Total de Pacientes</h3>
                <p className="text-3xl font-bold text-[#215f5b]">{pacientes.length}</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center">
                <Clock className="h-10 w-10 text-[#215f5b] mb-3" />
                <h3 className="text-sm font-medium text-gray-600">Consultas Marcadas</h3>
                <p className="text-3xl font-bold text-[#215f5b]">{consultasSemana.length}</p>
              </div>
            </div>

            {/* Seção da Agenda no Painel */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h2 className="text-xl font-bold text-[#215f5b]">Minha Agenda</h2>
                <button
                  onClick={() => handleNew("agenda")}
                  className="flex items-center gap-2 bg-[#215f5b] text-white px-4 py-2 rounded-lg hover:bg-[#2a706b] transition cursor-pointer whitespace-nowrap"
                >
                  <Plus className="h-4 w-4" /> Nova Agenda
                </button>
              </div>

              {agendas.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">Nenhuma agenda cadastrada</h3>
                  <p className="text-gray-500 mb-4 text-sm">Comece criando sua primeira agenda</p>
                  <button
                    onClick={() => handleNew("agenda")}
                    className="bg-[#215f5b] text-white px-4 py-2 rounded-lg hover:bg-[#2a706b] transition cursor-pointer"
                  >
                    Criar Primeira Agenda
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                  {agendas.map((agenda) => (
                    <div key={agenda.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-[#215f5b] mb-2">
                            {formatarDiaSemana(agenda.diaSemana)}
                          </h3>

                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-gray-600" />
                              <span className="font-medium text-sm">Expediente:</span>
                              <span className="text-sm">{formatarHorario(agenda.horarioInicio)} - {formatarHorario(agenda.horarioFim)}</span>
                            </div>

                            {agenda.almocoInicio && agenda.almocoFim && (
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-gray-600" />
                                <span className="font-medium text-sm">Almoço:</span>
                                <span className="text-sm">{formatarHorario(agenda.almocoInicio)} - {formatarHorario(agenda.almocoFim)}</span>
                              </div>
                            )}

                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm">Duração:</span>
                              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                                {Math.round((new Date(`1970-01-01T${agenda.horarioFim}`) - new Date(`1970-01-01T${agenda.horarioInicio}`)) / (1000 * 60 * 60))}h
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-1 ml-3">
                          <button
                            onClick={() => editarAgenda(agenda)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition cursor-pointer"
                            title="Editar agenda"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => excluirAgenda(agenda.id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded transition cursor-pointer"
                            title="Excluir agenda"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Seção de Pacientes no Painel */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-[#215f5b]">Meus Pacientes</h2>
              </div>

              {consultas.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    Nenhum paciente encontrado
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Os pacientes aparecerão aqui quando tiverem consultas agendadas com você.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {consultas.slice(0, 6).map((consulta) => {
                      const paciente = pacientes.find(
                        (p) => String(p.id) === String(consulta.pacienteId)
                      );

                      if (!paciente) return null;

                      return (
                        <div
                          key={consulta.id}
                          className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow"
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <Users className="h-6 w-6 text-[#215f5b]" />
                            <h3 className="text-lg font-semibold text-[#215f5b]">
                              {paciente.nome}
                            </h3>
                          </div>

                          <div className="space-y-2 text-sm">
                            <p><strong>Email:</strong> {paciente.email}</p>
                            <p><strong>Telefone:</strong> {formatarTelefoneExibicao(paciente.telefone)}</p>
                            <p>
                              <strong>Consulta:</strong>{" "}
                              {formatarDataHora(consulta.dataHoraInicio)}
                            </p>
                            <div className="mt-2">
                              <span
                                className={`text-1xl font-semibold px-4 py-1 rounded-full ${statusConfig[consulta.status]?.color || "bg-gray-100 text-gray-700"
                                  }`}
                              >
                                {statusConfig[consulta.status]?.label || consulta.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {consultas.length > 6 && (
                    <div className="mt-6 text-center">
                      <button
                        onClick={() => setActiveSection("pacientes")}
                        className="text-[#215f5b] hover:text-[#2a706b] font-semibold cursor-pointer"
                      >
                        Ver todos os pacientes →
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </section>
        )}

        {activeSection === "agenda" && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-2xl font-bold text-[#215f5b]">Minha Agenda</h2>
              <button
                onClick={() => handleNew("agenda")}
                className="flex items-center gap-2 bg-[#215f5b] text-white px-4 py-2 rounded-lg hover:bg-[#2a706b] transition cursor-pointer whitespace-nowrap"
              >
                <Plus className="h-5 w-5" /> Nova Agenda
              </button>
            </div>

            {agendas.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">Nenhuma agenda cadastrada</h3>
                <p className="text-gray-500 mb-4">Comece criando sua primeira agenda para definir seus horários de atendimento.</p>
                <button
                  onClick={() => handleNew("agenda")}
                  className="bg-[#215f5b] text-white px-6 py-2 rounded-lg hover:bg-[#2a706b] transition cursor-pointer"
                >
                  Criar Primeira Agenda
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {agendas.map((agenda) => (
                  <div key={agenda.id} className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-[#215f5b] flex-1">
                        {formatarDiaSemana(agenda.diaSemana)}
                      </h3>
                      <div className="flex gap-2 ml-3">
                        <button
                          onClick={() => editarAgenda(agenda)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
                          title="Editar agenda"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => excluirAgenda(agenda.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
                          title="Excluir agenda"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-600" />
                        <span className="font-medium text-sm">Expediente:</span>
                        <span className="text-sm">{formatarHorario(agenda.horarioInicio)} - {formatarHorario(agenda.horarioFim)}</span>
                      </div>

                      {agenda.almocoInicio && agenda.almocoFim && (
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-gray-600" />
                          <span className="font-medium text-sm">Almoço:</span>
                          <span className="text-sm">{formatarHorario(agenda.almocoInicio)} - {formatarHorario(agenda.almocoFim)}</span>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">Duração:</span>
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                          {Math.round((new Date(`1970-01-01T${agenda.horarioFim}`) - new Date(`1970-01-01T${agenda.horarioInicio}`)) / (1000 * 60 * 60))}h
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeSection === "pacientes" && (
          <section className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-[#215f5b]">Meus Pacientes</h2>
            </div>

            {consultas.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  Nenhum paciente encontrado
                </h3>
                <p className="text-gray-500">
                  Os pacientes aparecerão aqui quando tiverem consultas agendadas com você.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {consultas.map((consulta) => {
                  const paciente = pacientes.find(
                    (p) => String(p.id) === String(consulta.pacienteId)
                  );

                  if (!paciente) return null;

                  return (
                    <div
                      key={consulta.id}
                      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <Users className="h-6 w-6 text-[#215f5b]" />
                        <h3 className="text-lg font-semibold text-[#215f5b]">
                          {paciente.nome}
                        </h3>
                      </div>

                      <div className="space-y-2 text-sm">
                        <p>
                          <strong>Email:</strong> {paciente.email}
                        </p>

                        <p>
                          <strong>Telefone:</strong> {formatarTelefoneExibicao(paciente.telefone)}
                        </p>

                        <p>
                          <strong>Consulta:</strong>{" "}
                          {formatarDataHora(consulta.dataHoraInicio)}
                        </p>
                        <div className="mt-2">
                              <span
                                className={`text-1xl font-semibold px-4 py-1 rounded-full ${statusConfig[consulta.status]?.color || "bg-gray-100 text-gray-700"
                                  }`}
                              >
                                {statusConfig[consulta.status]?.label || consulta.status}
                              </span>
                            </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}


        {/* Modal */}
        {showModal === "agenda" &&
          renderModal(
            editingType ? "Editar Agenda" : "Nova Agenda",
            [
              { name: "diaSemana", type: "select", label: "Dia da Semana:", options: dias },
              { name: "horarioInicio", type: "time", placeholder: "08:00", label: "Horário de Início:" },
              { name: "horarioFim", type: "time", placeholder: "18:00", label: "Horário de Fim:" },
              { name: "almocoInicio", type: "time", placeholder: "12:00", label: "Início do Almoço (opcional):" },
              { name: "almocoFim", type: "time", placeholder: "13:00", label: "Fim do Almoço (opcional):" },
            ]
          )
        }
      </main>
    </div>
  );
}