"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [cvs, setCvs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    experience: "",
    skills: "",
    job: "",
  });

  const router = useRouter();

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/login");
      } else {
        setUser(data.user);
        fetchCVs(data.user.id);
      }
      setLoading(false);
    };

    init();
  }, []);

  const fetchCVs = async (userId) => {
    const { data } = await supabase
      .from("cvs")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    setCvs(data || []);
  };

  const createCV = async () => {
    if (!user) return;

    const { error } = await supabase.from("cvs").insert({
      ...form,
      user_id: user.id,
    });

    if (error) {
      alert(error.message);
    } else {
      setForm({ name: "", experience: "", skills: "", job: "" });
      fetchCVs(user.id);
    }
  };

  const deleteCV = async (id) => {
    if (!confirm("Supprimer ce CV ?")) return;

    await supabase.from("cvs").delete().eq("id", id);
    fetchCVs(user.id);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (loading) return <p className="p-10">Chargement...</p>;

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-8">CV Builder</h1>

          <nav className="space-y-3">
            <p className="text-gray-600">Dashboard</p>
            <p className="text-gray-400 text-sm">Mes CV</p>
          </nav>
        </div>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg"
        >
          Déconnexion
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">
            Bonjour 👋 {user?.email}
          </h2>
        </div>

        {/* Formulaire */}
        <div className="bg-white p-6 rounded-2xl shadow mb-8">
          <h3 className="text-xl font-semibold mb-4">
            Créer un CV
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <input
              placeholder="Nom"
              className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              placeholder="Poste visé"
              className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500"
              value={form.job}
              onChange={(e) =>
                setForm({ ...form, job: e.target.value })
              }
            />

            <textarea
              placeholder="Expérience"
              className="border p-3 rounded-lg col-span-2"
              value={form.experience}
              onChange={(e) =>
                setForm({ ...form, experience: e.target.value })
              }
            />

            <textarea
              placeholder="Compétences"
              className="border p-3 rounded-lg col-span-2"
              value={form.skills}
              onChange={(e) =>
                setForm({ ...form, skills: e.target.value })
              }
            />
          </div>

          <button
            onClick={createCV}
            className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition"
          >
            Créer
          </button>
        </div>

        {/* Liste CV */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Mes CV
          </h3>

          {cvs.length === 0 && (
            <p className="text-gray-500">
              Aucun CV pour le moment
            </p>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cvs.map((cv) => (
              <div
                key={cv.id}
                className="bg-white p-5 rounded-2xl shadow hover:shadow-xl transition"
              >
                <h4 className="font-bold text-lg">{cv.name}</h4>
                <p className="text-sm text-gray-500">{cv.job}</p>

                <p className="mt-2 text-sm line-clamp-3">
                  {cv.experience}
                </p>

                <div className="flex justify-between mt-4">
                  <button className="text-indigo-600 hover:underline text-sm">
                    Voir
                  </button>

                  <button
                    onClick={() => deleteCV(cv.id)}
                    className="text-red-500 hover:underline text-sm"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}