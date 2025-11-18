import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { HomePaciente } from './pages/HomePaciente'
import { HomeCliente } from './pages/HomeCliente'
import { Cadastro } from './pages/Cadastro'
import { Login } from './pages/Login'
import { DashboardDiretor} from './pages/DashboardDiretor'
import { DashboardSecretario} from './pages/DashboardSecretario'
import { DashboardMedico} from './pages/DashboardMedico'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home-paciente" element={<HomePaciente />} />
        <Route path="/home-cliente" element={<HomeCliente />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard-diretor" element={<DashboardDiretor />} />
        <Route path="/dashboard-secretario" element={<DashboardSecretario />} />
        <Route path="/dashboard-medico" element={<DashboardMedico />} />
      </Routes>
    </Router>
  )
}

export default App