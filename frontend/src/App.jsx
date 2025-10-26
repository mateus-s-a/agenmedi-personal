import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { HomePaciente } from './pages/HomePaciente'
import { HomeCliente } from './pages/HomeCliente'
import { Cadastro } from './pages/Cadastro'

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/home-paciente' element={<HomePaciente/>}/>
        <Route path='/home-cliente' element={<HomeCliente/>}/>
        <Route path="/cadastro" element={<Cadastro />} />
      </Routes>
    </Router>
  )
}

export default App