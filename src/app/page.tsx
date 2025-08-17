import Image from "next/image";

export default function Home() {
  return (
    <section className="bg-baby-blue-50 min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-baby-blue-700">Bem-vindo</h1>
            <p className="text-gray-600 mt-2">Faça login em sua conta</p>
          </div>

          <form className="space-y-6" id="loginForm">


            <div>
              <label htmlFor="email"  className="block text-sm font-medium text-gray-700 mb-2">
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

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember"
                  name="remember"
                  type="checkbox"
                  className="h-4 w-4 text-baby-blue-600 focus:ring-baby-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                  Lembrar de mim
                </label>
              </div>
              <a href="#" className="text-sm text-baby-blue-600 hover:text-baby-blue-700">
                Esqueci a senha
              </a>
            </div>

            <button
              type="submit"
              className="border border-blue-300 w-full bg-baby-blue-600 hover:bg-baby-blue-500  font-medium py-3 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-baby-blue-500 "
            >
              Entrar
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">

              <a href="/signUp" className="text-baby-blue-600 hover:text-baby-blue-700 font-medium">
                Cadastre-se aqui
              </a>
            </p>
          </div>
        </div>
      </div>
      <script src="./scripts/login.js"></script>
    </section>
  )
}
