import { useState } from "react";
import { Trash2, PencilLine, House, UserPlus, ClipboardEdit, Hospital, Users, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function DashboardDiretor() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("Painel");

  // estados para o modal
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [editingType, setEditingType] = useState(null);

  // dados simulados
  const [hospital, setHospital] = useState({
    nome: "Hospital São Mateus",
    endereco: "Rua das Flores, 123 - Centro",
    telefone: "(11) 98765-4321",
    cnpj: "12.345.678/0001-99",
  });

  const [medicos, setMedicos] = useState([
    {
      nome: "José Silva",
      email: "jose@hospital.com",
      crm: "12345",
      especialidade: "Cardiologia",
    },
    {
      nome: "Ana Lima",
      email: "ana@hospital.com",
      crm: "67890",
      especialidade: "Pediatria",
    },
  ]);

  const [secretarias, setSecretarias] = useState([
    { nome: "Maria Souza", email: "maria@hospital.com", cpf: "123.456.789-00" },
    { nome: "João Santos", email: "joao@hospital.com", cpf: "987.654.321-00" },
  ]);


  // modal para novo cadastro
  const handleNew = (tipo) => {
    setEditingItem(null);
    setEditingType(tipo);
    setShowModal(tipo);
    setTimeout(() => setShowModal(tipo), 0);
  };

  // modar para editar funcionários
  const handleEdit = (item,tipo,index) => {
    setEditingItem({ ...item, index });
    setEditingType(tipo);
    setShowModal(tipo);
  };

  // Excluir item
  const handleDelete = (tipo, index) => {
    if (window.confirm("Apagar registro?")) {
      if (tipo === "medico") {
        setMedicos((prev) => prev.filter((_, i) => i !== index));
      } else if (tipo === "secretaria") {
        setSecretarias((prev) => prev.filter((_, i) => i !== index));
      }
    }
  };

  // modal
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
        onSubmit={(e) => {
          e.preventDefault();
          // Exemplo simples de salvar
          const formData = new FormData(e.target);
          const novo = Object.fromEntries(formData.entries());

          if (editingType === "medico") {
            if (editingItem) {
              setMedicos(prev => prev.map((m, i) => i === editingItem.index ? novo : m));
            } else {
              setMedicos(prev => [...prev, novo]);
            }
          } else if (editingType === "secretaria") {
            if (editingItem) {
              setSecretarias(prev => prev.map((s, i) => i === editingItem.index ? novo : s));
            } else {
              setSecretarias(prev => [...prev, novo]);
            }
          } else if (editingType === "hospital") {
            setHospital(novo);
          }

          setShowModal(false);
        }}
      >
        {fields.map((f, i) => ( 
          <div key={1} className="flex flex-col">
            {f.label && (
                <label className="text-gray-700 mb-1 font-medium">{f.label}</label>
            )}
          <input
            key={i}
            name={f.name}
            type={f.type}
            placeholder={f.placeholder}
            defaultValue={editingItem && editingType === showModal ? editingItem[f.name] : ""}
            className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#215f5b] outline-none"
          />
          </div>
        ))}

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
            Salvar
          </button>
        </div>
      </form>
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
            className={`cursor-pointer p-2 rounded-2xl flex items-center gap-2 transition-colors duration-200 ${activeSection === "secretarias" ? "bg-[#215f5b] text-white"
              : "text-gray-900 hover:bg-blue-50 hover:text-[#215f5b]"}`}
            onClick={() => setActiveSection("secretarias")}
          >
            <Users className="h-5 w-5" /> Secretários(as)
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
            <h1 className="text-2xl font-bold mb-4">Bem vindo(a) de volta </h1>
            <p className="text-white/80"> Gerencie os cadastros e informações da sua instituição </p>
          </div>

          {/*Cards*/}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center">
              <h3 className="text-sm text-gray-600">Médicos Ativos</h3>
              <p className="text-3xl font-semibold text-[#215f5b] mt-1">{medicos.length}</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center">
              <h3 className="text-sm text-gray-600">Secretárias Ativas</h3>
              <p className="text-3xl font-semibold text-[#215f5b] mt-1">{secretarias.length}</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center">
              <h3 className="text-sm text-gray-600">Consultas Agendadas</h3>
              <p className="text-3xl font-semibold text-[#215f5b] mt-1">15</p>
            </div>

          </div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold mb-4">Meus funcionários</h3>
            <div className="flex gap-3">
              <button
                onClick={() => handleNew("medico")}
                className="flex items-center gap-2 bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition"
              >
                <UserPlus className="h-5 w-5" /> Novo Médico
              </button>
              <button
                onClick={() => handleNew("secretaria")}
                className="flex items-center gap-2 bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition"
              >
                <UserPlus className="h-5 w-5" /> Novo Secretário(as)
              </button>
            </div>
          </div>
          {/*Tabela dos médicos*/}
          <div className="bg-white rounded-xl shadow-md p-4 mb-8 overflow-x-auto">
            <h3 className="text-xl font-semibold mb-4 text-[#215f5b]">Médicos</h3>
            <table className="w-full border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 text-left">Nome</th>
                  <th className="p-2 text-left">E-mail</th>
                  <th className="p-2 text-left">CRM</th>
                  <th className="p-2 text-left">Especialidade</th>
                  <th className="p-2 text-left">Ações</th>
                </tr>
              </thead>
              <tbody>
                {medicos.map((medico, index) => (
                  <tr key={index} className="border-t hover:bg-gray-50">
                    <td className="p-2">{medico.nome}</td>
                    <td className="p-2">{medico.email}</td>
                    <td className="p-2">{medico.crm}</td>
                    <td className="p-2">{medico.especialidade}</td>
                    <td className="p-2 text-center">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(medico, 'medico', index)}
                          className="cursor-pointer text-blue-600 hover:text-blue-800 transition"
                        >
                          <PencilLine className="h-5 w-5 text-emerald-500" />
                        </button>
                        <button
                          onClick={() => handleDelete('medico', index)}
                          className="text-red-600 hover:text-red-800 transition"
                        >
                          < Trash2 className="cursor-pointer h-5 w-5 text-orange-700" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>

          {/* Tabela de Secretárias */}
          <div className="bg-white rounded-xl shadow-md p-4 mb-8 overflow-x-auto">
            <h3 className="text-xl font-semibold mb-4 text-[#215f5b]">Secretários(as)</h3>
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
                {secretarias.map((secretaria, index) => (
                  <tr key={index} className="border-t hover:bg-gray-50">
                    <td className="p-2">{secretaria.nome}</td>
                    <td className="p-2">{secretaria.email}</td>
                    <td className="p-2">{secretaria.cpf}</td>
                    <td className="p-2 text-center">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(secretaria, 'secretaria', index)}
                          className="cursor-pointer text-blue-600 hover:text-blue-800 transition"
                        >
                          <PencilLine className="h-5 w-5 text-emerald-500" />
                        </button>
                        <button
                          onClick={() => handleDelete('secretaria', index)}
                          className="text-red-600 hover:text-red-800 transition"
                        >
                          < Trash2 className="cursor-pointer h-5 w-5 text-orange-700" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeSection === "hospital" && (
        <section>

          <div className="bg-white rounded-xl shadow-md p-6 mb-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold text-[#215f5b]">Dados do Hospital</h3>
              <button
                onClick={() => handleNew("hospital")}
                className="flex items-center gap-2 bg-[#215f5b] text-white px-3 py-1 rounded-md hover:bg-[#2a706b]"
              >
                <ClipboardEdit className="h-5 w-5" /> Editar
              </button>
            </div>

            <div className="space-y-3 text-gray-700">
              <p><strong>Nome:</strong> {hospital.nome}</p>
              <p><strong>CNPJ:</strong> {hospital.cnpj}</p>
              <p><strong>Endereço:</strong> {hospital.endereco}</p>
              <p><strong>Telefone:</strong> {hospital.telefone}</p>
            </div>
          </div>

        </section>
      )}

      {activeSection === "medicos" && (
        <section>
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold mb-4 text-[#215f5b]">Meus médicos</h3>
              <button
                onClick={() => handleNew("medico")}
                className="flex items-center gap-2 bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition"
              >
                <UserPlus className="h-5 w-5" /> Novo Médico
              </button>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 mb-8 overflow-x-auto">
            <table className="w-full border-collapse  min-w-[600px]">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 text-left">Nome</th>
                  <th className="p-2 text-left">E-mail</th>
                  <th className="p-2 text-left">CRM</th>
                  <th className="p-2 text-left">Especialidade</th>
                  <th className="p-2 text-left">Ações</th>

                </tr>
              </thead>
              <tbody>
                {medicos.map((medico, index) => (
                  <tr key={index} className="border-t hover:bg-gray-50">
                    <td className="p-2">{medico.nome}</td>
                    <td className="p-2">{medico.email}</td>
                    <td className="p-2">{medico.crm}</td>
                    <td className="p-2">{medico.especialidade}</td>
                    <td className="p-2 text-center">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(medico, 'medico', index)}
                          className="cursor-pointer text-blue-600 hover:text-blue-800 transition"
                        >
                          <PencilLine className="h-5 w-5 text-emerald-500" />
                        </button>
                        <button
                          onClick={() => handleDelete('medico', index)}
                          className="text-red-600 hover:text-red-800 transition"
                        >
                          < Trash2 className="cursor-pointer h-5 w-5 text-orange-700" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeSection === "secretarias" && (
        <section>
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold mb-4 text-[#215f5b]">Meus Secretários(as)</h3>
              <button
                onClick={() => handleNew("secretaria")}
                className="flex items-center gap-2 bg-[#215f5b] text-white px-3 py-2 rounded-md hover:bg-[#2a706b] transition"
              >
                <UserPlus className="h-5 w-5" /> Novo Secretário(a)
              </button>
            </div>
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
                {secretarias.map((secretaria, index) => (
                  <tr key={index} className="border-t hover:bg-gray-50">
                    <td className="p-2">{secretaria.nome}</td>
                    <td className="p-2">{secretaria.email}</td>
                    <td className="p-2">{secretaria.cpf}</td>
                    <td className="p-2 text-center">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(secretaria, 'secretaria', index)}
                          className="cursor-pointer text-blue-600 hover:text-blue-800 transition"
                        >
                          <PencilLine className="h-5 w-5 text-emerald-500" />
                        </button>
                        <button
                          onClick={() => handleDelete('secretaria', index)}
                          className="text-red-600 hover:text-red-800 transition"
                        >
                          < Trash2 className="cursor-pointer h-5 w-5 text-orange-700" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>

      {/*Modal para cada seção*/}
      
      {showModal === "hospital" &&
        renderModal("Editar Dados do Hospital", [
          { type: "text", placeholder: "Nome do hospital", label:"Nome do hospital"},
          { type: "email", placeholder: "E-mail", label: "E-mail" },
          { type: "tel", placeholder: "Telefone", label:"Telefone:" },
          { type: "text", placeholder: "CNPJ", label:"CNPJ" },
          { type: "text", placeholder: "Rua", label:"Rua"  },
          { type: "text", placeholder: "Bairro", label: "Bairro" },
          { type: "text", placeholder: "Cidade", label: "Cidade" },
          { type: "text", placeholder: "Uf", label:"Uf:" },
        ])}

      {showModal === "medico" &&
        renderModal(editingItem ? "Editar dados do Médico" : "Cadastrar Médico", [
          { name: "nome", type: "text", placeholder: "Nome", label:"Nome:" },
          { name: "email", type: "email", placeholder: "E-mail", label: "Email" },
          { name: "senha", type: "password", placeholder: "Senha", label:"Senha" },
          { name: "telefone", type: "text", placeholder: "Telefone", label: "Telefone" },
          { name: "cpf", type: "text", placeholder: "CPF", label:"CPF:" },
          { name: "genero", type: "text", placeholder: "Gênero", label:"Gênero" },
          { name: "crm", type: "text", placeholder: "CRM", label:"CRM" },
          { name: "valorConsulta", type: "number", placeholder: "Valor da Consulta (R$)", label:"Valor da consulta (R$):" },
          { name: "duracaoConsulta", type: "number", placeholder: "Duração da Consulta (min)", label:"Duração da consulta (min):" },
        ])}

      {showModal === "secretaria" &&
        renderModal(editingItem ? "Editar dados do Secretário(a)" : "Cadastrar Secretário(a)", [
          { name: "nome", type: "text", placeholder: "Nome", label:"Nome:"},
          { name: "email", type: "email", placeholder: "E-mail", label: "E-mail:"},
          { name: "senha", type: "password", placeholder: "Senha" , label: "Senha:"},
          { name: "telefone", type: "text", placeholder: "Telefone", label: "Telefone:" },
          { name: "cpf", type: "text", placeholder: "CPF", label:"CPF:" },
          { name: "genero", type: "text", placeholder: "Gênero", label:"Gênero:" },
        ])}
    </div>
  );
}
