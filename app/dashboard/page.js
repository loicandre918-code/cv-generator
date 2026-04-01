"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "../../lib/supabase";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const supabase = getSupabase();
  const router = useRouter();

  const [cvs, setCvs] = useState([]);
  const [selected, setSelected] = useState(null);

  const [form, setForm] = useState({
    name: "",
    experience: "",
    skills: "",
    job: "",
  });

  // 🔄 fetch CV
  const fetchCVs = async () => {
    const { data } = await supabase
      .from("cvs")
      .select("*")
      .order("created_at", { ascending: false });

    setCvs(data || []);
  };

  useEffect(() => {
    fetchCVs();
  }, []);

  // ➕ create
  const createCV = async () => {
    const { data: user } = await supabase.auth.getUser();

    await supabase.from("cvs").insert([
      {
        ...form,
        user_id: user.user.id,
      },
    ]);

    setForm({ name: "", experience: "", skills: "", job: "" });
    fetchCVs();
  };

  // ✏️ edit
  const editCV = (cv) => {
    setSelected(cv);
    setForm(cv);
  };

  // 💾 update
  const updateCV = async () => {
    await supabase.from("cvs").update(form).eq("id", selected.id);
    setSelected(null);
    fetchCVs();
  };

  // ❌ delete
  const deleteCV = async (id) => {
    await supabase.from("cvs").delete().eq("id", id);
    fetchCVs();
  };

  return (
    <div className="flex min-h-screen bg-gray-950 text-white">

      {/* SIDEBAR */}
      <aside className="w-64 bg-black/40 backdrop-blur border-r border-white/10 p-6">
        <h2 className="text-2xl font-bold mb-8">CV AI</h2>

        <nav className="space-y-4">
          <button className="block text-left w-full hover:text-indigo-400">
            📄 Mes CV
          </button>

          <button className="block text-left w-full hover:text-indigo-400">
            ⭐ Templates
          </button>

          <button className="block text-left w-full hover:text-indigo-400">
            ⚙️ Paramètres
          </button>

          <button
            onClick={() => router.push("/")}
            className="block text-left w-full text-red-400"
          >
            🚪 Déconnexion
          </button>
        </nav>
      </aside>

      {/* MAIN */}
      <main className="flex-1 p-8">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>

          <button className="bg-yellow-500 text-black px-4 py-2 rounded-lg">
            🚀 Premium
          </button>
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/5 p-4 rounded-xl">
            <p className="text-gray-400">Total CV</p>
            <h2 className="text-2xl font-bold">{cvs.length}</h2>
          </div>

          <div className="bg-white/5 p-4 rounded-xl">
            <p className="text-gray-400">Plan</p>
            <h2 className="text-2xl font-bold">Free</h2>
          </div>

          <div className="bg-white/5 p-4 rounded-xl">
            <p className="text-gray-400">Status</p>
            <h2 className="text-2xl font-bold text-green-400">
              Actif
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* FORM */}
          <div className="bg-white/5 p-6 rounded-xl">
            <h2 className="text-xl font-bold mb-4">
              {selected ? "Modifier CV" : "Créer un CV"}
            </h2>

            <input
              className="w-full p-2 mb-2 bg-black/30 rounded"
              placeholder="Nom"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <textarea
              className="w-full p-2 mb-2 bg-black/30 rounded"
              placeholder="Expérience"
              value={form.experience}
              onChange={(e) =>
                setForm({ ...form, experience: e.target.value })
              }
            />

            <textarea
              className="w-full p-2 mb-2 bg-black/30 rounded"
              placeholder="Compétences"
              value={form.skills}
              onChange={(e) =>
                setForm({ ...form, skills: e.target.value })
              }
            />

            <input
              className="w-full p-2 mb-4 bg-black/30 rounded"
              placeholder="Poste visé"
              value={form.job}
              onChange={(e) =>
                setForm({ ...form, job: e.target.value })
              }
            />

            {/* IA BUTTON */}
           <button
  onClick={async () => {
    if (!form.job) {
      alert("Entre un poste visé !");
      return;
    }

    const res = await fetch("/api/generate", {
      method: "POST",
      body: JSON.stringify({ job: form.job }),
    });

    const data = await res.json();

    if (data.error) {
      alert("Erreur IA");
      return;
    }

    setForm(data);
  }}
  className="w-full bg-purple-600 mb-2 p-2 rounded hover:bg-purple-700"
>
  🤖 Générer avec IA
</button>

            {selected ? (
              <button
                onClick={updateCV}
                className="w-full bg-green-600 p-2 rounded"
              >
                💾 Sauvegarder
              </button>
            ) : (
              <button
                onClick={createCV}
                className="w-full bg-indigo-600 p-2 rounded"
              >
                ➕ Créer
              </button>
            )}
          </div>

          {/* LIST */}
          <div>
            <h2 className="text-xl font-bold mb-4">Mes CV</h2>

            <div className="space-y-3">
              {cvs.map((cv) => (
                <div
                  key={cv.id}
                  className="bg-white/5 p-4 rounded-xl flex justify-between items-center hover:bg-white/10 transition"
                >
                  <div>
                    <h3 className="font-bold">{cv.name}</h3>
                    <p className="text-sm text-gray-400">
                      {cv.job}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => editCV(cv)}
                      className="bg-blue-500 px-2 rounded"
                    >
                      ✏️
                    </button>

                    <button
                      onClick={() => deleteCV(cv.id)}
                      className="bg-red-500 px-2 rounded"
                    >
                      ❌
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}