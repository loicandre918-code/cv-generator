"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="bg-gray-950 text-white">

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-5xl font-bold mb-6 leading-tight">
          Crée ton CV parfait avec l'IA 🚀
        </h1>

        <p className="text-gray-400 max-w-xl mb-8">
          Génère des CV professionnels en quelques secondes grâce à l'intelligence artificielle.
        </p>

        <button
          onClick={() => router.push("/login")}
          className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl text-lg transition"
        >
          Commencer gratuitement
        </button>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">
          Fonctionnalités
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-white/5 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-2">🤖 Génération IA</h3>
            <p className="text-gray-400">
              Crée automatiquement un CV optimisé en quelques secondes.
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-2">📄 Templates modernes</h3>
            <p className="text-gray-400">
              Choisis parmi plusieurs designs professionnels.
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-2">📥 Export PDF</h3>
            <p className="text-gray-400">
              Télécharge ton CV prêt à envoyer.
            </p>
          </div>

        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 px-6 text-center bg-gray-900">
        <h2 className="text-3xl font-bold mb-12">
          Tarifs
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">

          {/* FREE */}
          <div className="bg-white/5 p-8 rounded-xl">
            <h3 className="text-xl font-bold mb-4">Gratuit</h3>
            <p className="text-gray-400 mb-6">
              Pour tester la plateforme
            </p>

            <ul className="space-y-2 mb-6">
              <li>✔ 1 CV</li>
              <li>✔ Génération basique</li>
            </ul>

            <button className="bg-gray-700 px-4 py-2 rounded">
              Commencer
            </button>
          </div>

          {/* PREMIUM */}
          <div className="bg-indigo-600 p-8 rounded-xl scale-105 shadow-xl">
            <h3 className="text-xl font-bold mb-4">Premium</h3>
            <p className="mb-6">9€/mois</p>

            <ul className="space-y-2 mb-6">
              <li>✔ CV illimités</li>
              <li>✔ IA avancée</li>
              <li>✔ Templates premium</li>
              <li>✔ Export PDF</li>
            </ul>

            <button
              onClick={() => router.push("/login")}
              className="bg-white text-indigo-600 px-4 py-2 rounded font-semibold"
            >
              Passer Premium
            </button>
          </div>

        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Prêt à créer ton CV ?
        </h2>

        <button
          onClick={() => router.push("/login")}
          className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl text-lg transition"
        >
          Créer mon CV
        </button>
      </section>

    </main>
  );
}