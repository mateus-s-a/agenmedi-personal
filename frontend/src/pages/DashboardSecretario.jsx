import { useState, useEffect } from "react";
import { House, UserPlus, Hospital, Users, LogOut, Calendar, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function DashboardSecretario() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("Painel");

  // estados para o modal de cadastro
  const [showModal, setShowModal] = useState(false);
  const [editingType, setEditingType] = useState(null);
  const [editing, setEditing] = useState(null);

  // estados para o modal de consultas
  const [showConsultaModal, setShowConsultaModal] = useState(false);
  const [dataConsulta, setDataConsulta] = useState(new Date().toISOString().split('T')[0]); // Data de hoje padrão
  const [consultasDoDia, setConsultasDoDia] = useState([]);

  // estados para o modal de agenda
  const [showAgendaMedicoModal, setShowAgendaMedicoModal] = useState(false);
  const [medicoAgendaAtual, setMedicoAgendaAtual] = useState(null);

  // Estados para Filtros
  const [filtroPaciente, setFiltroPaciente] = useState('');
  const [filtroMedico, setFiltroMedico] = useState('');
  const [filtroEspecialidade, setFiltroEspecialidade] = useState('');

  // estados para carregar
  const [hospital, setHospital] = useState({});
  const [medicos, setMedicos] = useState([]); // medicos do hospital atual
  const [todosMedicos, setTodosMedicos] = useState([]); // medicos de todos os hospitais
  const [pacientes, setPacientes] = useState([]); // pacientes do hospital atual
  const [todosPacientes, setTodosPacientes] = useState([]); // pacientes de todos os hospitais
  const [consultas, setConsultas] = useState([]); // consultas do id atual
  const [todasConsultasHospital, setTodasConsultasHospital] = useState([]); // consultas do hospital
  const [agenda, setAgenda] = useState([]); // agenda do medico atual
  
  const apiUrl = import.meta.env.VITE_BACKEND_URL; // url do back vindo de .env
  const token = localStorage.getItem("token"); 
  const user = JSON.parse(localStorage.getItem("user") || "{}"); // pega o user do localStorage convertido para js

  const GENEROS = [
    "Homem",
    "Mulher",
    "Outro",
    "Prefiro não informar",
  ]

  // elemento sendo editado
  const [elementoOriginal, setElementoOriginal] = useState();

  // formulario do paciente
  const [formPaciente, setFormPaciente] = useState({
    nome: "",
    email: "",
    cpf: "",
    telefone: "",
    genero: "",
    dataNascimento: "",
  });

  //formulario do paciente em branco
  const inicialFormPaciente = {
    nome: "",
    email: "",
    cpf: "",
    telefone: "",
    genero: "",
    dataNascimento: "",
  };

  // formulario da consulta
  const [formConsulta, setFormConsulta] = useState({
    medicoId: "",
    pacienteId: "",
    data: "",
    horario: "",
    observacoes: "",
  });

  // formulario da consulta em branco
  const inicialFormConsulta = useState({
    medicoId: "",
    pacienteId: "",
    data: "",
    horario: "",
    observacoes: "",
  });

  // formulario de erros
  const [error, setError] = useState("");

  const aplicarMascaraCPF = (value) => {
    return value
      .replace(/\D/g, '') // Remove tudo o que não é dígito
      .replace(/(\d{3})(\d)/, '$1.$2') // Coloca ponto depois de 3 números
      .replace(/(\d{3})(\d)/, '$1.$2') // Coloca ponto depois de mais 3 números
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2') // Coloca traço antes dos últimos 2 números
      .slice(0, 14) // Limita o tamanho (000.000.000-00)
  }

  const aplicarMascaraTelefone = (value) => {
    return value
      .replace(/\D/g, '') // Remove tudo o que não é dígito
      .replace(/(\d{2})(\d)/, '($1) $2') // Coloca parênteses e espaço
      .replace(/(\d{4,5})(\d{4})$/, '$1-$2') // Coloca traço
      .slice(0, 15) // Limita o tamanho ((00) 00000-0000)
  }

  const aplicarMascaraData = (value) => {
    return value
      .replace(/\D/g, "") // Remove tudo o que não é dígito
      .replace(/(\d{2})(\d)/, "$1/$2") // Coloca a barra entre o dia e o mês
      .replace(/(\d{2})(\d)/, "$1/$2") // Coloca a barra entre o mês e o ano
      .slice(0, 10); // Limita o tamanho para 10 caracteres (00/00/0000)
  };

  const aplicarMascaraHora = (value) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "$1:$2")
      .slice(0, 5);
  };

  const removerFormatacao = (valor) => { // envia os dados para o back sem a formatação
    return valor ? valor.replace(/\D/g, '') : ''
  }

  // limpa formularios
  function limparFormularios() {
    setFormPaciente(inicialFormPaciente);
    setFormConsulta(inicialFormConsulta);
    setElementoOriginal(null);
    setEditing(null);
    setError(""); 
  }

  // valida formulario
  function validarFormulario(tipo, editing) {
    const f = tipo === "paciente" ? formPaciente : formConsulta;
    if(tipo === 'consulta') {
      if(!f.medicoId?.trim()) return "O medico é obrigatório.";
      if(!f.pacienteId.trim()) return "O paciente é obrigatório.";
      if(!f.horario || f.horario.length < 5) return "Horário inválido. Formato 00:00";
      if (f.data.length !== 10) return "Data inválida. Formato 00/00/0000";
    }
    if (tipo === "paciente") {
      if (!f.nome.trim()) return "O nome é obrigatório.";
      const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      const telLimpo = removerFormatacao(f.telefone);
      const cpfLimpo = removerFormatacao(f.cpf);
      if (!emailRegex.test(f.email)) return "Email inválido.";
      if (telLimpo.length < 10) return "O telefone deve ter 11 dígitos (DDD + número).";
      if (cpfLimpo.length !== 11) return "O CPF deve ter 11 dígitos.";
      const cpfExistente = pacientes.some(p => 
        p.cpf === cpfLimpo && (editing ? p.id !== elementoOriginal.id : true)
      );
      if (cpfExistente) return "CPF já cadastrado.";
      if (!f.genero?.trim()) return "O gênero é obrigatório.";
      if (f.dataNascimento.length !== 10) return "Data inválida. Formato 00/00/0000";
    }
    return null;
  }

  // converte data para ISO
  function converterDataParaISO(data, hora) {
    if (!data) return "";
    const [dia, mes, ano] = data.split('/');
    return `${ano}-${mes}-${dia}T${hora}:00Z`;
  }

  // converte ISO para data
  function converterISOparaData(dataISO) {
    if (!dataISO) return "";
    const data = new Date(dataISO.split('T')[0]); 
    const dia = String(data.getUTCDate()).padStart(2, '0');
    const mes = String(data.getUTCMonth() + 1).padStart(2, '0');
    const ano = data.getUTCFullYear();
    return `${dia}/${mes}/${ano}`;
  }

  // Formata dia da semana para exibição
  function formatarDiaSemana(dia) {
    if(dia == "SEGUNDA") return "Segunda-Feira"
    if(dia == "TERCA") return "Terça-Feira"
    if(dia == "QUARTA") return "Quarta-Feira"
    if(dia == "QUINTA") return "Quinta-Feira"
    if(dia == "SEXTA") return "Sexta-Feira"
    if(dia == "SABADO") return "Sabado"
    if(dia == "DOMINGO") return "Segunda-Domingo"
  }

  // funções de filtro
  const filtrarPacientes = () => {
    const termo = removerFormatacao(filtroPaciente.toLowerCase());
    if (!termo) {
      return pacientes;
    }
    return pacientes.filter(p => {
      const nomeMatch = p.nome.toLowerCase().includes(filtroPaciente.toLowerCase());
      const cpfLimpo = removerFormatacao(p.cpf);
      const cpfMatch = cpfLimpo.includes(termo);
      return nomeMatch || cpfMatch;
    });
  };

  const filtrarMedicos = () => {
    let listaFiltrada = medicos;
    if (filtroMedico.trim()) {
      const termo = filtroMedico.toLowerCase();
      listaFiltrada = listaFiltrada.filter(m => 
        m.usuario.nome.toLowerCase().includes(termo) || 
        m.usuario.cpf.toLowerCase().includes(termo) || 
        m.crm.toLowerCase().includes(termo)
      );
    }

    // filtra por especialidade
    if (filtroEspecialidade.trim()) {
      listaFiltrada = listaFiltrada.filter(m => 
        m.especialidade === filtroEspecialidade
      );
    }
    return listaFiltrada;
  };

  // carrega listas
  useEffect(() => {
    carregarMedicos();
    carregarPacientes();
    carregarHospital();
    carregarTodasConsultasHospital()
  }, []); //executa as funções ao inicializar a pagina

  // efeito para recarregar a tabela quando a data muda
  useEffect(() => {
      if(showConsultaModal) {
          carregarConsultasDoDia(dataConsulta);
      }
  }, [dataConsulta, showConsultaModal]);

  // carrega lista dos medicos
  async function carregarMedicos() {
    try {
      const resposta = await fetch(`${apiUrl}/usuarios/medicos`, {
        headers: {
          Authorization: `Bearer ${token}`,  //validação
          "Content-Type": "application/json", //tipo de conteudo q vai retornar
        },
      });
      if (!resposta.ok) {
        alert("Erro em carregar medicos")
        return;
      }
      const lista = await resposta.json(); //le a response
      const filtrados = lista.filter(m => m.usuario?.hospitalId === user.hospitalId); //filtra pelo hospitalId
      setTodosMedicos(lista);
      setMedicos(filtrados);
    } catch (e) { console.error(e) }
  }

  // carrega lista dos pacientes
  async function carregarPacientes() {
    try {
      const resposta = await fetch(`${apiUrl}/pacientes`, {
        headers: {
          Authorization: `Bearer ${token}`, //validação
          "Content-Type": "application/json", //tipo de conteudo q vai retornar
        },
      });
      if (!resposta.ok) {
        alert("Erro em carregar pacientes")
        return;
      }
      const lista = await resposta.json(); //le a response
      const filtradas = lista.filter(p => p.hospitalId === user.hospitalId); //filtra pelo hospitalId
      setTodosPacientes(lista);
      setPacientes(filtradas);
    } catch (e) { console.error(e) }
  }

  // carrega lista do hospital
  async function carregarHospital() {
    try {
      const resposta = await fetch(`${apiUrl}/hospitais/meu-hospital`, {
        headers: {
          Authorization: `Bearer ${token}`, //validação
          "Content-Type": "application/json", //tipo de conteudo q vai retornar
        },
      });
      if (!resposta.ok) {
        alert("Erro em carregar hospital")
        return;
      }
      const lista = await resposta.json(); //le a response
      setHospital(lista);
    } catch (e) { console.error(e) }
  }

  // carrega lista das consultas
  async function carregarTodasConsultasHospital() {
    try {
      const resposta = await fetch(`${apiUrl}/consultas`, {
        headers: {
          Authorization: `Bearer ${token}`, //validação
          "Content-Type": "application/json", //tipo de conteudo q vai retornar
        },
      });
      if (!resposta.ok) {
        alert("Erro em carregar consultas do hospital. Status: " + resposta.status)
        return;
      }
      const lista = await resposta.json(); //le a response
      setTodasConsultasHospital(lista)
      console.log("consultas", todasConsultasHospital)
    } catch (e) { console.error(e) }
  }

  function carregarConsultas(id, tipo){
    if (tipo == "medico") {
      const filtradas = todasConsultasHospital.filter(c => c.medicoId == id);
      setConsultas(filtradas);
    }
    if (tipo == "paciente") {
      const filtradas = todasConsultasHospital.filter(c => c.pacienteId == id);
      setConsultas(filtradas);
    }
  }

  function carregarConsultasDoDia(data) {
    const filtradas = consultas.filter(c => c.dataHoraInicio && c.dataHoraInicio.startsWith(data));
    setConsultasDoDia(filtradas);
  }

  // carrega agenda do medico
  async function carregarAgenda(medicoId) {
    try {
      const resposta = await fetch(`${apiUrl}/agendas/${medicoId}`, {
        headers: {
          Authorization: `Bearer ${token}`, //validação
          "Content-Type": "application/json", //tipo de conteudo q vai retornar
        },
      });
      if (!resposta.ok) {
        alert("Erro em carregar agenda")
        return;
      }
      const lista = await resposta.json(); //le a response
      setAgenda(lista);
    } catch (e) { console.error(e) }
  }

  // cria paciente
  async function criarPaciente() {
    const body = {
      ...formPaciente,
      dataNascimento: converterDataParaISO(formPaciente.dataNascimento, '00:00'),
      cpf: removerFormatacao(formPaciente.cpf),
      telefone: removerFormatacao(formPaciente.telefone),
    };
    console.log("body paciente", body)
    const resposta = await fetch(`${apiUrl}/pacientes`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (!resposta.ok) {
      alert("Erro em criar paciente")
      return;
    }
    await carregarPacientes();
    limparFormularios();
    setShowModal(false);
  }

  async function criarConsulta() {
    const body = {
      medicoId: formConsulta.medicoId,
      pacienteId: formConsulta.pacienteId,
      dataHoraInicio: converterDataParaISO(formConsulta.data, formConsulta.horario),
      observacoes: formConsulta.observacoes,
    };
    console.log("consulta body", body)
    const resposta = await fetch(`${apiUrl}/consultas`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (!resposta.ok) {
      // Tenta ler o corpo da resposta para uma mensagem de erro
      let errorData;
      try {
        errorData = await resposta.json();
      } catch (e) {
        // Se a resposta não for JSON, usa o status
        errorData = { message: `Erro ao criar consulta. Status: ${resposta.status} ${resposta.statusText}` };
      }
      
      // Define o estado de erro para ser exibido no modal
      setError(errorData.message || "Erro desconhecido ao criar consulta.");
      return;
    }
    limparFormularios();
    setShowModal(false);
  }

  async function editarPaciente() {
    const pacienteId = elementoOriginal.id;
    const body = {
      ...formPaciente,
      dataNascimento: converterDataParaISO(formPaciente.dataNascimento, '00:00'),
      cpf: removerFormatacao(formPaciente.cpf),
      telefone: removerFormatacao(formPaciente.telefone),
    };
    console.log("body paciente", body)
    const resposta = await fetch(`${apiUrl}/pacientes/${pacienteId}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (!resposta.ok) {
      alert("Erro em editar paciente")
      return;
    }
    await carregarPacientes();
    limparFormularios();
    setShowModal(false);
  }

  // modal para novo cadastro
  const handleNew = (tipo) => {
    setEditingType(tipo);
    limparFormularios();
    setShowModal(tipo);
    setTimeout(() => setShowModal(tipo), 0);
  };

  // modal para editar cadastro
  const handleEdit = (tipo, elemento) => {
    setEditingType(tipo);
    setEditing(true);
    if(tipo == "paciente") {
      setFormPaciente({
        nome: elemento.nome,
        email: elemento.email,
        cpf: aplicarMascaraCPF(elemento.cpf),
        telefone: aplicarMascaraTelefone(elemento.telefone),
        genero: elemento.genero,
        dataNascimento: converterISOparaData(elemento.dataNascimento),
      });
      setElementoOriginal(elemento)
    };
    setShowModal(tipo);
  };

  // modal cadastro
  const renderModal = (title, fields) => {
    const modalTitle = editing
      ? `Editar ${editingType === 'paciente' ? 'Paciente' : 'Consulta'}`
      : title;
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="absolute inset-0" onClick={() => { setShowModal(false); limparFormularios(); }}></div>
        <div
          className="relative bg-white rounded-2xl shadow-2xl p-6 w-[400px] max-h-[90vh] overflow-y-auto animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <h2 className="text-2xl font-bold mb-4 text-[#215f5b]">{modalTitle}</h2>
          <form
            className="flex flex-col gap-3"
            onSubmit={async (e) => {
              e.preventDefault();
              if (editingType === "consulta") {
                const erro = validarFormulario("consulta", editing);
                if (erro) return setError(erro);
                await criarConsulta();
              }
              if (editingType === "paciente") {
                const erro = validarFormulario("paciente", editing);
                if (erro) return setError(erro);
                if (editing) {
                  await editarPaciente();
                } else {
                  await criarPaciente();
                }
              }
              setShowModal(false);
            }}
          >
            {fields.map((field, i) => (
              <div key={i} className="flex flex-col">
                <label className="text-gray-700 mb-1 font-medium">{field.label}</label>
                {field.type === "select" ? (
                  <select
                    name={field.name}
                    value={(editingType === "consulta" ? formConsulta[field.name] : formPaciente[field.name]) ?? "" }
                    onChange={(e) => editingType === "consulta"
                      ? setFormConsulta({ ...formConsulta, [field.name]: e.target.value })
                      : setFormPaciente({ ...formPaciente, [field.name]: e.target.value })
                    }
                    className="border border-gray-300 rounded-lg p-2"
                  >
                    <option value="" disabled hidden>Selecione</option>
                    {field.options?.map((op, idx) => {
                      const valor = op.id || op; 
                      const label = op.usuario ? op.usuario.nome : (op.nome || op);
                      return <option key={idx} value={valor}>{label}</option>;
                    })}
                  </select>
                ) : (
                  <input
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={(editingType === "consulta"
                      ? formConsulta[field.name]
                      : formPaciente[field.name]) ?? ""
                    }
                    onChange={(e) => {
                      let valor = e.target.value;
                      if (field.name === 'cpf') {
                        valor = aplicarMascaraCPF(valor);
                      } else if (field.name === 'telefone') {
                        valor = aplicarMascaraTelefone(valor);
                      } else if (field.name === 'dataNascimento' || field.name === 'data') {
                        valor = aplicarMascaraData(valor);
                      } else if (field.name === 'horario')
                        valor = aplicarMascaraHora(valor);
                      if (editingType === "consulta") {
                        setFormConsulta(prev => ({ ...prev, [field.name]: valor }));
                      } else {
                        setFormPaciente(prev => ({ ...prev, [field.name]: valor }));
                      }
                    }}
                    maxLength={field.name.includes('cpf') ? 14 : field.name.includes('data') ? 10 : undefined}
                    className="border border-gray-300 rounded-lg p-2"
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
                onClick={() => { setShowModal(false); limparFormularios(); }}
                className="cursor-pointer px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="cursor-pointer px-4 py-2 bg-[#215f5b] text-white rounded-lg hover:bg-[#2a706b] transition"
              >
                Salvar
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  };

  // modal consulta
  const renderConsultaModal = () => (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm p-4">
      <div className="absolute inset-0" onClick={() => setShowConsultaModal(false)}></div>
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-fadeIn">
        {/* Cabeçalho */}
        <div className="bg-[#215f5b] p-6 flex justify-between items-center text-white">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Calendar className="h-6 w-6"/> Agenda Diária
            </h2>
            <p className="text-white/80 text-sm mt-1">Visualize todas as consultas do dia selecionado</p>
          </div>
          <button onClick={() => setShowConsultaModal(false)} className="hover:bg-white/20 p-2 rounded-full transition">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Corpo */}
        <div className="p-6 flex flex-col gap-6 overflow-y-auto">
          {/* Seletor de Data */}
          <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <label className="text-gray-700 font-semibold whitespace-nowrap">Selecione a data:</label>
            <input 
              type="date" 
              value={dataConsulta}
              onChange={(e) => setDataConsulta(e.target.value)}
              className="border border-gray-300 rounded-lg p-2 w-full md:w-auto focus:ring-2 focus:ring-[#215f5b] outline-none"
            />
          </div>

          {/* Tabela de Resultados */}
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-800 mb-3">Consultas para {new Date(dataConsulta).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</h3>
            
            {consultasDoDia.length > 0 ? (
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-100 text-gray-600 uppercase text-xs font-bold">
                    <tr>
                      <th className="p-4">Horário</th>
                      <th className="p-4">Paciente</th>
                      <th className="p-4">Médico</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {consultasDoDia.map((c, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition">
                        <td className="p-4 font-mono text-[#215f5b] font-bold">
                          {/* Tenta extrair a hora da data ISO ou usa o campo direto se for mock */}
                          {c.dataHoraInicio ? new Date(c.dataHoraInicio).toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit', timeZone: 'UTC'}) : c.horario}
                        </td>
                        <td className="p-4 font-medium">{c.paciente?.nome}</td>
                        <td className="p-4 text-gray-600">{c.medico?.usuario?.nome || "Não atribuído"}</td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            c.status === 'Concluído' ? 'bg-green-100 text-green-700' : 
                            c.status === 'Cancelado' ? 'bg-red-100 text-red-700' : 
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {c.status || 'Agendado'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-40 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 text-gray-400">
                <Calendar className="h-10 w-10 mb-2 opacity-20" />
                <p>Nenhuma consulta agendada para este dia.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  //modal agenda
  const renderAgendaMedicoModal = () => (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm p-4">
      <div className="absolute inset-0" onClick={() => setShowAgendaMedicoModal(false)}></div>
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-fadeIn">
        
        {/* Cabeçalho */}
        <div className="bg-[#338b85] p-6 flex justify-between items-center text-white">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Calendar className="h-6 w-6"/> Agenda de {medicoAgendaAtual?.usuario?.nome || "Médico"}
            </h2>
            <p className="text-white/80 text-sm mt-1">Horários de disponibilidade cadastrados para este médico.</p>
          </div>
          <button onClick={() => setShowAgendaMedicoModal(false)} className="hover:bg-white/20 p-2 rounded-full transition">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Corpo (Lista da Agenda) */}
        <div className="p-6 flex flex-col gap-4 overflow-y-auto">
          <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Disponibilidade Semanal</h3>

          {agenda.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {agenda.map((item, i) => (
                <div key={i} className="bg-gray-50 p-4 rounded-xl border border-gray-100 shadow-sm">
                  <p className="text-md font-semibold text-[#215f5b]">
                    {formatarDiaSemana(item.diaSemana) || 'Dia Não Especificado'}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    Expediente: {item.horarioInicio || 'N/A'} - {item.horarioFim || 'N/A'}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    Almoço: {item.almocoInicio || 'N/A'} - {item.almocoFim || 'N/A'}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    Duração por expediente: {Math.round((new Date(`1970-01-01T${item.horarioFim}`) - new Date(`1970-01-01T${item.horarioInicio}`)) / (1000 * 60 * 60))}h
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-40 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 text-gray-400">
              <Calendar className="h-10 w-10 mb-2 opacity-20" />
              <p>Nenhuma **Agenda (disponibilidade)** cadastrada para este médico.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

return (

  <div className="flex min-h-screen bg-[#e1f3f4] text-gray-800">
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
              : "text-gray-900 hover:bg-blue-50 hover:text-[#215f5b]"}`}
            onClick={() => setActiveSection("Painel")}
          >
            <House className="h-5 w-5" /> Painel
          </button>

          <button
            className={`cursor-pointer p-2 rounded-2xl flex items-center gap-2 transition-colors duration-200 ${activeSection === "medicos" ? "bg-[#215f5b] text-white"
              : "text-gray-900 hover:bg-blue-50 hover:text-[#2f7c77]"}`}
            onClick={() => setActiveSection("medicos")}
          >
            <Users className="h-5 w-5" /> Médicos
          </button>

          <button
            className={`cursor-pointer p-2 rounded-2xl flex items-center gap-2 transition-colors duration-200 ${activeSection === "pacientes" ? "bg-[#215f5b] text-white"
              : "text-gray-900 hover:bg-blue-50 hover:text-[#215f5b]"}`}
            onClick={() => setActiveSection("pacientes")}
          >
            <Users className="h-5 w-5" /> Pacientes
          </button>

          <button onClick={() => navigate('/login')} className="cursor-pointer p-2 rounded-2xl flex items-center gap-2 text-gray-900 hover:bg-red-50 hover:text-red-600 transition">
            <LogOut className="h-5 w-5" /> Sair
          </button>
        </nav>
      </div>
    </aside>

    {/*Conteúdo principal*/}

    <main className="flex-1 p-10 overflow-y-auto">
      {activeSection === "Painel" && (
        <section>
          <div className="bg-[#215f5b] text-white rounded-2xl shadow-xl p-6 mb-8">
            <h1 className="text-2xl font-bold mb-4">Secretario(a) {user.nome}, bem vindo(a) de volta!</h1>
            <p className="text-1x4 mb-4"><strong>E-mail:</strong> {user.email}</p>
            <br />
            <p className="text-white/80"> Gerencie os cadastros e informações da sua instituição </p>
          </div>

          {/*Cards*/}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center">
              <h3 className="text-sm text-gray-600">Médicos Ativos</h3>
              <p className="text-3xl font-semibold text-[#215f5b] mt-1">{medicos.length}</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center">
              <h3 className="text-sm text-gray-600">Pacientes Ativos</h3>
              <p className="text-3xl font-semibold text-[#215f5b] mt-1">{pacientes.length}</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center">
              <h3 className="text-sm text-gray-600">Consultas Agendadas</h3>
              <p className="text-3xl font-semibold text-[#215f5b] mt-1">{todasConsultasHospital.length}</p>
            </div>

          </div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold mb-4">Meus funcionários</h3>
            <div className="flex gap-3">
              <button
                onClick={() => handleNew("consulta")}
                className="flex items-center gap-2 bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition hover:cursor-pointer"
              >
                <UserPlus className="h-5 w-5" /> Marcar Consulta
              </button>
              <button
                onClick={() => handleNew("paciente")}
                className="flex items-center gap-2 bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition hover:cursor-pointer"
              >
                <UserPlus className="h-5 w-5" /> Novo Pacientes
              </button>
            </div>
          </div>

          {/*Tabela dos médicos*/}
          <div className="bg-white rounded-xl shadow-md p-4 mb-8 overflow-x-auto">
            <h3 className="text-xl font-semibold mb-4 text-[#215f5b]">Médicos</h3>

            {/* Campo de Filtro */}
            <div className="bg-white rounded-xl shadow-md p-4 mb-6 flex flex-wrap gap-4 items-end">
              <div className="flex-1 min-w-[200px]">
                <label className="text-sm font-medium text-gray-700">Filtrar por Nome/CPF/CRM:</label>
                <input
                  type="text"
                  placeholder="Digite nome ou CRM"
                  value={filtroMedico}
                  onChange={(e) => setFiltroMedico(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-[#215f5b] focus:border-[#215f5b] outline-none"
                />
              </div>
              <div className="flex-1 min-w-[200px]">
                <label className="text-sm font-medium text-gray-700">Filtrar por Especialidade:</label>
                <select
                  value={filtroEspecialidade}
                  onChange={(e) => setFiltroEspecialidade(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-[#215f5b] focus:border-[#215f5b] outline-none"
                >
                  <option value="">Todas as Especialidades</option>
                  {/* Obtém especialidades únicas dos médicos */}
                  {Array.from(new Set(medicos.map(m => m.especialidade))).map(esp => (
                    <option key={esp} value={esp}>{esp}</option>
                  ))}
                </select>
              </div>
            </div>

            <table className="w-full border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 text-left">Nome</th>
                  <th className="p-2 text-left">E-mail</th>
                  <th className="p-2 text-left">CRM</th>
                  <th className="p-2 text-left">CPF</th>
                  <th className="p-2 text-left">Especialidade</th>
                  <th className="p-2 text-left">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtrarMedicos().map((medico, index) => (
                  <tr key={index} className="border-t hover:bg-gray-50">
                    <td className="p-2">{medico.usuario.nome}</td>
                    <td className="p-2">{medico.usuario.email}</td>
                    <td className="p-2">{medico.crm}</td>
                    <td className="p-2">{medico.usuario.cpf}</td>
                    <td className="p-2">{medico.especialidade}</td>
                    <td className="p-2 text-center">
                      <div className="flex items-center gap-2 p-1">
                        <button onClick={async () => {setMedicoAgendaAtual(medico); await carregarAgenda(medico.id); setShowAgendaMedicoModal(true);}} className="bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition cursor-pointer">
                          Agenda
                        </button>
                      </div>
                      <div className="flex items-center gap-2 p-1">
                        <button onClick={() => { carregarConsultas(medico.id, "medico"); setShowConsultaModal(true);}} className="bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition cursor-pointer">
                          Consultas
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtrarMedicos().length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-4 text-center text-gray-500">Nenhum médico encontrado com os filtros aplicados.</td>
                  </tr>
                )}
              </tbody>
            </table>

          </div>

          {/* Tabela de Pacientes */}
          <div className="bg-white rounded-xl shadow-md p-4 mb-8 overflow-x-auto">
            <h3 className="text-xl font-semibold mb-4 text-[#215f5b]">Pacientes</h3>

            {/* Campo de Filtro */}
            <div className="bg-white rounded-xl shadow-md p-4 mb-6">
              <label className="text-sm font-medium text-gray-700">Filtrar por Nome ou CPF:</label>
              <input
                type="text"
                placeholder="Digite o nome ou CPF do paciente"
                value={filtroPaciente}
                onChange={(e) => setFiltroPaciente(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-[#215f5b] focus:border-[#215f5b] outline-none"
              />
            </div>

            <table className="w-full border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 text-left">Nome</th>
                  <th className="p-2 text-left">E-mail</th>
                  <th className="p-2 text-left">CPF</th>
                  <th className="p-2 text-left">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtrarPacientes().map((paciente, index) => (
                  <tr key={index} className="border-t hover:bg-gray-50">
                    <td className="p-2">{paciente.nome}</td>
                    <td className="p-2">{paciente.email}</td>
                    <td className="p-2">{paciente.cpf}</td>
                    <td className="p-2 text-center">
                      <div className="flex items-center gap-2 p-1">
                        <button onClick={() => handleEdit("paciente", paciente)} className="bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition cursor-pointer">
                          Editar
                        </button>
                        <button onClick={() => { carregarConsultas(paciente.id, "paciente"); setShowConsultaModal(true);}} className="bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition cursor-pointer">
                          Consultas
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtrarPacientes().length === 0 && (
                  <tr>
                    <td colSpan="4" className="p-4 text-center text-gray-500">Nenhum paciente encontrado com o filtro aplicado.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeSection === "medicos" && (
        <section>
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold mb-4 text-[#215f5b]">Meus médicos</h3>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 mb-6 flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="text-sm font-medium text-gray-700">Filtrar por Nome/CRM:</label>
              <input
                type="text"
                placeholder="Digite nome ou CRM"
                value={filtroMedico}
                onChange={(e) => setFiltroMedico(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-[#215f5b] focus:border-[#215f5b] outline-none"
              />
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="text-sm font-medium text-gray-700">Filtrar por Especialidade:</label>
              <select
                value={filtroEspecialidade}
                onChange={(e) => setFiltroEspecialidade(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-[#215f5b] focus:border-[#215f5b] outline-none"
              >
                <option value="">Todas as Especialidades</option>
                {/* Obtém especialidades únicas dos médicos */}
                {Array.from(new Set(medicos.map(m => m.especialidade))).map(esp => (
                  <option key={esp} value={esp}>{esp}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 mb-8 overflow-x-auto">
            <table className="w-full border-collapse  min-w-[600px]">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 text-left">Nome</th>
                  <th className="p-2 text-left">E-mail</th>
                  <th className="p-2 text-left">CRM</th>
                  <th className="p-2 text-left">CPF</th>
                  <th className="p-2 text-left">Especialidade</th>
                  <th className="p-2 text-left">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtrarMedicos().map((medico, index) => (
                  <tr key={index} className="border-t hover:bg-gray-50">
                    <td className="p-2">{medico.usuario.nome}</td>
                    <td className="p-2">{medico.usuario.email}</td>
                    <td className="p-2">{medico.crm}</td>
                    <td className="p-2">{medico.usuario.cpf}</td>
                    <td className="p-2">{medico.especialidade}</td>
                    <td className="p-2 text-center">
                      <div className="flex items-center gap-2 p-1">
                        <button onClick={async () => {setMedicoAgendaAtual(medico); await carregarAgenda(medico.id); setShowAgendaMedicoModal(true);}} className="bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition cursor-pointer">
                          Agenda
                        </button>
                      </div>
                      <div className="flex items-center gap-2 p-1">
                        <button onClick={() => { carregarConsultas(medico.id, "medico"); setShowConsultaModal(true);}} className="bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition cursor-pointer">
                          Consultas
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtrarMedicos().length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-4 text-center text-gray-500">Nenhum médico encontrado com os filtros aplicados.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeSection === "pacientes" && (
        <section>
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold mb-4 text-[#215f5b]">Pacientes</h3>
              <button
                onClick={() => handleNew("paciente")}
                className="flex items-center gap-2 bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition"
              >
                <UserPlus className="h-5 w-5" /> Novo Paciente
              </button>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 mb-6">
            <label className="text-sm font-medium text-gray-700">Filtrar por Nome ou CPF:</label>
            <input
              type="text"
              placeholder="Digite o nome ou CPF do paciente"
              value={filtroPaciente}
              onChange={(e) => setFiltroPaciente(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-[#215f5b] focus:border-[#215f5b] outline-none"
            />
          </div>
          <div className="bg-white rounded-xl shadow-md p-4">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 text-left">Nome</th>
                  <th className="p-2 text-left">E-mail</th>
                  <th className="p-2 text-left">CPF</th>
                  <th className="p-2 text-left">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtrarPacientes().map((paciente, index) => (
                  <tr key={index} className="border-t hover:bg-gray-50">
                    <td className="p-2">{paciente.nome}</td>
                    <td className="p-2">{paciente.email}</td>
                    <td className="p-2">{paciente.cpf}</td>
                    <td className="p-2 text-center">
                      <div className="flex items-center gap-2 p-1">
                        <button onClick={() => handleEdit("paciente", paciente)} className="bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition cursor-pointer">
                          Editar
                        </button>
                      </div>
                      <div className="flex items-center gap-2 p-1">
                        <button onClick={() => { carregarConsultas(paciente.id, "paciente"); setShowConsultaModal(true);}} className="bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition cursor-pointer">
                          Consultas
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtrarPacientes().length === 0 && (
                  <tr>
                    <td colSpan="4" className="p-4 text-center text-gray-500">Nenhum paciente encontrado com o filtro aplicado.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>

      {/*Modal para cada seção*/}

      {showModal === "consulta" &&
        renderModal("Marcar Consulta", [
          { name: "medicoId", type: "select", label: "Medico:", options: todosMedicos },
          { name: "pacienteId", type: "select", label: "Paciente:", options: todosPacientes },
          { name: "data", type: "text", placeholder: "ex: 04/09/2000", label: "Data" },
          { name: "horario", type: "text", placeholder: "ex: 13:59", label: "Horario" },
          { name: "observacoes", type: "text", placeholder: "Detalhes", label: "Observações" },
        ])}

      {showModal === "paciente" &&
        renderModal("Cadastrar Paciente", [
          { name: "nome", type: "text", placeholder: "ex: Pedro Santos Souza", label:"Nome:"},
          { name: "email", type: "email", placeholder: "ex: exemplo@hospital.com", label: "E-mail:"},
          { name: "telefone", type: "text", placeholder: "ex: (11) 7896-45321", label: "Telefone:"},
          { name: "cpf", type: "text", placeholder: "ex: 123.456.789-00", label:"CPF:"},
          { name: "genero", type: "select", label:"Gênero:", options: GENEROS},
          { name: "dataNascimento", type: "text", placeholder: "ex: 04/09/2000", label: "Data de nascimento"}
        ])}

        {/* renderiza o Modal de consulta se estiver ativo */}
        {showConsultaModal && renderConsultaModal()}

        {/* renderiza o Modal de agenda se estiver ativo */}
        {showAgendaMedicoModal && renderAgendaMedicoModal()}
    </div>
  );
}