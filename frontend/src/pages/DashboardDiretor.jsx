import { useState, useEffect } from "react";
import { Eye, EyeOff, Trash2, House, UserPlus, Hospital, Users, LogOut, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function DashboardDiretor() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false) // visibilidade da senha
  const [activeSection, setActiveSection] = useState("Painel");

  // estados para o modal
  const [showModal, setShowModal] = useState(false);
  const [editingType, setEditingType] = useState(null);

  // estados para filtros 
  const [filtroMedico, setFiltroMedico] = useState('');
  const [filtroEspecialidade, setFiltroEspecialidade] = useState('');
  const [filtroSecretario, setFiltroSecretario] = useState("");

  // estados para carregar
  const [hospital, setHospital] = useState({});
  const [medicos, setMedicos] = useState([]); // medicos do hospital atual
  const [todosMedicos, setTodosMedicos] = useState([]); // medicos de todos os hospitais
  const [secretarios, setSecretarios] = useState([]); // secretarios do hospital atual
  const [todosSecretarios, setTodosSecretarios] = useState([]); // secretarios de todos os hospitais
  const [searchEspecialidade, setSearchEspecialidade] = useState("");
  const [filteredEspecialidades, setFilteredEspecialidades] = useState([]);
  const [quantidadeConsultas, setQuantidadeConsultas] = useState(0);

  const apiUrl = import.meta.env.VITE_BACKEND_URL; // url do back vindo de .env
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}"); // pega o user do localStorage convertido para js

  // especialidades medicas
  const ESPECIALIDADES = [
    "Acupuntura",
    "Alergia e Imunologia",
    "Anestesiologia",
    "Angiologia",
    "Cancerologia (Oncologia)",
    "Cardiologia",
    "Cirurgia Cardiovascular",
    "Cirurgia da Mão",
    "Cirurgia de Cabeça e Pescoço",
    "Cirurgia do Aparelho Digestivo",
    "Cirurgia Geral",
    "Cirurgia Pediátrica",
    "Cirurgia Plástica",
    "Cirurgia Torácica",
    "Cirurgia Vascular",
    "Clínica Médica",
    "Coloproctologia",
    "Dermatologia",
    "Endocrinologia e Metabologia",
    "Endoscopia",
    "Gastroenterologia",
    "Genética Médica",
    "Geriatria",
    "Ginecologia e Obstetrícia",
    "Hematologia e Hemoterapia",
    "Hepatologia",
    "Homeopatia",
    "Infectologia",
    "Mastologia",
    "Medicina de Emergência",
    "Medicina de Família e Comunidade",
    "Medicina do Trabalho",
    "Medicina do Tráfego",
    "Medicina Esportiva",
    "Medicina Física e Reabilitação",
    "Medicina Intensiva",
    "Medicina Legal e Perícia Médica",
    "Medicina Nuclear",
    "Medicina Preventiva e Social",
    "Nefrologia",
    "Neurocirurgia",
    "Neurofisiologia Clínica",
    "Neurologia",
    "Nutrologia",
    "Oftalmologia",
    "Ortopedia e Traumatologia",
    "Otorrinolaringologia",
    "Patologia",
    "Patologia Clínica / Medicina Laboratorial",
    "Pediatria",
    "Pneumologia",
    "Psiquiatria",
    "Radiologia e Diagnóstico por Imagem",
    "Radioterapia",
    "Reumatologia",
    "Urologia"
  ];

  const GENEROS = [
    "Homem",
    "Mulher",
    "Outro",
  ]

  // formulario do medico
  const [formMedico, setFormMedico] = useState({
    nome: "",
    email: "",
    senha: "",
    telefone: "",
    cpf: "",
    genero: "",
    hospitalId: "",
    crm: "",
    valorConsulta: "",
    duracaoConsulta: "",
    especialidade: "",
  });

  // formulario do secretario
  const [formSecretario, setFormSecretario] = useState({
    nome: "",
    email: "",
    senha: "",
    telefone: "",
    cpf: "",
    genero: "",
    hospitalId: "",
  });

  //formulario do medico em branco
  const inicialFormMedico = {
    nome: "",
    email: "",
    senha: "",
    telefone: "",
    cpf: "",
    genero: "",
    hospitalId: "",
    crm: "",
    valorConsulta: "",
    duracaoConsulta: "",
    especialidade: "",
  };

  //formulario do secretario em branco
  const inicialFormSecretario = {
    nome: "",
    email: "",
    senha: "",
    telefone: "",
    cpf: "",
    genero: "",
    hospitalId: "",
  };

  // formulario de erros
  const [error, setError] = useState("");

  const aplicarMascaraCPF = (value) => {
    return value
      .replace(/\D/g, '')            // Remove tudo que não é número
      .slice(0, 11)                  // Limita a 11 dígitos
      .replace(/^(\d{3})(\d)/, '$1.$2')
      .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/(\d{3})(\d{2})$/, '$1-$2')
  }

  const aplicarMascaraTelefone = (value) => {
    return value
      .replace(/\D/g, '') // Remove tudo que não é número
      .slice(0, 11)  // Limita a 11 dígitos
      .replace(/^(\d{2})(\d)/, '($1) $2') // (65) 9
      .replace(/(\d{5})(\d)/, '$1-$2')  // 99665-5432
  }

  const limitarCRM = (value) => {
    return value.slice(0, 13);
  };


  const removerFormatacao = (valor) => { // envia os dados para o back sem a formatação
    return valor ? valor.replace(/\D/g, '') : ''
  }

  // filtros
  const filtrarMedicos = () => {
    let lista = medicos;

    if (filtroMedico.trim()) {
      const termo = filtroMedico.toLowerCase();
      lista = lista.filter(m =>
        m.usuario.nome.toLowerCase().includes(termo) ||
        m.crm.toLowerCase().includes(termo)
      );
    }

    if (filtroEspecialidade.trim()) {
      lista = lista.filter(m =>
        m.especialidade === filtroEspecialidade
      );
    }

    return lista;
  };

  const filtrarSecretarios = () => {
    if (!filtroSecretario.trim()) return secretarios;

    const termo = filtroSecretario.toLowerCase();
    return secretarios.filter(s =>
      s.nome.toLowerCase().includes(termo) ||
      s.email.toLowerCase().includes(termo)
    );
  };

  // limpa formularios
  function limparFormularios() {
    setFormMedico(inicialFormMedico);
    setFormSecretario(inicialFormSecretario);
    setSearchEspecialidade("");
    setError("");
  }

  // valida formulario
  function validarFormulario(tipo) {
    const f = tipo === "medico" ? formMedico : formSecretario;
    if (!f.nome.trim()) return "O nome é obrigatório.";
    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailRegex.test(f.email)) return "Email inválido.";
    if (!f.senha || f.senha.length < 6) return "A senha deve ter pelo menos 6 caracteres.";
    const telLimpo = removerFormatacao(f.telefone);
    if (telLimpo.length < 11) return "O telefone deve ter 11 dígitos (DDD + número).";
    const cpfLimpo = removerFormatacao(f.cpf);
    if (cpfLimpo.length !== 11) return "O CPF deve ter 11 dígitos.";
    if (!f.genero.trim()) return "O gênero é obrigatório.";
    if (tipo === "medico") {
      const cpfExistente = medicos.some(m => m.usuario.cpf === cpfLimpo);
      if (cpfExistente) return "CPF já cadastrado.";
      if (!f.crm.trim()) return "O CRM é obrigatório.";
      const crmExistente = medicos.some(m => m.crm === f.crm);
      if (crmExistente) return "CRM já cadastrado"
      if (!f.especialidade.trim()) return "Especialidade é obrigatória.";
      if (!f.valorConsulta) return "O valor da consulta é obrigatório.";
      if (!f.duracaoConsulta) return "A duração da consulta é obrigatória.";
    }
    else {
      const cpfExistente = secretarios.some(s => s.cpf === cpfLimpo);
      if (cpfExistente) return "CPF já cadastrado.";
    }
    return null;
  }

  // carrega listas
  useEffect(() => {
    carregarMedicos();
    carregarSecretarios();
    carregarHospital();
    carregarConsultasHospital();
    setFilteredEspecialidades(ESPECIALIDADES);
  }, []); //executa as funções ao inicializar a pagina

  // efeito para filtrar especialidades
  useEffect(() => {
    if (searchEspecialidade.trim() === "") {
      setFilteredEspecialidades(ESPECIALIDADES);
    } else {
      const lowerCaseSearch = searchEspecialidade.toLowerCase();
      const filtered = ESPECIALIDADES.filter(esp =>
        esp.toLowerCase().includes(lowerCaseSearch)
      );
      setFilteredEspecialidades(filtered);
    }
  }, [searchEspecialidade]);


  // carrega lista dos medicos
  async function carregarMedicos() {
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
    const filtrados = lista.filter(m => m.usuario.hospitalId === user.hospitalId); //filtra pelo hospitalId
    setTodosMedicos(lista);
    setMedicos(filtrados);
  }

  // carrega lista dos secretarios
  async function carregarSecretarios() {
    const resposta = await fetch(`${apiUrl}/usuarios/secretarios`, {
      headers: {
        Authorization: `Bearer ${token}`, //validação
        "Content-Type": "application/json", //tipo de conteudo q vai retornar
      },
    });
    if (!resposta.ok) {
      alert("Erro em carregar secretarios")
      return;
    }
    const lista = await resposta.json(); //le a response
    const filtradas = lista.filter(s => s.hospitalId === user.hospitalId); //filtra pelo hospitalId
    setTodosSecretarios(lista);
    setSecretarios(filtradas);
  }

  // carrega lista do hospital
  async function carregarHospital() {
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
  }

  // cria medico
  async function criarMedico() {
    const body = {
      ...formMedico,
      hospitalId: user.hospitalId,
      cpf: removerFormatacao(formMedico.cpf),
      telefone: removerFormatacao(formMedico.telefone),
      valorConsulta: Number(formMedico.valorConsulta),
      duracaoConsulta: Number(formMedico.duracaoConsulta),
    };
    const resposta = await fetch(`${apiUrl}/usuarios/medico`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (!resposta.ok) {
      alert("Erro em criar medico")
      const txt = await resposta.text();
      return;
    }
    await carregarMedicos();
    limparFormularios();
    setShowModal(false);
  }

  // cria secretario
  async function criarSecretario() {
    if (!user.hospitalId) {
      alert("Erro: ID do hospital não encontrado. Faça login novamente.");
      return; // Impede a chamada da API com dados incompletos
    }
    const body = {
      ...formSecretario,
      hospitalId: user.hospitalId,
      cpf: removerFormatacao(formSecretario.cpf),
      telefone: removerFormatacao(formSecretario.telefone),
    };
    const resposta = await fetch(`${apiUrl}/usuarios/secretario`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (!resposta.ok) {
      alert("Erro em criar secretario")
      const txt = await resposta.text();
      return;
    }
    await carregarSecretarios();
    limparFormularios();
    setShowModal(false);
  }

  // DELETE: Exclui usuário
  async function deletarUsuario(id, tipo) {
    if (!confirm(`Tem certeza que deseja excluir este ${tipo}?`)) {
      return;
    }

    try {
      const resposta = await fetch(`${apiUrl}/usuarios/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!resposta.ok) {
        const erroText = await resposta.text();
        throw new Error(erroText || `Erro ao excluir ${tipo}`);
      }

      // Recarrega a lista correspondente
      if (tipo === "médico") {
        await carregarMedicos();
      } else if (tipo === "secretário") {
        await carregarSecretarios();
      }

    } catch (error) {
      console.error("Erro:", error);
      alert(`Erro ao excluir ${tipo}: ${error.message}`);
    }
  }

  // carrega número de consultas do hospital
  async function carregarConsultasHospital() {
    try {
      const resposta = await fetch(`${apiUrl}/consultas`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      if (!resposta.ok) {
        alert("Erro em carregar consultas do hospital. Status: " + resposta.status);
        return;
      }
      const lista = await resposta.json();
      // Conta somente as consultas do hospital do usuário
      const minhasConsultas = lista.filter(c => c.hospitalId === user.hospitalId);
      setQuantidadeConsultas(minhasConsultas.length);
    } catch (e) {
      console.error(e);
    }
  }


  // modal para novo cadastro
  const handleNew = (tipo) => {
    setEditingType(tipo);
    limparFormularios();
    setShowModal(tipo);
  };

  // modal
  const renderModal = (title, fields) => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="absolute inset-0" onClick={() => setShowModal(false)}></div>
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[95vh] overflow-y-auto animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-6 text-[#215f5b]">{title}</h2>
          <form
            className="flex flex-col gap-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (editingType === "medico") {
                const erro = validarFormulario("medico");
                if (erro) return setError(erro);
                await criarMedico();
              }
              if (editingType === "secretario") {
                const erro = validarFormulario("secretario");
                if (erro) return setError(erro);
                await criarSecretario();
              }
              setShowModal(false);
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map((field, i) => (
                <div key={i} className="flex flex-col">
                  <label className="text-gray-700 mb-2 font-medium">{field.label}</label>
                  {field.type === "select" ? (
                    field.name === "especialidade" && editingType === "medico" ? (
                      <div className="flex flex-col gap-1">
                        <input
                          type="text"
                          placeholder="Buscar especialidade..."
                          value={searchEspecialidade}
                          onChange={(e) => setSearchEspecialidade(e.target.value)}
                          className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#215f5b] focus:border-[#215f5b] transition"
                        />
                        <select
                          name={field.name}
                          value={formMedico[field.name]}
                          onChange={(e) => setFormMedico({ ...formMedico, [field.name]: e.target.value })}
                          className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#215f5b] focus:border-[#215f5b] transition"
                        >
                          <option value="" disabled hidden>Selecione</option>
                          {filteredEspecialidades.map((op) => (
                            <option key={op} value={op}>{op}</option>
                          ))}
                        </select>
                        {searchEspecialidade.trim() !== "" && filteredEspecialidades.length === 0 && (
                          <p className="text-sm text-red-500 mt-1">Nenhuma especialidade encontrada para "{searchEspecialidade}".</p>
                        )}
                      </div>
                    ) : (
                      <select
                        name={field.name}
                        value={editingType === "medico" ? formMedico[field.name] : formSecretario[field.name]}
                        onChange={(e) => editingType === "medico"
                          ? setFormMedico({ ...formMedico, [field.name]: e.target.value })
                          : setFormSecretario({ ...formSecretario, [field.name]: e.target.value })
                        }
                        className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#215f5b] focus:border-[#215f5b] transition"
                      >
                        <option value="" disabled hidden>Selecione</option>
                        {field.options?.map((op) => (
                          <option key={op} value={op}>{op}</option>
                        ))}
                      </select>
                    )
                  ) : (
                    <input
                      name={field.name}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={editingType === "medico"
                        ? formMedico[field.name]
                        : formSecretario[field.name]
                      }
                      onChange={(e) => {
                        let valor = e.target.value;
                        if (field.name === 'cpf') {
                          valor = aplicarMascaraCPF(valor);
                        } else if (field.name === 'telefone') {
                          valor = aplicarMascaraTelefone(valor);
                        }
                        else if (field.name === 'crm') {
                          valor = limitarCRM(valor);
                        }
                        if (editingType === "medico") {
                          setFormMedico(prev => ({ ...prev, [field.name]: valor }));
                        } else {
                          setFormSecretario(prev => ({ ...prev, [field.name]: valor }));
                        }
                      }}
                      className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#215f5b] focus:border-[#215f5b] transition"
                    />
                  )}
                </div>
              ))}
            </div>

            {error && (
              <p className="text-red-600 text-sm font-semibold mt-2 col-span-2">
                {error}
              </p>
            )}

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="cursor-pointer px-6 py-3 bg-gray-200 rounded-lg hover:bg-gray-300 transition font-medium"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="cursor-pointer px-6 py-3 bg-[#215f5b] text-white rounded-lg hover:bg-[#2a706b] transition font-medium"
              >
                Salvar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  // Componente de Card para Médicos
  const CardMedico = ({ medico }) => (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow flex flex-col h-full">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-[#215f5b] mb-1">{medico.usuario.nome}</h3>
          <div className="flex items-center gap-3 flex-wrap">
            <p className="text-gray-600 text-sm">{medico.especialidade}</p>
            <span className="bg-[#e1f3f4] text-[#215f5b] px-3 py-1 rounded-full text-sm font-medium">
              {medico.crm}
            </span>
          </div>
        </div>
        <button
          onClick={() => deletarUsuario(medico.usuario.id, "médico")}
          className="text-red-600 hover:text-red-800 transition-colors p-1 rounded flex-shrink-0 ml-2"
          title="Excluir médico"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-2 text-sm text-gray-600 mt-auto">
        <div className="flex items-center gap-2">
          <span className="font-medium">Email:</span>
          <span className="truncate">{medico.usuario.email}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-medium">CPF:</span>
          <span>{medico.usuario.cpf}</span>
        </div>
      </div>
    </div>
  );
  // Componente de Card para Secretários
  const CardSecretario = ({ secretario }) => (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow flex flex-col h-full">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-[#215f5b] mb-1">{secretario.nome}</h3>
        </div>
        <button
          onClick={() => deletarUsuario(secretario.id, "secretário")}
          className="text-red-600 hover:text-red-800 transition-colors p-1 rounded flex-shrink-0 ml-2"
          title="Excluir secretário"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-2 text-sm text-gray-600 mt-auto">
        <div className="flex items-center gap-2">
          <span className="font-medium">Email:</span>
          <span className="truncate">{secretario.email}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-medium">CPF:</span>
          <span>{secretario.cpf}</span>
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
              className={`cursor-pointer p-2 rounded-xl flex items-center gap-2 transition-colors duration-200 ${activeSection === "hospital"
                ? "bg-[#215f5b] text-white"
                : "text-gray-900 hover:bg-blue-50 hover:text-[#215f5b]"}`}
              onClick={() => setActiveSection("hospital")}
            >
              <Hospital className="h-5 w-5" /> Dados do Hospital
            </button>

            <button
              className={`cursor-pointer p-2 rounded-2xl flex items-center gap-2 transition-colors duration-200 ${activeSection === "medicos" ? "bg-[#215f5b] text-white"
                : "text-gray-900 hover:bg-blue-50 hover:text-[#2f7c77]"}`}
              onClick={() => setActiveSection("medicos")}
            >
              <Users className="h-5 w-5" /> Médicos
            </button>

            <button
              className={`cursor-pointer p-2 rounded-2xl flex items-center gap-2 transition-colors duration-200 ${activeSection === "secretarios" ? "bg-[#215f5b] text-white"
                : "text-gray-900 hover:bg-blue-50 hover:text-[#215f5b]"}`}
              onClick={() => setActiveSection("secretarios")}
            >
              <Users className="h-5 w-5" /> Secretários
            </button>

            <button onClick={() => navigate('/login')} className="cursor-pointer p-2 rounded-2xl flex items-center gap-2 text-gray-900 hover:bg-red-50 hover:text-red-600 transition">
              <LogOut className="h-5 w-5" /> Sair
            </button>
          </nav>
        </div>
      </aside>

      {/*Conteúdo principal*/}
      <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
        {activeSection === "Painel" && (
          <section>
            <div className="bg-[#215f5b] text-white rounded-2xl shadow-xl p-6 mb-6">
              <h1 className="text-2xl font-bold mb-4">Diretor(a) {user.nome}, bem vindo(a) de volta!</h1>
              <p className="text-lg mb-2"><strong>E-mail:</strong> {user.email}</p>
              <p className="text-white/80"> Gerencie os cadastros e informações da sua instituição </p>
            </div>

            {/*Cards*/}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center min-h-[190px] justify-center h-48">
                <Users className="h-10 w-10 text-[#215f5b] mb-3" />
                <h3 className="text-sm text-gray-600">Médicos Ativos</h3>
                <p className="text-3xl font-semibold text-[#215f5b] mt-2">{medicos.length}</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center min-h-[190px] justify-center h-48">
                <Users className="h-10 w-10 text-[#215f5b] mb-3" />
                <h3 className="text-sm text-gray-600">Secretárias Ativas</h3>
                <p className="text-3xl font-semibold text-[#215f5b] mt-2">{secretarios.length}</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center min-h-[190px] justify-center h-48">
                <Clock className="h-10 w-10 text-[#215f5b] mb-3" />
                <h3 className="text-sm text-gray-600">Consultas agendadas</h3>
                <p className="text-3xl font-semibold text-[#215f5b] mt-2">{quantidadeConsultas}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h3 className="text-2xl font-bold text-[#215f5b]">Meus funcionários</h3>
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <button
                  onClick={() => handleNew("medico")}
                  className="flex items-center justify-center gap-2 bg-[#215f5b] text-white px-4 py-3 rounded-lg hover:bg-[#2a706b] transition cursor-pointer w-full sm:w-auto"
                >
                  <UserPlus className="h-5 w-5" /> Novo Médico(a)
                </button>
                <button
                  onClick={() => handleNew("secretario")}
                  className="flex items-center justify-center gap-2 bg-[#215f5b] text-white px-4 py-3 rounded-lg hover:bg-[#2a706b] transition cursor-pointer w-full sm:w-auto"
                >
                  <UserPlus className="h-5 w-5" /> Novo Secretário(a)
                </button>
              </div>
            </div>

            {/*Cards dos médicos*/}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h3 className="text-xl font-semibold mb-4 text-[#215f5b]">Médicos</h3>
              <label className="text-sm font-semibold text-gray-700 mb-2 block">Filtrar por Nome/CRM: </label>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <input
                  type="text"
                  placeholder="Buscar por nome ou CRM..."
                  value={filtroMedico}
                  onChange={(e) => setFiltroMedico(e.target.value)}
                  className="border border-gray-300 rounded-lg p-3 w-full sm:w-1/2"
                />
                <select
                  value={filtroEspecialidade}
                  onChange={(e) => setFiltroEspecialidade(e.target.value)}
                  className="border border-gray-300 rounded-lg p-3 w-full sm:w-1/3"
                >
                  <option value="">Todas especialidades</option>
                  {ESPECIALIDADES.map((esp) => (
                    <option key={esp} value={esp}>{esp}</option>
                  ))}
                </select>
              </div>
              {filtrarMedicos().length === 0 ? (
                <div className="text-center py-12">
                  <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg mb-4">
                    {filtroMedico.trim() !== ""
                      ? `Nenhum médico encontrado para "${filtroMedico}"`
                      : "Nenhum médico cadastrado"}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-fr">
                  {filtrarMedicos().map((medico, index) => (
                    <CardMedico key={medico.usuario.id || index} medico={medico} />
                  ))}
                </div>
              )}
            </div>

            {/* Cards de Secretários */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h3 className="text-xl font-semibold mb-4 text-[#215f5b]">Secretários(as)</h3>
              <label className="text-sm font-semibold text-gray-700 mb-2 block">Filtrar por Nome/Email: </label>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <input
                  type="text"
                  placeholder="Buscar por nome ou email..."
                  value={filtroSecretario}
                  onChange={(e) => setFiltroSecretario(e.target.value)}
                  className="border border-gray-300 rounded-lg p-3 mb-4 w-full sm:w-1/2"
                />
              </div>
              {filtrarSecretarios().length === 0 ? (
                <div className="text-center py-12">
                  <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg mb-4">
                    {filtroSecretario.trim() !== ""
                      ? `Nenhum secretário(a) encontrado para "${filtroSecretario}"`
                      : "Nenhum secretário(a) cadastrado"}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-fr">
                  {filtrarSecretarios().map((secretario, index) => (
                    <CardSecretario key={index} secretario={secretario} />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {activeSection === "hospital" && (
          <section>
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-[#215f5b]">Dados do Hospital</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                <div>
                  <p className="mb-3"><strong className="text-[#215f5b]">Nome:</strong> {hospital?.hospital?.nome}</p>
                  <p className="mb-3"><strong className="text-[#215f5b]">CNPJ:</strong> {hospital?.hospital?.cnpj}</p>
                  <p className="mb-3"><strong className="text-[#215f5b]">Telefone:</strong> {hospital?.hospital?.telefone}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="mb-2"><strong className="text-[#215f5b]">Endereço:</strong></p>
                  <p><strong>Rua:</strong> {hospital?.hospital?.rua}</p>
                  <p><strong>Bairro:</strong> {hospital?.hospital?.bairro}</p>
                  <p><strong>Cidade:</strong> {hospital?.hospital?.cidade}</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeSection === "medicos" && (
          <section>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h3 className="text-2xl font-bold text-[#215f5b]">Meus Médicos(as)</h3>
              <button
                onClick={() => handleNew("medico")}
                className="flex items-center justify-center gap-2 bg-[#215f5b] text-white px-4 py-3 rounded-lg hover:bg-[#2a706b] transition cursor-pointer w-full sm:w-auto"
              >
                <UserPlus className="h-5 w-5" /> Novo Médico(a)
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <label className="text-sm font-semibold text-gray-700 mb-2 block">Filtrar por Nome/CRM: </label>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <input
                  type="text"
                  placeholder="Buscar por nome ou CRM..."
                  value={filtroMedico}
                  onChange={(e) => setFiltroMedico(e.target.value)}
                  className="border border-gray-300 rounded-lg p-3 w-full sm:w-1/2"
                />
                <select
                  value={filtroEspecialidade}
                  onChange={(e) => setFiltroEspecialidade(e.target.value)}
                  className="border border-gray-300 rounded-lg p-3 w-full sm:w-1/3"
                >
                  <option value="">Todas especialidades</option>
                  {ESPECIALIDADES.map((esp) => (
                    <option key={esp} value={esp}>{esp}</option>
                  ))}
                </select>
              </div>
              {filtrarMedicos().length === 0 ? (
                <div className="text-center py-12">
                  <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg mb-4">Nenhum médico cadastrado</p>
                  <button
                    onClick={() => handleNew("medico")}
                    className="flex items-center justify-center gap-2 bg-[#215f5b] text-white px-6 py-3 rounded-lg hover:bg-[#2a706b] transition cursor-pointer mx-auto"
                  >
                    <UserPlus className="h-5 w-5" /> Cadastrar Primeiro Médico
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filtrarMedicos().map((medico, index) => (
                    <CardMedico key={index} medico={medico} />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {activeSection === "secretarios" && (
          <section>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h3 className="text-2xl font-bold text-[#215f5b]">Meus Secretários(as)</h3>
              <button
                onClick={() => handleNew("secretario")}
                className="flex items-center justify-center gap-2 bg-[#215f5b] text-white px-4 py-3 rounded-lg hover:bg-[#2a706b] transition cursor-pointer w-full sm:w-auto"
              >
                <UserPlus className="h-5 w-5" /> Novo Secretário(a)
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <label className="text-sm font-semibold text-gray-700 mb-2 block">Filtrar por Nome/Email: </label>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <input
                  type="text"
                  placeholder="Buscar por nome ou email..."
                  value={filtroSecretario}
                  onChange={(e) => setFiltroSecretario(e.target.value)}
                  className="border border-gray-300 rounded-lg p-3 mb-4 w-full sm:w-1/2"
                />
              </div>
              {filtrarSecretarios().length === 0 ? (
                <div className="text-center py-12">
                  <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg mb-4">Nenhum secretário cadastrado</p>
                  <button
                    onClick={() => handleNew("secretario")}
                    className="flex items-center justify-center gap-2 bg-[#215f5b] text-white px-6 py-3 rounded-lg hover:bg-[#2a706b] transition cursor-pointer mx-auto"
                  >
                    <UserPlus className="h-5 w-5" /> Cadastrar Primeiro Secretário
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filtrarSecretarios().map((secretario, index) => (
                    <CardSecretario key={index} secretario={secretario} />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {/*Modal para cada seção*/}
      {showModal === "medico" &&
        renderModal("Cadastrar Médico", [
          { name: "nome", type: "text", placeholder: "ex: Pedro Santos Souza", label: "Nome:" },
          { name: "email", type: "email", placeholder: "ex: exemplo@hospital.com.br", label: "Email:" },
          { name: "senha", type: "password", placeholder: "ex: 045$lhjk", label: "Senha (No minimo 6 caracteres):" },
          { name: "telefone", type: "text", placeholder: "ex: (11) 7896-45321", label: "Telefone:" },
          { name: "cpf", type: "text", placeholder: "ex: 123.456.789-00", label: "CPF:" },
          { name: "genero", type: "select", label: "Gênero:", options: GENEROS },
          { name: "crm", type: "text", label: "CRM:", placeholder: "ex: CRM-SP-123456" },
          { name: "especialidade", type: "select", label: "Especialidade:", options: ESPECIALIDADES },
          { name: "valorConsulta", type: "number", placeholder: "Valor da Consulta (R$)", label: "Valor da consulta (R$):" },
          { name: "duracaoConsulta", type: "number", placeholder: "Duração da Consulta (min)", label: "Duração da consulta (min):" },
        ])}

      {showModal === "secretario" &&
        renderModal("Cadastrar Secretário(a)", [
          { name: "nome", type: "text", placeholder: "ex: Pedro Santos Souza", label: "Nome:" },
          { name: "email", type: "email", placeholder: "ex: exemplo@hospital.com", label: "E-mail:" },
          { name: "senha", type: "password", placeholder: "ex: 045$lhjk", label: "Senha  (No minimo 6 caracteres):" },
          { name: "telefone", type: "text", placeholder: "ex: (11) 7896-45321", label: "Telefone:" },
          { name: "cpf", type: "text", placeholder: "ex: 123.456.789-00", label: "CPF:" },
          { name: "genero", type: "select", label: "Gênero:", options: GENEROS },
        ])}
    </div>
  );
}