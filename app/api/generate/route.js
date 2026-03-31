import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  const { name, experience, skills, job } = await req.json();

  const prompt = `
Crée un CV professionnel pour :
Nom: ${name}
Expérience: ${experience}
Compétences: ${skills}
Poste visé: ${job}

Format clair avec sections.
`;

  const response = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: prompt }],
  });

  return Response.json({
    result: response.choices[0].message.content,
  });
}
