export default function page() {
    return (
        <section className="bg-baby-blue-50 min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
                    <div className="text-center mb-8">
                        <p className="text-gray-600 mt-2">Registre-se aqui!</p>
                    </div>

                    <form id="signUpForm" className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                Nome completo
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-baby-blue-500 focus:border-baby-blue-500 text-gray-900"
                                placeholder="Digite seu nome completo"
                                required

                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-baby-blue-500 focus:border-baby-blue-500 text-gray-900"
                                placeholder="Digite seu email"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Senha
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-baby-blue-500 focus:border-baby-blue-500 text-gray-900"
                                placeholder="Digite sua senha"
                                required
                            />
                        </div>

                        <div className="flex gap-2.5">
                            <input type="checkbox" id="isProvider" name="isProvider" />
                            <label htmlFor="isProvider">Você é um(a) prestador(a) de serviço?</label>
                        </div>



                        <button
                            id="signUpButton"
                            type="submit"
                            className="w-full border border-blue-300 bg-baby-blue-600 hover:bg-baby-blue-700  font-medium py-3 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-baby-blue-500 focus:ring-offset-2"
                        >
                            Cadastrar
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">

                            <a href="/login" className=" text-baby-blue-600 hover:text-baby-blue-700 font-medium">
                                Já possuo uma conta!
                            </a>
                        </p>
                    </div>
                </div>
            </div>
            <script src="./scripts/signUp.js"></script>
        </section>
    )
}