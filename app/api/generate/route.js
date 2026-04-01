import OpenAI from "openai";

export async function POST(req) {
  const { job } = await req.json();

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const prompt = `
Génère un CV professionnel pour un candidat qui postule au poste de ${job}.

Réponds en JSON avec ce format :
{
  "name": "Nom complet",
  "experience": "Expérience détaillée",
  "skills": "Liste de compétences",
  "job": "Poste visé"
}
`;

  const response = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: prompt }],
  });

  const text = response.choices[0].message.content;

  try {
    const data = JSON.parse(text);
    return Response.json(data);
  } catch {
    return Response.json({ error: "Erreur parsing IA" });
  }
}