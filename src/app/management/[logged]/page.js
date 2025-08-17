import Option from "../options/option.js"
import options from "../options.json"
import Link from "next/link.js"
export default async function page({params}) {

    const {logged} = await params
    return (
        <div className="min-h-screen bg-sky-50 p-4">
            <div className="max-w-md mx-auto">

                <div className="text-center mb-8 pt-8">
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">
                        Gerenciamento
                    </h1>
                    <p className="text-gray-600">
                        Escolha uma opção para continuar
                    </p>
                </div>


                <div className="flex flex-col gap-2.5">

                    {options.map((option, index) => {
                        return (<Link href={`${option.route}/${logged}`} key={index} ><Option title={option.title} description={option.description} icon={option.icon} /></Link>)
                    })}

                </div>


                <div className="text-center mt-12 pb-8">
                    <p className="text-gray-500 text-sm">
                        Sistema de Gerenciamento v1.0
                    </p>
                </div>
            </div>
        </div>
    )
}