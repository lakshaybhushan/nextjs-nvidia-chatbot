import { streamText, type ModelMessage } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { rateLimit } from "@/lib/ratelimit";

export const maxDuration = 30;

const nim = createOpenAI({
  baseURL: "https://integrate.api.nvidia.com/v1",
  apiKey: process.env.NVIDIA_NIM_API_KEY,
});

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  if (rateLimit(ip)) {
    console.log("Rate limited");
    return new Response(`Rate Limit Exceeded for ${ip}`, { status: 429 });
  }

  const { messages, model } = (await req.json()) as {
    messages: ModelMessage[];
    model: string;
  };

  const result = streamText({
    model: nim(model),
    messages,
    temperature: 0.8,
    topP: 0.7,
    maxOutputTokens: 1024,
  });

  return result.toTextStreamResponse();
}
