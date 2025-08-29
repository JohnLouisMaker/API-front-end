import { Link } from "react-router-dom";
import Footer from "../components/footer";
import Header from "../components/header";

export default function Dashboard() {
  return (
    <div className="flex flex-col justify-between min-h-screen gradient">
      <Header />


      <div className="flex flex-col flex-1  sm:px-12 py-10 text-white">
     
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-nexa bold mb-10 px-4">
          Olá {sessionStorage.getItem("name")}, esse é o seu <span className="text-blue-500">Dashboard</span>.
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-7">
    
          <Link
            to="/profile"
            className="bg-white/10 border border-blue-700 rounded-2xl p-6 hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            <h2 className="text-2xl font-semibold mb-3 text-blue-400">
              Perfil
            </h2>
            <p>Gerencie seus dados pessoais e configurações da conta.</p>
          </Link>

          
          <Link
            to="/crud"
            className="bg-white/10 border border-blue-700 rounded-2xl p-6 hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            <h2 className="text-2xl font-semibold mb-3 text-blue-400">CRUD</h2>
            <p>Crie, visualize, edite e delete seus registros.</p>
          </Link>

          <Link
            to="/settings"
            className="bg-white/10 border border-blue-700 rounded-2xl p-6 hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            <h2 className="text-2xl font-semibold mb-3 text-blue-400">
              Configurações
            </h2>
            <p>Ajuste preferências e personalize sua experiência.</p>
          </Link>
        </div>
      </div>

     
      <Footer />
    </div>
  );
}
