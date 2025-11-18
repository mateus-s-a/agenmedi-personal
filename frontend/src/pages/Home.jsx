import React from 'react'
import { UserRound, Hospital } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function Home() {
    const navigate = useNavigate()
    return (
        <div className="flex items-center justify-center w-screen min-h-screen bg-gradient-to-b from-[#338b85] via-[#5dc1b9] to-[#9ce0db]">
            <div className="max-w-138 flex items-center justify-center flex-col">
                <div className="col-span-2 text-center text-white">
                    <h1 className="text-[19px] sm:text-[38px] font-bold pb-3 ">Bem-vindo ao AgenMedi</h1>
                    <p className="text-sm sm:text-[19px] font-semibold ">Escolha uma das opções abaixo:</p>
                </div>
                <div className="w-152 h-180 sm:h-auto flex items-center justify-center flex-col sm:flex-row pt-8 sm:pt-17 gap-8">
                    <div onClick={() => navigate('/home-paciente')} className="w-72 h-82 cursor-pointer flex flex-col items-center justify-center rounded-3xl bg-white text-center text-[#005954] shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl">
                        <div className="w-[100px] h-[100px] p-4.5 rounded-full bg-[#9ce0db]">
                            <UserRound className="w-16 h-16"/>
                        </div>
                        <h2 className="text-[22px] font-bold pt-7 pb-3">Sou paciente</h2>
                        <p className="text-sm text-[#338b85] px-9 pb-13.5">
                            Busque médicos e horários de consultas.
                        </p>
                    </div>
                    <div onClick={() => navigate('/home-cliente')} className="w-72 h-82 cursor-pointer flex flex-col items-center justify-center rounded-3xl bg-white text-center text-[#005954] px-8 shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl">
                        <div className="w-[100px] h-[100px] p-4.5 rounded-full bg-[#9ce0db]">
                            <Hospital className="w-16 h-16"/>
                        </div>
                        <h2 className="text-[22px] font-bold pt-7 pb-3">Quero conhecer sobre</h2>
                        <p className="text-sm text-[#338b85]">
                            Saiba como o AgenMedi pode ajudar seu hospital a gerenciar consultas de forma eficiente.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}