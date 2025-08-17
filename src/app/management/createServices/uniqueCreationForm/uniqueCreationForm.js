
import {
    Plus,
    Calendar,
    Clock,
    Users,
    ArrowLeft,
    CalendarDays
} from 'lucide-react';
import InputForm from './inputForm/inputForm';

export default function UniqueCreationForm({ id, typesOfServices }) {
    console.log("services",typesOfServices)

    return (
        <div className="bg-white rounded-xl shadow-sm border border-sky-100 p-6">
            <div className="flex items-center mb-4">
                <Plus className="h-5 w-5 text-sky-600 mr-2" />
                <h2 className="text-lg font-semibold text-gray-800">Criar Serviço Único</h2>
            </div>

            <form className="space-y-4" id='uniqueCreationForm'>
                <InputForm type={"date"} label={"Data do Serviço"} />
                <InputForm type={"time"} label={"Horário"} />

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tipo de Serviço
                    </label>
                    <select
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-gray-50"
                        required
                    >
                        <option value="">Selecione o tipo</option>
                        {typesOfServices.typesOfServices.map(type => (
                                        <option key={type.id} value={type.name}>{type.name}R$:{type.price}</option>
                                    ))}
                    </select>
                </div>

                <button
                    className="w-full bg-sky-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-sky-600 transition-colors active:scale-95"
                >
                    Criar Serviço
                </button>
            </form>
            <script src='/scripts/uniqueCreationForm.js'></script>
        </div>
    )
}