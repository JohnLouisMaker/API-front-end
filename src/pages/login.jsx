import { useState } from "react";
import Footer from "../components/footer";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let errors = [];

    if (!email || !email.includes("@")) {
      errors.push("Preencha o email corretamente");
    }
    if (!password) {
      errors.push("Preencha a senha");
    }

    if (errors.length > 0) {
      setError(errors);
      return;
    }

    try {
      setLoading(true);
      setError([]);

      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError([data.error || "Falha no login"]);
        return;
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      alert("Login realizado com sucesso!");
      console.log("Usuário logado:", data.user);
    } catch (err) {
      console.error(err);
      setError(["Algo deu errado"]);
    } finally {
      setLoading(false);
    }

    navigate("/dashboard");
  };

  return (
    <>
      <div className="flex flex-col md:flex-row items-center justify-center gradient h-screen overflow-hidden px-4 md:px-[12%] gap-12">
        {/* Lado visual */}
        <section className="hidden md:flex flex-1 justify-center items-center text-center">
          <h1 className="text-2xl md:text-3xl font-nexa text-left text-white max-w-md">
            Este projeto foi desenvolvido com{" "}
            <span className="text-cyan-400">REACT</span>
          </h1>
        </section>

        {/* Formulário */}
        <div className="flex flex-1 justify-center items-center ">
          <form
            onSubmit={handleSubmit}
            className="bg-neutral-800 p-6 w-[300px] md:w-[400px] rounded-lg shadow-lg flex flex-col justify-center"
          >
            <p className="text-xl font-semibold text-center text-neutral-100 mb-6">
              Login
            </p>

            {error.length > 0 && (
              <ul className="text-red-400 text-sm mb-4 list-disc pl-4">
                {error.map((err, idx) => (
                  <li key={idx}>{err}</li>
                ))}
              </ul>
            )}

            <div className="relative mb-4">
              <input
                name="email"
                type="email"
                placeholder="Digite seu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-neutral-600 bg-neutral-700 text-neutral-100 rounded-md p-2 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="relative mb-4">
              <input
                type="password"
                placeholder="Digite sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-neutral-600 bg-neutral-700 text-neutral-100 rounded-md p-2 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-800 hover:bg-blue-600 disabled:bg-blue-400 text-white font-semibold py-2 rounded-md transition"
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>

            <p className="text-center mt-4 text-neutral-400 text-sm">
              Não tem conta?{" "}
              <a
                href="/signup"
                className="text-blue-400 hover:text-blue-500 underline"
              >
                Criar Conta
              </a>
            </p>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
