import { useState } from 'react'
import { EyeOff, Eye, ArrowLeft, Building, User, MapPin, FileText, Shield } from 'lucide-react'
import { useNavigate } from "react-router-dom";

export function Cadastro() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false) // visibilidade da senha
  const [formData, setFormData] = useState({
    // Dados do Diretor
    diretorNome: '',
    diretorEmail: '',
    diretorSenha: '',
    diretorTelefone: '',
    diretorCpf: '',
    diretorGenero: '',

    // Dados do Hospital
    hospitalNome: '',
    hospitalRua: '',
    hospitalBairro: '',
    hospitalCidade: '',
    hospitalUf: '',
    hospitalTelefone: '',
    hospitalEmail: '',
    hospitalCnpj: '',
  })

  const [errors, setErrors] = useState({})

  const estadosBrasileiros = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
    'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
    'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
  ]

  const aplicarMascaraCPF = (value) => {
    return value
    .replace(/\D/g, '')            // Remove tudo que não é número
    .slice(0, 11)                  // Limita a 11 dígitos
    .replace(/^(\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/(\d{3})(\d{2})$/, '$1-$2')
  }

  const aplicarMascaraCNPJ = (value) => {
    return value
    .replace(/\D/g, '')
    .slice(0, 14)
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2')
  }

  const aplicarMascaraTelefone = (value) => {
    return value
      .replace(/\D/g, '') // Remove tudo que não é número
      .slice(0, 11)  // Limita a 11 dígitos
      .replace(/^(\d{2})(\d)/, '($1) $2') // (65) 9
      .replace(/(\d{5})(\d)/, '$1-$2')  // 99665-5432
  }

  const removerFormatacao = (valor) => { // envia os dados para o back sem a formatação
    return valor ? valor.replace(/\D/g, '') : ''
  }

  const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
  }

  const validarCPF = (cpf) => {
    const cpfSemFormatacao = removerFormatacao(cpf)
    return cpfSemFormatacao.length === 11
  }

  const validarCNPJ = (cnpj) => {
    const cnpjSemFormatacao = removerFormatacao(cnpj)
    return cnpjSemFormatacao.length === 14
  }

  const validarTelefone = (telefone) => {
    const telefoneSemFormatacao = removerFormatacao(telefone)
    return telefoneSemFormatacao.length === 11
  }

  const validarSenha = (senha) => {
    return senha.length >= 6
  }

  const handleChange = (e) => { // estado atualizado 
    const { id, value } = e.target
    let valorFormatado = value

    if (id === 'diretorSenha') {
      valorFormatado = value
    }
    if (id === 'diretorCpf') {
      valorFormatado = aplicarMascaraCPF(value)
    }
    else if (id === 'hospitalCnpj') {
      valorFormatado = aplicarMascaraCNPJ(value)
    }
    else if (id === 'diretorTelefone' || id === 'hospitalTelefone') {
      valorFormatado = aplicarMascaraTelefone(value)
    }

    setFormData({
      ...formData,
      [id]: valorFormatado,
    })


    // validando em tempo real os campos 
    if (errors[id]) {
      setErrors({
        ...errors,
        [id]: '',
      })
    }
  }

  // Função para alternar a visibilidade da senha
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }
  
  const validarFormulario = () => {
    const mensagem = {}

    // validacao dos campos dos diretor 
    if (!formData.diretorNome.trim()) {
      mensagem.diretorNome = 'O nome é obrigatório'
    }

    if (!formData.diretorEmail.trim()) {
      mensagem.diretorEmail = 'Email é obrigatório'
    }
    else if (!validarEmail(formData.diretorEmail)) {
      mensagem.diretorEmail = 'Email inválido'
    }

    const cpfSemFormatacao = removerFormatacao(formData.diretorCpf)
    if (!cpfSemFormatacao) {
      mensagem.diretorCpf = 'Cpf é obrigatório'
    }
    else if (!validarCPF(formData.diretorCpf)) {
      mensagem.diretorCpf = 'Cpf inválido'
    }

    const telDiretorSemFormatacao = removerFormatacao(formData.diretorTelefone)
    if (!telDiretorSemFormatacao) {
      mensagem.diretorTelefone = 'Telefone é obrigatório'
    }
    else if (!validarTelefone(formData.diretorTelefone)) {
      mensagem.diretorTelefone = 'Telefone inválido'
    }

    if (!formData.diretorSenha) {
      mensagem.diretorSenha = 'Senha é obrigatória'
    }
    else if (!validarSenha(formData.diretorSenha)) {
      mensagem.diretorSenha = 'Senha deve ter no mínimo 6 caracteres'
    }


    // validacao dos campos do hospital
    if (!formData.hospitalNome.trim()) {
      mensagem.hospitalNome = 'Nome do hospital é obrigatório'
    }

    if (!formData.hospitalRua.trim()) {
      mensagem.hospitalRua = 'Rua é obrigatória'
    }

    if (!formData.hospitalBairro.trim()) {
      mensagem.hospitalBairro = 'Bairro é obrigatório'
    }

    if (!formData.hospitalCidade.trim()) {
      mensagem.hospitalCidade = 'Cidade é obrigatória'
    }

    if (!formData.hospitalUf) {
      mensagem.hospitalUf = 'Estado é obrigatório'
    }

    const telHospitalSemFormatacao = removerFormatacao(formData.hospitalTelefone)
    if (!telHospitalSemFormatacao) {
      mensagem.hospitalTelefone = 'Telefone é obrigatório'
    }
    else if (!validarTelefone(formData.hospitalTelefone)) {
      mensagem.hospitalTelefone = 'Telefone inválido'
    }

    if (!formData.hospitalEmail.trim()) {
      mensagem.hospitalEmail = 'Email do hospital é obrigatório'
    }
    else if (!validarEmail(formData.hospitalEmail)) {
      mensagem.hospitalEmail = 'Email inválido'
    }

    const cnpjSemFormatacao = removerFormatacao(formData.hospitalCnpj)
    if (!cnpjSemFormatacao) {
      mensagem.hospitalCnpj = 'CNPJ é obrigatório'
    }
    else if (!validarCNPJ(formData.hospitalCnpj)) {
      mensagem.hospitalCnpj = 'CNPJ inválido, deve ter 14 dígitos'
    }

    setErrors(mensagem) // mostra os erros
    return Object.keys(mensagem).length === 0 // true se tiver erros false se não tiver 
  }


  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validarFormulario()) {
      alert('Corrija os dados antes de enviar o formulário')
      return
    }
    // Preparar os dados no formato esperado pelo backend
    const dadosParaEnviar = {
      diretor: {
        nome: formData.diretorNome,
        email: formData.diretorEmail,
        senha: formData.diretorSenha,
        telefone: removerFormatacao(formData.diretorTelefone),
        cpf: removerFormatacao(formData.diretorCpf),
        genero: formData.diretorGenero || 'Não informado', // Valor padrão
      },
      hospital: {
        nome: formData.hospitalNome,
        rua: formData.hospitalRua,
        bairro: formData.hospitalBairro,
        cidade: formData.hospitalCidade,
        uf: formData.hospitalUf,
        telefone: removerFormatacao(formData.hospitalTelefone),
        email: formData.hospitalEmail,
        cnpj: removerFormatacao(formData.hospitalCnpj),
      },
    }

    try {
      const apiUrl = import.meta.env.VITE_BACKEND_URL

      const response = await fetch(`${apiUrl}/cadastro/diretor-hospital`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dadosParaEnviar),
      })

      if (response.status === 201) {
        const resultado = await response.json()
        alert('Cadastro realizado com sucesso!')
        console.log('Resposta do backend:', resultado)
        // Redirecionar ou limpar o formulário
      } else {
        alert('Erro no cadastro. Tente novamente.')
      }
    } catch (error) {
      console.error('Erro ao enviar dados:', error)
      alert('Erro de conexão. Tente novamente.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#338b85] via-[#5dc1b9] to-[#9ce0db] p-8">
      <div className="max-w-4xl mx-auto px-6">
        <header className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-[#0c3c3a] hover:text-[#beefec] transition-colors font-medium cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-[#0f3c3b]">
              AgenMedi
            </h1>
            <p className="text-[#0f3c3b]">Sistema de Gestão Hospitalar</p>
          </div>
          <div className="w-20"></div>
        </header>

        {/* form-container */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-[#005954] text-white py-6 px-8">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <Shield className="w-6 h-6" />
              Cadastre sua Instuição
            </h2>
            <p className="text-[#9ce0db] mt-2">
              Preencha os dados abaixo para começar a usar o AgenMedi
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            {/* seção dados do hospital */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  < Building className="w-6 h-6 text-[#005954]" />
                  <h3 className="text-xl font-bold text-[#005954]">Dados da instuição</h3>
                </div>
                <hr className="border-[#9ce0db]" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="hospitalNome"
                      className="block text-sm font-medium text-[#005954] mb-2">
                      Nome da instuição*
                    </label>
                    <input
                      type="text"
                      id="hospitalNome"
                      value={formData.hospitalNome}
                      onChange={handleChange}
                      placeholder="ex: Hospital São Carlos"
                      className={`w-full px-4 py-3 border border-[#9ce0db] rounded-lg focus:ring-2 focus:ring-[#005954] focus:border-transparent transition-all 
                        ${errors.hospitalNome ? 'border-red-500 border-2' : ''
                        }`}
                    />
                    {errors.hospitalNome && <p className="mt-1 text-sm text-red-600">{errors.hospitalNome}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="hospitalEmail"
                      className="block text-sm font-medium text-[#005954] mb-2">
                      Email da instuição*
                    </label>
                    <input
                      type="email"
                      id="hospitalEmail"
                      value={formData.hospitalEmail}
                      onChange={handleChange}
                      placeholder="exemplo@hospital.com.br"
                      className={`w-full px-4 py-3 border border-[#9ce0db] rounded-lg focus:ring-2 focus:ring-[#005954] focus:border-transparent transition-all 
                        ${errors.hospitalEmail ? 'border-red-500 border-2' : ''
                        }`}
                    />
                    {errors.hospitalEmail && <p className="mt-1 text-sm text-red-600">{errors.hospitalEmail}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="hospitalTelefone"
                      className="block text-sm font-medium text-[#005954] mb-2">
                      Telefone*
                    </label>
                    <input
                      type="tel"
                      id="hospitalTelefone"
                      value={formData.hospitalTelefone}
                      onChange={handleChange}
                      placeholder="ex: (11) 57896-4532"
                      className={`w-full px-4 py-3 border border-[#9ce0db] rounded-lg focus:ring-2 focus:ring-[#005954] focus:border-transparent transition-all
                        ${errors.hospitalTelefone ? 'border-red-500 border-2' : ''
                        }`}
                    />
                    {errors.hospitalTelefone && <p className="mt-1 text-sm text-red-600">{errors.hospitalTelefone}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="hospitalCnpj"
                      className="block text-sm font-medium text-[#005954] mb-2">
                      CNPJ *
                    </label>
                    <input
                      type="text"
                      id="hospitalCnpj"
                      value={formData.hospitalCnpj}
                      onChange={handleChange}
                      placeholder="ex: 12.345.678/0001-99"
                      className={`w-full px-4 py-3 border border-[#9ce0db] rounded-lg focus:ring-2 focus:ring-[#005954] focus:border-transparent transition-all
                        ${errors.hospitalCnpj ? 'border-red-500 border-2' : ''
                        }`}
                    />
                    {errors.hospitalCnpj && <p className="mt-1 text-sm text-red-600">{errors.hospitalCnpj}</p>}
                  </div>
                </div>

                {/* Endereço */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mt-6">
                    <MapPin className="w-5 h-5 text-[#005954]" />
                    <h4 className="text-lg font-semibold text-[#005954]">Endereço*</h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label htmlFor="hospitalRua" className="block text-sm font-medium text-[#005954] mb-2">Rua: </label>
                      <input
                        type="text"
                        id="hospitalRua"
                        value={formData.hospitalRua}
                        onChange={handleChange}
                        placeholder="ex: Av. Miguel Sutil, 455"
                        className={`w-full px-4 py-3 border border-[#9ce0db] rounded-lg focus:ring-2 focus:ring-[#005954] focus:border-transparent transition-all 
                        ${errors.hospitalRua ? 'border-red-500 border-2' : ''
                          }`}
                      />
                      {errors.hospitalRua && <p className="mt-1 text-sm text-red-600">{errors.hospitalRua}</p>}
                    </div>

                    <div>
                      <label htmlFor="hospitalBairro" className="block text-sm font-medium text-[#005954] mb-2">Bairro: </label>
                      <input
                        type="text"
                        id="hospitalBairro"
                        value={formData.hospitalBairro}
                        onChange={handleChange}
                        placeholder="ex: Bela Vista"
                        className={`w-full px-4 py-3 border border-[#9ce0db] rounded-lg focus:ring-2 focus:ring-[#005954] focus:border-transparent transition-all 
                        ${errors.hospitalBairro ? 'border-red-500 border-2' : ''
                          }`}
                      />
                      {errors.hospitalBairro && <p className="mt-1 text-sm text-red-600">{errors.hospitalBairro}</p>}
                    </div>

                    <div>
                      <label htmlFor="hospitalCidade" className="block text-sm font-medium text-[#005954] mb-2">Cidade: </label>
                      <input
                        type="text"
                        id="hospitalCidade"
                        value={formData.hospitalCidade}
                        onChange={handleChange}
                        placeholder="ex: Cuiabá"
                        className={`w-full px-4 py-3 border border-[#9ce0db] rounded-lg focus:ring-2 focus:ring-[#005954] focus:border-transparent transition-all
                        ${errors.hospitalCidade ? 'border-red-500 border-2' : ''
                          }`}
                      />
                      {errors.hospitalCidade && <p className="mt-1 text-sm text-red-600">{errors.hospitalCidade}</p>}
                    </div>

                    <div>
                      <label htmlFor="hospitalUf" className="block text-sm font-medium text-[#005954] mb-2">UF* </label>
                      <select
                        id="hospitalUf"
                        value={formData.hospitalUf}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border border-[#9ce0db] rounded-lg focus:ring-2 focus:ring-[#005954] focus:border-transparent transition-all 
                        ${errors.hospitalUf ? 'border-red-500 border-2' : ''
                          }`}
                      >
                        <option value="">Selecione o estado</option>
                        {estadosBrasileiros.map(uf => (
                          <option key={uf} value={uf}>{uf}</option>
                        ))}
                      </select>
                      {errors.hospitalUf && <p className="mt-1 text-sm text-red-600">{errors.hospitalUf}</p>}
                    </div>
                  </div>
                </div>
              </div>

              {/* seção dados dos diretor */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <User className="w-6 h-6 text-[#005954]" />
                  <h3 className="text-xl font-bold text-[#005954]">Dados do Responsável</h3>
                </div>
                <hr className="border-[#9ce0db]" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="diretorNome" className="block text-sm font-medium text-[#005954] mb-2">Nome Completo* </label>
                    <input
                      type="text"
                      id="diretorNome"
                      value={formData.diretorNome}
                      onChange={handleChange}
                      placeholder="ex: Pedro Santos Souza"
                      className={`w-full px-4 py-3 border border-[#9ce0db] rounded-lg focus:ring-2 focus:ring-[#005954] focus:border-transparent transition-all
                        ${errors.diretorNome ? 'border-red-500 border-2' : ''
                        }`}
                    />
                    {errors.diretorNome && <p className="mt-1 text-sm text-red-600">{errors.diretorNome}</p>}
                  </div>

                  <div>
                    <label htmlFor="diretorEmail" className="block text-sm font-medium text-[#005954] mb-2">Email* </label>
                    <input
                      type="email"
                      id="diretorEmail"
                      value={formData.diretorEmail}
                      onChange={handleChange}
                      placeholder="exemplo@gmail.com"
                      className={`w-full px-4 py-3 border border-[#9ce0db] rounded-lg focus:ring-2 focus:ring-[#005954] focus:border-transparent transition-all
                        ${errors.diretorEmail ? 'border-red-500 border-2' : ''
                        }`}
                    />
                    {errors.diretorEmail && <p className="mt-1 text-sm text-red-600">{errors.diretorEmail}</p>}
                  </div>

                  <div>
                    <label htmlFor="diretorSenha" className="block text-sm font-medium text-[#005954] mb-2">
                      Senha (mínimo 6 caracteres)*
                    </label>
                    
                    <div className="relative">
                      <input
                      type={showPassword ? 'text' : 'password'}
                      id="diretorSenha"
                      value={formData.diretorSenha}
                      onChange={handleChange}
                      placeholder="ex: 045$lhjk"
                      className={`w-full px-4 py-3 pr-12 border border-[#9ce0db] rounded-lg focus:ring-2 focus:ring-[#005954] focus:border-transparent transition-all
                      ${errors.diretorSenha ? 'border-red-500 border-2' : ''}`}
                      />
                    <button
                      type="button"
                      onClick={togglePasswordVisibility}
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center text-gray-500 hover:text-[#005954] transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
                    </button>
                    </div>

                    {errors.diretorSenha && (
                      <p className="mt-1 text-sm text-red-600">{errors.diretorSenha}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="diretorTelefone" className="block text-sm font-medium text-[#005954] mb-2">
                      Telefone* </label>
                    <input
                      type="tel"
                      id="diretorTelefone"
                      value={formData.diretorTelefone}
                      onChange={handleChange}
                      placeholder="ex: (11) 57896-4532"
                      className={`w-full px-4 py-3 border border-[#9ce0db] rounded-lg focus:ring-2 focus:ring-[#005954] focus:border-transparent transition-all
                        ${errors.diretorTelefone ? 'border-red-500 border-2' : ''
                        }`}
                    />
                    {errors.diretorTelefone && <p className="mt-1 text-sm text-red-600">{errors.diretorTelefone}</p>}
                  </div>

                  <div>
                    <label htmlFor="diretorCpf" className="block text-sm font-medium text-[#005954] mb-2">
                      CPF* </label>
                    <input
                      type="text"
                      id="diretorCpf"
                      value={formData.diretorCpf}
                      onChange={handleChange}
                      placeholder="ex: 123.456.789-00"
                      className={`w-full px-4 py-3 border border-[#9ce0db] rounded-lg focus:ring-2 focus:ring-[#005954] focus:border-transparent transition-all
                        ${errors.diretorCpf ? 'border-red-500 border-2' : ''
                        }`}
                    />
                    {errors.diretorCpf && <p className="mt-1 text-sm text-red-600">{errors.diretorCpf}</p>}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 text-center">
              <button type="submit" className="cursor-pointer bg-[#005954] text-white px-12 py-4 rounded-lg hover:bg-[#338b85] transition-all text-lg font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-300"
              >
                Cadastrar
              </button>
            </div>
          </form >
        </div >


        <footer className="mt-12 text-center">
          <pre className="text-sm text-[#005954] font-sans whitespace-pre-wrap">
            &copy;2025 AgenMedi - Sistema de gerenciamento de consultas hospitalares Todos os direitos reservados.
          </pre>
        </footer>
      </div >
    </div >
  )
}