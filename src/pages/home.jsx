import { Link } from "react-router-dom";
import Footer from "../components/footer";
import Header from "../components/header";
import "../App.css";

export default function Home() {
  return (
    <div className="flex flex-col justify-between min-h-screen gradient">
      {/* Header */}
      <Header />

      {/* Conteúdo principal */}
      <div className="flex flex-col items-center justify-center flex-1 px-4 md:px-12">
        <h1 className="text-4xl font-nexa text-left ml-5 sm:text-5xl md:text-7xl font-bold text-white mb-12 ">
          API Node.JS <span className="text-blue-700 font-bellota">+{" "}{" "}</span>
          Express
        </h1>

        <nav>
          <ul className="flex flex-col sm:flex-row gap-4 font-medium text-xl items-center gap-y-11">
            <li>
              <Link
                to="/login"
                className="border-2 border-blue-700 rounded-md text-center text-blue-700 px-[35px] py-3 sm:px-7 sm:py-3  lg:px-8 lg:py-4 transition-all duration-200 ease-in-out hover:bg-blue-700 hover:text-white hover:scale-105 hover:shadow-lg"
              >
                Login
              </Link>
            </li>
            <li>
              <Link
                to="/signup"
                className="border-2 border-blue-700 rounded-md text-center text-blue-700 px-6 py-3 sm:px-7 sm:py-3 lg:px-8 lg:py-4 transition-all duration-200 ease-in-out hover:bg-blue-700 hover:text-white hover:scale-105 hover:shadow-lg"
              >
                Sign Up
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
