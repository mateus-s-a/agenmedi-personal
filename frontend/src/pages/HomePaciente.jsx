import { useNavigate } from 'react-router-dom'
import logo from '../assets/logo.png'
import { House } from 'lucide-react'

export function HomePaciente() {
    const navigate = useNavigate()
    return (
        <div className="flex flex-col items-center w-screen h-screen bg-gradient-to-b from-[#338b85] via-[#5dc1b9] to-[#9ce0db]">
            <div className="flex justify-center items-center w-screen h-20">
                <div className="flex justify-start w-320 h-20">
                    <img src={logo} alt="Logo do AgenMedi" className="w-14 h-14 mt-3 ml-8 bg-[#d5ffff] rounded-[10px] p-1"/>
                    <h1 className="text-[40px] mt-2.5 ml-3 font-bold">
                        AgenMedi
                    </h1>
                    <button onClick={() => navigate('/')} className="flex items-center justify-center gap-1 cursor-pointer w-20 h-8 border rounded-[10px] border-black bg-black text-white text-sm mt-6 ml-5 hover:bg-white hover:text-black"><House className="h-5"/>Home</button>
                </div>    
            </div>
            <div className="py-12 text-white text-center">
                <h1 className="text-[38px]">Área do paciente</h1>
                <p className="text-[19px]">Busque médicos e horários de consultas facilmente </p>
            </div>
            <div className="w-140 sm:w-220 flex flex-col lg:flex-row items-center gap-8 text-[#005954]">
                <div className="w-1/2 h-32 cursor-pointer rounded-3xl bg-white pl-5 shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl">
                    <h2 className="text-[22px] font-bold pt-5 pb-3">Buscar Médicos</h2>
                    <p className="text-sm text-[#338b85]">
                        Encontre profissionais por especialidade, localização e disponibilidade.
                    </p>
                </div>
                <div className="w-1/2 h-32 cursor-pointer rounded-3xl bg-white pl-5 shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl">
                    <h2 className="text-[22px] font-bold pt-5 pb-3">Consultas e horários disponíveis</h2>
                    <p className="text-sm text-[#338b85]">
                        Marque horários de forma rápida e conveniente.
                    </p>
                </div>
            </div>
        </div>
    )
}