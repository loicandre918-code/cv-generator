"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const signUp = async () => {
    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Compte créé ! Vérifie ton email.");
    }
  };

  const signIn = async () => {
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute w-[500px] h-[500px] bg-indigo-500 blur-[120px] opacity-30 rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[500px] h-[500px] bg-purple-500 blur-[120px] opacity-30 rounded-full bottom-[-100px] right-[-100px]" />

      {/* Card */}
      <div className="relative w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8 text-white transform transition-all duration-500 hover:scale-[1.02]">

        <h1 className="text-3xl font-bold text-center mb-2">
          Bienvenue 👋
        </h1>

        <p className="text-center text-sm text-gray-300 mb-6">
          Connecte-toi pour accéder à ton espace
        </p>

        {/* Email */}
        <input
          className="w-full p-3 mb-3 rounded-lg bg-white/10 border border-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          className="w-full p-3 mb-5 rounded-lg bg-white/10 border border-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          placeholder="Mot de passe"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Login button */}
        <button
          onClick={signIn}
          disabled={loading}
          className="w-full bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white p-3 rounded-lg mb-3 transition-all duration-300 shadow-lg"
        >
          {loading ? "Connexion..." : "Se connecter"}
        </button>

        {/* Divider */}
        <div className="flex items-center my-4">
          <div className="flex-1 h-px bg-white/20"></div>
          <span className="px-3 text-xs text-gray-400">ou</span>
          <div className="flex-1 h-px bg-white/20"></div>
        </div>

        {/* Signup button */}
        <button
          onClick={signUp}
          disabled={loading}
          className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white p-3 rounded-lg transition-all duration-300 active:scale-95"
        >
          S'inscrire
        </button>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-6">
          En continuant, vous acceptez nos conditions
        </p>
      </div>
    </main>
  );
}