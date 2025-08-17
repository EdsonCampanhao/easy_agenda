"use client"
import HeadServicesForm from "../../headServicesForm/headServicesForm";
import UniqueCreationForm from "../uniqueCreationForm/uniqueCreationForm";
import BatchCreationForm from "../batch/batchCreationForm";
import { useState } from "react";

import {
    Plus,
    Calendar,
    Clock,
    Users,
    ArrowLeft,
    CalendarDays
} from 'lucide-react';



export default function FormSwitch({ id, typesOfServices }) {

    
    const [activeForm, setActiveForm] = useState('single'); // 'single' ou 'batch'
    return (<div className="max-w-md mx-auto">

        <HeadServicesForm title={"Gerar Serviços"} text={"Crie agendamentos únicos ou em lote"} userId={id} />


        <div className="flex bg-white rounded-xl p-1 mb-6 shadow-sm border border-sky-100">
            <button
                onClick={() => setActiveForm('single')}
                className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg transition-all text-sm font-medium ${activeForm === 'single'
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'text-gray-600 hover:bg-sky-50'
                    }`}
            >
                <Plus className="h-4 w-4 mr-2" />
                Serviço Único
            </button>
            <button
                onClick={() => setActiveForm('batch')}
                className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg transition-all text-sm font-medium ${activeForm === 'batch'
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'text-gray-600 hover:bg-sky-50'
                    }`}
            >
                <CalendarDays className="h-4 w-4 mr-2" />
                Serviço em Lote
            </button>
        </div>


        {activeForm === 'single' && <UniqueCreationForm typesOfServices={typesOfServices} />}
        {activeForm === 'batch' && <BatchCreationForm typesOfServices={typesOfServices} />}



    </div>
    )
}