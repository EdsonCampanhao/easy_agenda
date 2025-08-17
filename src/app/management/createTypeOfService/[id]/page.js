import {
    Plus,
    Calendar,
    Clock,
    Users,
    ArrowLeft,
    CalendarDays
} from 'lucide-react';
import InputForm from '../../createServices/uniqueCreationForm/inputForm/inputForm.js';
import HeadServicesForm from '../../headServicesForm/headServicesForm.js';
export default async function page({params}) {

    const {id} = await params
    return (

        <div className="min-h-screen bg-sky-50 p-4">
            <div className="max-w-md mx-auto">

                <div className="bg-white rounded-xl shadow-sm border border-sky-100 p-6">
                    <HeadServicesForm title={"Criação de tipo de serviço"} text={"Cadastre o tipo e valor dos serviços prestados"} userId={id} />

                    <form id="createTypeOfServiceForm" className="space-y-4">

                        <InputForm type={"text"} label={"Qual o tipo de serviço?"} />
                        <InputForm type={"text"} label={"Qual o valor cobrado?"} />
        
                        <button
                            id='createTypeOfServiceButton'
                            className="w-full bg-sky-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-sky-600 transition-colors active:scale-95"
                        >
                            Criar Serviço
                        </button>
                    </form>
                </div>
                <script src='/scripts/createTypeOfService.js'></script>
            </div></div>
    )
}