import { NextRequest, NextResponse } from "next/server";

import { GoogleGenAI } from "@google/genai";

import { knowledgeBase } from "@/app/data/knowledge";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

const MAX_CHARS = 1000;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const userMessage = typeof body.message === "string" ? body.message.trim() : "";
    if (!userMessage || userMessage.length > MAX_CHARS) {
      return NextResponse.json({ response: `Please send a question of up to ${MAX_CHARS} characters.` }, { status: 400 });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userMessage,
      config: {
        systemInstruction: knowledgeBase,
      },
    });

    return NextResponse.json({
      response: response.text,
    });

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        response:
          "The assistant couldn't answer just now. Try again, or email contact@nordneuron.com.",
      },
      {
        status: 500,
      }
    );
  }
}