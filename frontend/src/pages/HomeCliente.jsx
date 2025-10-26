import { useNavigate } from 'react-router-dom'
import logo from '../assets/logo.png'
import apresentacao from '../assets/Img-apresentacao.jpg'
import { LogIn, UserPlus, House} from 'lucide-react'

export function HomeCliente() {
    const navigate = useNavigate()
    return (
        <div className="flex flex-col items-center max-w-full h-screen bg-[#d5ffff] overflow-x-hidden">
            <div className="flex justify-center items-center w-screen h-20 bg-[#005954] fixed top-0 mr-4">
                <div className="flex justify-center w-320 h-20">
                    <img src={logo} alt="Logo do AgenMedi" className="w-14 h-14 mt-3 ml-12 bg-[#d5ffff] p-1 rounded-[10px]"/>
                    <h1 className="text-[40px] mt-2.5 ml-3 font-bold">
                        AgenMedi
                    </h1>
                    <button onClick={() => navigate('/')} className="flex items-center justify-center gap-1 cursor-pointer w-20 h-8 border rounded-[10px] border-black bg-black text-white text-sm mt-6 ml-5 hover:bg-white hover:text-black"><House className="h-5"/>Home</button>
                    <button onClick={() => navigate('/cadastro')} className="flex items-center justify-center gap-1 cursor-pointer w-25 h-8 border rounded-[10px] border-black bg-black text-white text-sm mt-6 ml-auto hover:opacity-85 hover:bg-white hover:text-black"><UserPlus className="h-5"/>Cadastro</button>
                    <button className="flex items-center justify-center gap-1 cursor-pointer w-20 h-8 border rounded-[10px] border-black bg-black text-white text-sm mt-6 ml-3 mr-8 hover:opacity-85 hover:bg-white hover:text-black"><LogIn className="h-5"/>Login</button>
                </div>    
            </div>
            <div className="max-w-320 h-136 grid grid-cols-2 gap-16 mt-28 mb-8 text-black">
                <div className="h-80 mt-20">
                    <h2 className="text-2xl sm:text-6xl mt-10 ml-8">AgenMedi</h2>
                    <h2 className="text-lg sm:text-2xl mt-1 ml-8">O melhor site para gerenciamento de consultorios</h2>
                    <p className="text-sm text-[#005954] mt-4 ml-8">
                        O AgenMedi oferece um sistema web intuitivo e acessível para gerenciamento de agendamentos, focado na facilidade de uso, o que contribui para a garantia de agendamentos rápidos e eficientes, juntamente com o envio de lembretes automáticos.
                    </p>
                    <button onClick={() => navigate('/cadastro')} className="cursor-pointer w-36 h-13 border-2 rounded-[10px] border-black bg-[#005954] text-white text-sm mt-5 ml-8 mr-8 hover:opacity-85 hover:bg-white hover:text-black">Contratar o serviço</button>
                </div>
                <div className="flex justify-center items-center">
                    <img src={apresentacao} alt="imagem de um consultorio médico, imagem pertecente ao site freepik" className="max-h-120 border-12 rounded-[60px] border-[#005954] ml-auto mr-8"/>
                </div>
            </div>
            <div className="flex flex-col justify-center items-center w-screen bg-[#5dc1b9]">
                <div className="max-w-320 col-span-2 text-center mt-8">
                    <h1 className="text-[19px] sm:text-[38px] font-bold pb-3 ">
                        Por que escolher o AgenMedi?
                    </h1>
                    <p className="text-sm sm:text-[19px] font-semibold ">
                        Descubra todas as funcionalidades que tornam nosso sistema a melhor escolha para sua clínica
                    </p>
                </div>
                <div className="max-w-300 flex flex-col sm:flex-row justify-center items-center gap-8 py-8">
                    <div className="flex flex-col sm:w-1/4 h-80 items-center justify-center rounded-3xl bg-white text-center text-[#005954] shadow-lg">
                        <div className="w-[60px] h-[60px] p-3.5 rounded-full bg-[#9ce0db]">
                            <p className="text-2xl">📅</p>
                        </div>
                        <h2 className="text-[22px] font-bold pt-7 pb-3">
                            Gestão de Agenda
                        </h2>
                        <p className="text-sm text-[#338b85] px-9 pb-13.5">
                            Controle completo da agenda de médicos e consultórios com interface intuitiva.
                        </p>
                    </div>
                    <div className="flex flex-col sm:w-1/4 h-80 items-center justify-center rounded-3xl bg-white text-center text-[#005954] shadow-lg">
                        <div className="w-[60px] h-[60px] p-3.5 rounded-full bg-[#9ce0db]">
                            <p className="text-2xl">📊</p>
                        </div>
                        <h2 className="text-[22px] font-bold pt-7 pb-3">
                            Relatórios Detalhados
                        </h2>
                        <p className="text-sm text-[#338b85] px-9 pb-13.5">
                            Relatórios completos de ocupação, performance e faturamento.
                        </p>
                    </div>
                    <div className="flex flex-col sm:w-1/4 h-80 items-center justify-center rounded-3xl bg-white text-center text-[#005954] shadow-lg">
                        <div className="w-[60px] h-[60px] p-3.5 rounded-full bg-[#9ce0db]">
                            <p className="text-2xl">🔗</p>
                        </div>
                        <h2 className="text-[22px] font-bold pt-7 pb-3">
                            Integração Total
                        </h2>
                        <p className="text-sm text-[#338b85] px-9 pb-13.5">
                            Sistema integrado com prontuários eletrônicos e outros softwares médicos.
                        </p>
                    </div>
                    <div className="flex flex-col sm:w-1/4 h-80 items-center justify-center rounded-3xl bg-white text-center text-[#005954] shadow-lg">
                        <div className="w-[60px] h-[60px] p-3.5 rounded-full bg-[#9ce0db]">
                            <p className="text-2xl">🔔</p>
                        </div>
                        <h2 className="text-[22px] font-bold pt-7 pb-3">
                            Lembretes Automáticos
                        </h2>
                        <p className="text-sm text-[#338b85] px-9 pb-13.5">
                            Envio automático de lembretes por SMS e email para reduzir faltas.
                        </p>
                    </div>
                </div>
            </div>
            <div className="w-screen h-40 bg-[#005954] text-center text-white text-sm pt-3">
                <p className="pb-3">© 2025 AgenMedi - Sistema de gerenciamento de consultas hospitalares</p>
                <p className="font-bold">Contatos</p>
                <p className="pb-6">Email: AgenMedi@gmail.com || Telefone: +55 65 9999-0000</p>
                <p>Todos os direitos reservados.</p>
            </div>
        </div>
    )
}