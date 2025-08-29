import { useState } from "react";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [error, setError] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let errors = [];

    if (!name) {
      errors.push("Preencha o nome");
    }
    if (!email || !email.includes("@")) {
      errors.push("Preencha o email corretamente");
    }
    if (password !== passwordConfirm) {
      errors.push("As senhas não conferem");
    }
    if (password.length < 8) {
      errors.push("A senha precisa ter pelo menos 8 caracteres");
    }
    if (password.includes(" ")) {
      errors.push("A senha não pode conter espaços");
    }
    if (!/[A-Z]/.test(password)) {
      errors.push("A senha precisa ter pelo menos uma letra maiúscula");
    }
    if (!/[a-z]/.test(password)) {
      errors.push("A senha precisa ter pelo menos uma letra minúscula");
    }
    if (!/[0-9]/.test(password)) {
      errors.push("A senha precisa ter pelo menos um número");
    }

    
    if (errors.length > 0) {
      setError(errors);
      return;
    }

    try {
      setLoading(true);
      setError([]);

      const res = await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError([data.error || "Falha ao criar conta"]);
        return;
      }

      alert("Conta criada com sucesso!");
      console.log("Novo usuário:", data);
    } catch (err) {
      console.error(err);
      setError(["Algo deu errado"]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gradient min-h-screen px-[12%] gap-12">
      <section className="hidden md:flex flex-1 justify-center items-center text-center">
        <h1 className="font-nexa text-left text-2xl md:text-3xl font-bold text-white max-w-md">
          Crie sua conta e explore essa API Inicial{" "}
          <span className="text-green-400">NODE <span className="font-bellota"> +</span> EXPRESS</span>
        </h1>
      </section>

      {/* Formulário */}
      <div className="flex flex-1 justify-center items-center">
        <form
          onSubmit={handleSubmit}
          className="bg-neutral-800 p-6 w-[300px] rounded-lg shadow-lg"
        >
          <p className="text-xl font-semibold text-center text-neutral-100 mb-6">
            Sign Up
          </p>

          <input
            type="text"
            placeholder="Nome completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mb-4 border border-neutral-600 bg-neutral-700 text-neutral-100 rounded-md p-2 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />

          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-4 border border-neutral-600 bg-neutral-700 text-neutral-100 rounded-md p-2 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-4 border border-neutral-600 bg-neutral-700 text-neutral-100 rounded-md p-2 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />

          <input
            type="password"
            placeholder="Confirmar senha"
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
            className="w-full mb-4 border border-neutral-600 bg-neutral-700 text-neutral-100 rounded-md p-2 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {error.length > 0 && (
            <ul className="text-red-400 text-sm mb-4 list-disc pl-4">
              {error.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2 rounded-md transition"
          >
            {loading ? "Criando conta..." : "Cadastrar"}
          </button>

          <p className="text-center mt-4 text-neutral-400 text-sm">
            Já tem conta?{" "}
            <a
              href="/login"
              className="text-blue-400 hover:text-blue-500 underline"
            >
              Entrar
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
