"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="bg-gray-950 text-white overflow-hidden">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
        <h1 className="text-xl font-bold">CV AI</h1>
        <button
          onClick={() => router.push("/login")}
          className="bg-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Connexion
        </button>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative">

        {/* Glow background */}
        <div className="absolute w-[600px] h-[600px] bg-indigo-500 blur-[150px] opacity-20 rounded-full top-[-200px]" />
        <div className="absolute w-[600px] h-[600px] bg-purple-500 blur-[150px] opacity-20 rounded-full bottom-[-200px]" />

        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight animate-fade-in">
          Crée un CV parfait <br />
          avec l'IA 🚀
        </h1>

        <p className="text-gray-400 max-w-xl mb-8 text-lg">
          Génère, modifie et télécharge des CV professionnels en quelques secondes.
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => router.push("/login")}
            className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl text-lg transition shadow-lg hover:scale-105"
          >
            Commencer gratuitement
          </button>

          
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-4xl font-bold mb-16">
          Une plateforme complète
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          <div className="bg-white/5 p-8 rounded-2xl backdrop-blur hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-3">🤖 IA intelligente</h3>
            <p className="text-gray-400">
              Génère un CV optimisé automatiquement selon le poste visé.
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-2xl backdrop-blur hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-3">✏️ Édition simple</h3>
            <p className="text-gray-400">
              Modifie ton CV facilement avec une interface moderne.
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-2xl backdrop-blur hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-3">📥 Export PDF</h3>
            <p className="text-gray-400">
              Télécharge ton CV prêt à envoyer en un clic.
            </p>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-6 bg-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-16">
          Comment ça marche ?
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">

          <div>
            <h3 className="text-xl font-bold mb-2">1. Remplis</h3>
            <p className="text-gray-400">Entre tes informations</p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-2">2. Génère</h3>
            <p className="text-gray-400">L’IA crée ton CV</p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-2">3. Télécharge</h3>
            <p className="text-gray-400">Export en PDF pro</p>
          </div>

        </div>
      </section>

      {/* PRICING */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-4xl font-bold mb-16">
          Tarifs simples
        </h2>

        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">

          {/* FREE */}
          <div className="bg-white/5 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">Gratuit</h3>
            <p className="text-gray-400 mb-6">
              Parfait pour tester
            </p>

            <ul className="space-y-2 mb-6">
              <li>✔ 3 CV max</li>
              <li>✔ IA basique</li>
            </ul>

            <button
              onClick={() => router.push("/login")}
              className="bg-gray-700 px-4 py-2 rounded-lg"
            >
              Commencer
            </button>
          </div>

          {/* PREMIUM */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-8 rounded-2xl scale-105 shadow-2xl">
            <h3 className="text-2xl font-bold mb-4">Premium</h3>
            <p className="mb-6 text-lg">9€/mois</p>

            <ul className="space-y-2 mb-6">
              <li>✔ CV illimités</li>
              <li>✔ IA avancée</li>
              <li>✔ Templates premium</li>
              <li>✔ Export PDF</li>
            </ul>

            <button
              onClick={() => router.push("/login")}
              className="bg-white text-indigo-600 px-5 py-2 rounded-lg font-semibold hover:scale-105 transition"
            >
              Passer Premium
            </button>
          </div>

        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Lance ton premier CV maintenant 🚀
        </h2>

        <button
          onClick={() => router.push("/login")}
          className="bg-indigo-600 hover:bg-indigo-700 px-8 py-4 rounded-xl text-lg transition shadow-xl hover:scale-105"
        >
          Créer mon CV gratuitement
        </button>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 text-gray-500 text-sm">
        © 2026 CV AI - Tous droits réservés
      </footer>

    </main>
  );
}