import {
    Plus,
    Calendar,
    Clock,
    Users,
    ArrowLeft,
    CalendarDays
} from 'lucide-react';
export default function BatchCreationForm({id}) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-sky-100 p-6">
            <div className="flex items-center mb-4">
                <CalendarDays className="h-5 w-5 text-sky-600 mr-2" />
                <h2 className="text-lg font-semibold text-gray-800">Criar Serviços em Lote</h2>
            </div>

            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Data Início
                        </label>
                        <input
                            type="date"
                            className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-gray-50 text-sm"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Data Fim
                        </label>
                        <input
                            type="date"
                            className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-gray-50 text-sm"
                            required
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Início Funcionamento
                        </label>
                        <input
                            type="time"
                            className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-gray-50 text-sm"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Fim Funcionamento
                        </label>
                        <input
                            type="time"
                            className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-gray-50 text-sm"
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Intervalo entre Serviços (horas)
                    </label>
                    <select
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-gray-50"
                    >
                        <option value={0.5}>30 minutos</option>
                        <option value={1}>1 hora</option>
                        <option value={1.5}>1h 30min</option>
                        <option value={2}>2 horas</option>
                        <option value={3}>3 horas</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tipo de Serviço
                    </label>
                    <select
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-gray-50"
                        required
                    >
                        <option value="">Selecione o tipo</option>
                        {/* {serviceTypes.map(type => (
                            <option >{}</option>
                        ))} */}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Profissional
                    </label>
                    <select
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-gray-50"
                    >
                        <option value="">Selecione o profissional (opcional)</option>
                        {/* {providers.map(provider => (
                            <option>{}</option>
                        ))} */}
                    </select>
                </div>

                <div className="bg-sky-50 border border-sky-200 rounded-xl p-4">
                    <div className="flex items-start">
                        <Clock className="h-5 w-5 text-sky-600 mr-2 mt-0.5 flex-shrink-0" />
                        <div className="text-sm text-sky-800">
                            <p className="font-medium mb-1">Pré-visualização:</p>
                            <p>Serão criados slots de agendamento no período selecionado, com intervalos de h entre cada horário disponível.</p>
                        </div>
                    </div>
                </div>

                <button
                    className="w-full bg-sky-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-sky-600 transition-colors active:scale-95"
                >
                    Gerar Serviços em Lote
                </button>
            </div>
        </div>
    )
}