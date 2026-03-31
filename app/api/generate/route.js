export const dynamic = "force-dynamic";

import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { name, experience, skills, job } = await req.json();

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const prompt = `
Crée un CV professionnel pour :
Nom: ${name}
Expérience: ${experience}
Compétences: ${skills}
Poste visé: ${job}

Format clair avec sections.
`;

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [{ role: "user", content: prompt }],
    });

    return NextResponse.json({
      result: response.choices[0].message.content,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}